"use server";

import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { clientKey, rateLimit } from "@/lib/security";
import { assertTrustedOrigin } from "@/lib/request-guards";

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

const MAX_HTML_BYTES = 2_000_000;
const PAGE_TIMEOUT_MS = 9_000;
const LINK_TIMEOUT_MS = 5_000;
const MAX_LINKS = 25;
const UA = "Mozilla/5.0 (compatible; TestSyncLabSiteCheck/1.0; +https://www.testsynclab.com/tools/website-check)";

function isPrivateIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0) ||
      (a === 198 && (b === 18 || b === 19))
    );
  }
  const v6 = ip.toLowerCase();
  if (v6 === "::" || v6 === "::1") return true;
  if (v6.startsWith("::ffff:")) return isPrivateIp(v6.slice(7));
  return /^(fc|fd|fe8|fe9|fea|feb|ff)/.test(v6);
}

/** Only public http(s) hosts on standard ports. Resolves DNS and rejects private ranges. */
async function assertPublicUrl(raw: string): Promise<URL> {
  const url = new URL(raw);
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("Only http and https links can be checked.");
  if (url.username || url.password) throw new Error("Links with a username or password are not allowed.");
  if (url.port && url.port !== "80" && url.port !== "443") throw new Error("Only standard web ports can be checked.");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (!host.includes(".") || host.endsWith(".local") || host.endsWith(".internal") || host === "localhost") {
    throw new Error("That address is not a public website.");
  }
  const addresses = isIP(host) ? [{ address: host }] : await lookup(host, { all: true });
  if (!addresses.length || addresses.some((a) => isPrivateIp(a.address))) {
    throw new Error("That address is not a public website.");
  }
  return url;
}

/** fetch with manual redirects, re-checking every hop. */
async function safeFetch(start: string, method: "GET" | "HEAD", timeoutMs: number) {
  let current = start;
  for (let hop = 0; hop < 4; hop++) {
    const url = await assertPublicUrl(current);
    const res = await fetch(url, {
      method,
      redirect: "manual",
      headers: { "user-agent": UA, accept: method === "GET" ? "text/html,*/*;q=0.8" : "*/*" },
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });
    const loc = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && loc) {
      await res.body?.cancel();
      current = new URL(loc, url).toString();
      continue;
    }
    return { res, finalUrl: url.toString() };
  }
  throw new Error("Too many redirects.");
}

async function readCapped(res: Response): Promise<string> {
  const reader = res.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done || !value) break;
    total += value.byteLength;
    if (total > MAX_HTML_BYTES) {
      await reader.cancel();
      break;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

function attr(tag: string, name: string): string | null {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? (m[2] ?? m[3] ?? m[4] ?? "").trim() : null;
}

function decode(s: string) {
  return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
}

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
