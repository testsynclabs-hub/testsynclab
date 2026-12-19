"use server";

import { clientKey, rateLimit } from "@/lib/security";
import { assertTrustedOrigin } from "@/lib/request-guards";
import { attr, decode, readCapped, safeFetch } from "@/lib/net-guard";

export type LinkResult = { url: string; status: number | null; ok: boolean; note?: string };

export type SiteCheckResult =
  | { ok: false; error: string }
  | {
      ok: true;
      finalUrl: string;
      status: number;
      https: boolean;
      responseMs: number;
      htmlKb: number;
      title: string | null;
      description: string | null;
      hasViewport: boolean;
      h1Count: number;
      imagesTotal: number;
      imagesMissingAlt: number;
      links: LinkResult[];
      linksFound: number;
    };

const PAGE_TIMEOUT_MS = 9_000;
const LINK_TIMEOUT_MS = 5_000;
const MAX_LINKS = 25;

async function checkLink(href: string): Promise<LinkResult> {
  try {
    let { res } = await safeFetch(href, "HEAD", LINK_TIMEOUT_MS);
    if (res.status === 405 || res.status === 403 || res.status === 501) {
      ({ res } = await safeFetch(href, "GET", LINK_TIMEOUT_MS));
      await res.body?.cancel();
    }
    return { url: href, status: res.status, ok: res.status < 400 };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    const note = /public website|ports|http and https|username/.test(msg) ? "skipped" : msg.includes("timeout") || msg.includes("aborted") ? "timed out" : "could not connect";
    return { url: href, status: null, ok: note === "skipped", note };
  }
}

export async function checkWebsite(rawInput: string): Promise<SiteCheckResult> {
  if (!(await assertTrustedOrigin())) return { ok: false, error: "Please use the form on testsynclab.com." };
  const limit = rateLimit(await clientKey("site-check"), 5, 60_000);
  if (!limit.ok) return { ok: false, error: "You've run a few checks already. Please wait a minute and try again." };

  const input = String(rawInput || "").trim().slice(0, 300);
  if (!input) return { ok: false, error: "Enter a website address." };
  const start = /^https?:\/\//i.test(input) ? input : `https://${input}`;

  try {
    const t0 = Date.now();
    const { res, finalUrl } = await safeFetch(start, "GET", PAGE_TIMEOUT_MS);
    const html = await readCapped(res);
    const responseMs = Date.now() - t0;
    const type = res.headers.get("content-type") || "";
    if (!type.includes("html")) return { ok: false, error: "That address didn't return a web page." };

    const head = html.slice(0, 200_000);
    const titleMatch = head.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const metaTags = head.match(/<meta\b[^>]*>/gi) || [];
    const viewport = metaTags.some((t) => (attr(t, "name") || "").toLowerCase() === "viewport");
    const descTag = metaTags.find((t) => (attr(t, "name") || "").toLowerCase() === "description");
    const imgs = html.match(/<img\b[^>]*>/gi) || [];
    const missingAlt = imgs.filter((t) => attr(t, "alt") === null).length;

    const base = new URL(finalUrl);
    const seen = new Set<string>();
    for (const tag of html.match(/<a\b[^>]*>/gi) || []) {
      const href = attr(tag, "href");
      if (!href || href.startsWith("#") || /^(mailto|tel|javascript|data):/i.test(href)) continue;
      try {
        const abs = new URL(decode(href), base);
        abs.hash = "";
        if (abs.protocol === "http:" || abs.protocol === "https:") seen.add(abs.toString());
      } catch {
        /* ignore malformed */
      }
    }
    const all = [...seen];
    const sameSite = all.filter((u) => new URL(u).hostname === base.hostname);
    const external = all.filter((u) => new URL(u).hostname !== base.hostname);
    const toCheck = [...sameSite, ...external].slice(0, MAX_LINKS);

    const links: LinkResult[] = [];
    for (let i = 0; i < toCheck.length; i += 5) {
      links.push(...(await Promise.all(toCheck.slice(i, i + 5).map(checkLink))));
    }

    return {
      ok: true,
      finalUrl,
      status: res.status,
      https: base.protocol === "https:",
      responseMs,
      htmlKb: Math.round(new TextEncoder().encode(html).byteLength / 1024),
      title: titleMatch ? decode(titleMatch[1]).slice(0, 200) : null,
      description: descTag ? (attr(descTag, "content") || "").slice(0, 300) : null,
      hasViewport: viewport,
      h1Count: (html.match(/<h1\b/gi) || []).length,
      imagesTotal: imgs.length,
      imagesMissingAlt: missingAlt,
      links: links.sort((a, b) => Number(a.ok) - Number(b.ok)),
      linksFound: all.length,
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (/public website|ports|http and https|username|redirects/.test(msg)) return { ok: false, error: msg };
    if (/ENOTFOUND|getaddrinfo/.test(msg)) return { ok: false, error: "We couldn't find that website. Check the address." };
    if (/timeout|aborted/i.test(msg)) return { ok: false, error: "The website took too long to respond (over 9 seconds)." };
    return { ok: false, error: "We couldn't load that website. It may block automated checks." };
  }
}
