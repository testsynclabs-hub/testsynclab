"use server";

import { clientKey, rateLimit } from "@/lib/security";
import { assertTrustedOrigin } from "@/lib/request-guards";
import { attr, decode, readCapped, safeFetch } from "@/lib/net-guard";

export type A11yStatus = "pass" | "fail" | "warn" | "info";
export type A11ySeverity = "critical" | "serious" | "moderate" | "minor";

export type A11yFinding = {
  id: string;
  title: string;
  status: A11yStatus;
  severity: A11ySeverity;
  wcag: string;
  count?: number;
  detail: string;
  fix: string;
  examples: string[];
};

export type A11yCheckResult =
  | { ok: false; error: string }
  | {
      ok: true;
      finalUrl: string;
      score: number;
      grade: "Good" | "Needs work" | "Poor";
      findings: A11yFinding[];
      overlay: string | null;
      hasStatement: boolean;
      looksClientRendered: boolean;
      counts: { images: number; links: number; buttons: number; fields: number };
    };

const PAGE_TIMEOUT_MS = 10_000;
const PENALTY: Record<A11ySeverity, number> = { critical: 18, serious: 10, moderate: 5, minor: 2 };

function stripTags(html: string) {
  return decode(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " "),
  );
}

/** Accessible-name approximation for a link or button from its opening tag and inner HTML. */
function hasName(openTag: string, inner: string, ids: Set<string>): boolean {
  if ((attr(openTag, "aria-label") || "").trim()) return true;
  const labelledby = attr(openTag, "aria-labelledby");
  if (labelledby && labelledby.split(/\s+/).some((id) => ids.has(id))) return true;
  if ((attr(openTag, "title") || "").trim()) return true;
  if (/^<input/i.test(openTag) && (attr(openTag, "value") || "").trim()) return true;
  if (stripTags(inner).length > 0) return true;
  for (const img of inner.match(/<img\b[^>]*>/gi) || []) if ((attr(img, "alt") || "").trim()) return true;
  if (/<svg[\s\S]*?<title[^>]*>\s*\S/i.test(inner)) return true;
  for (const el of inner.match(/<[a-z][^>]*\baria-label\s*=\s*["'][^"']+["'][^>]*>/gi) || []) {
    if (!/aria-hidden\s*=\s*["']true/i.test(el)) return true;
  }
  return false;
}

function hrefLabel(openTag: string) {
  const href = attr(openTag, "href") || "";
  if (!href) return "";
  try {
    const u = new URL(decode(href), "https://x.invalid");
    return u.hostname === "x.invalid" ? u.pathname.slice(0, 60) : (u.hostname + u.pathname).slice(0, 60);
  } catch {
    return href.slice(0, 60);
  }
}

function describe(openTag: string) {
  const cls = (attr(openTag, "class") || "").split(/\s+/).filter(Boolean)[0];
  const tag = (openTag.match(/^<([a-z0-9-]+)/i)?.[1] || "").toLowerCase();
  const where = hrefLabel(openTag);
  return [`<${tag}${cls ? ` class="${cls.slice(0, 30)}"` : ""}>`, where].filter(Boolean).join(" ");
}

const OVERLAYS: [RegExp, string][] = [
  [/accessibe\.com|acsbapp/i, "accessiBe"],
  [/userway\.org/i, "UserWay"],
  [/audioeye\.com/i, "AudioEye"],
  [/equalweb\.com|nagishli/i, "EqualWeb"],
  [/userwaycdn|userway/i, "UserWay"],
  [/maxaccess|accessibilityadapter/i, "an accessibility widget"],
];

export async function checkAccessibility(rawInput: string): Promise<A11yCheckResult> {
  if (!(await assertTrustedOrigin())) return { ok: false, error: "Please use the form on testsynclab.com." };
  const limit = rateLimit(await clientKey("a11y-check"), 5, 60_000);
  if (!limit.ok) return { ok: false, error: "You've run a few checks already. Please wait a minute and try again." };

  const input = String(rawInput || "").trim().slice(0, 300);
  if (!input) return { ok: false, error: "Enter a website address." };
  const start = /^https?:\/\//i.test(input) ? input : `https://${input}`;

  let html: string;
  let finalUrl: string;
  try {
    const fetched = await safeFetch(start, "GET", PAGE_TIMEOUT_MS);
    finalUrl = fetched.finalUrl;
    const type = fetched.res.headers.get("content-type") || "";
    html = await readCapped(fetched.res);
    if (!type.includes("html")) return { ok: false, error: "That address didn't return a web page." };
    if (fetched.res.status >= 400) {
      return { ok: false, error: `The website returned an error (HTTP ${fetched.res.status}). It may block automated checks.` };
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : "";
    if (/public website|ports|http and https|username|redirects/.test(msg)) return { ok: false, error: msg };
    if (/ENOTFOUND|getaddrinfo/.test(msg)) return { ok: false, error: "We couldn't find that website. Check the address." };
    if (/timeout|aborted/i.test(msg)) return { ok: false, error: "The website took too long to respond (over 10 seconds)." };
    return { ok: false, error: "We couldn't load that website. It may block automated checks." };
  }

  const body = html.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
  const ids = new Set<string>();
  const idCounts = new Map<string, number>();
  for (const m of body.matchAll(/\sid\s*=\s*["']([^"']+)["']/gi)) {
    ids.add(m[1]);
    idCounts.set(m[1], (idCounts.get(m[1]) || 0) + 1);
  }

  const findings: A11yFinding[] = [];
  const add = (f: Omit<A11yFinding, "status" | "examples"> & { status?: A11yStatus; examples?: string[] }) =>
    findings.push({ status: "fail", ...f, examples: [...new Set(f.examples ?? [])] });

  // 1. Language
  const htmlTag = body.match(/<html\b[^>]*>/i)?.[0] || "";
  const lang = attr(htmlTag, "lang");
  add({
    id: "lang",
    title: "Page language is set",
    status: lang ? "pass" : "fail",
    severity: "serious",
    wcag: "3.1.1 Language of Page",
    detail: lang ? `The page declares lang="${lang}".` : "The <html> tag has no lang attribute, so screen readers may read the page in the wrong voice and accent.",
    fix: 'Add the language to the html tag, for example <html lang="en">.',
  });

  // 2. Title
  const title = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  add({
    id: "title",
    title: "Page has a title",
    status: title && decode(title[1]) ? "pass" : "fail",
    severity: "serious",
    wcag: "2.4.2 Page Titled",
    detail: title && decode(title[1]) ? `Title: “${decode(title[1]).slice(0, 80)}”.` : "There is no page title, so the browser tab and screen readers have nothing to announce.",
    fix: "Add a unique, descriptive <title> to every page.",
  });

  // 3. Zoom
  const viewport = (body.match(/<meta\b[^>]*>/gi) || []).find((t) => (attr(t, "name") || "").toLowerCase() === "viewport");
  const vp = viewport ? attr(viewport, "content") || "" : "";
  const zoomBlocked = /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?(?![\d.])/i.test(vp);
  add({
    id: "zoom",
    title: "Users can zoom on mobile",
    status: zoomBlocked ? "fail" : "pass",
    severity: "serious",
    wcag: "1.4.4 Resize Text",
    detail: zoomBlocked ? "The viewport tag blocks pinch-to-zoom, which low-vision users rely on." : "Pinch-to-zoom is allowed.",
    fix: "Remove maximum-scale=1 and user-scalable=no from the viewport meta tag.",
  });

  // 4. Images
  const imgs = body.match(/<img\b[^>]*>/gi) || [];
  const noAlt = imgs.filter((t) => attr(t, "alt") === null && !/aria-hidden\s*=\s*["']true|role\s*=\s*["'](presentation|none)/i.test(t));
  add({
    id: "img-alt",
    title: "Images have alt text",
    status: noAlt.length === 0 ? "pass" : noAlt.length <= 2 ? "warn" : "fail",
    severity: "serious",
    wcag: "1.1.1 Non-text Content",
    count: noAlt.length,
    detail: noAlt.length ? `${noAlt.length} of ${imgs.length} images have no alt attribute, so screen readers may read out the file name or skip them.` : `All ${imgs.length} images have an alt attribute.`,
    fix: 'Give meaningful images a short description in alt. Use alt="" for purely decorative images.',
    examples: noAlt.slice(0, 4).map((t) => (attr(t, "src") || "").split("?")[0].split("/").pop()?.slice(0, 60) || "<img>"),
  });

  // 5. Links without a name
  const links = [...body.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a>/gi)].filter(([, open]) => attr(open, "href") !== null);
  const unnamedLinks = links.filter(([, open, inner]) => !/aria-hidden\s*=\s*["']true/i.test(open) && !hasName(open, inner, ids));
  add({
    id: "link-name",
    title: "Links have a name",
    status: unnamedLinks.length === 0 ? "pass" : "fail",
    severity: unnamedLinks.length > 5 ? "critical" : "serious",
    wcag: "2.4.4 Link Purpose, 4.1.2 Name, Role, Value",
    count: unnamedLinks.length,
    detail: unnamedLinks.length
      ? `${unnamedLinks.length} links have no text or label (often icon or image links), so a screen reader just says “link”.`
      : `All ${links.length} links have a name.`,
    fix: "Add visible text, alt text on the image inside, or an aria-label such as aria-label=\"Instagram\".",
    examples: unnamedLinks.slice(0, 5).map(([, open]) => describe(open)),
  });

  // 6. Buttons without a name
  const buttons = [
    ...[...body.matchAll(/(<button\b[^>]*>)([\s\S]*?)<\/button>/gi)],
    ...[...body.matchAll(/(<(?:div|span|a)\b[^>]*role\s*=\s*["']button["'][^>]*>)([\s\S]*?)<\/(?:div|span|a)>/gi)],
  ];
  const unnamedButtons = buttons.filter(([, open, inner]) => !/aria-hidden\s*=\s*["']true/i.test(open) && !hasName(open, inner, ids));
  add({
    id: "button-name",
    title: "Buttons have a name",
    status: unnamedButtons.length === 0 ? "pass" : "fail",
    severity: unnamedButtons.length > 3 ? "critical" : "serious",
    wcag: "4.1.2 Name, Role, Value",
    count: unnamedButtons.length,
    detail: unnamedButtons.length
      ? `${unnamedButtons.length} buttons have no text or label (menu, search, close, wishlist and similar icons), so a screen reader just says “button”.`
      : `All ${buttons.length} buttons have a name.`,
    fix: 'Add an aria-label that says what the button does, for example aria-label="Open menu".',
    examples: unnamedButtons.slice(0, 5).map(([, open]) => describe(open)),
  });

  // 7. Form fields without labels
  const labelHtml = [...body.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label>/gi)];
  const labelFor = new Set(labelHtml.map(([, a]) => attr(`<label ${a}>`, "for")).filter(Boolean) as string[]);
  const wrapped = labelHtml.map(([, , inner]) => inner).join(" ");
  const fields = (body.match(/<(input|select|textarea)\b[^>]*>/gi) || []).filter((t) => {
    const type = (attr(t, "type") || "text").toLowerCase();
    return !/^<input/i.test(t) || !["hidden", "submit", "button", "image", "reset"].includes(type);
  });
  const unlabeled = fields.filter((t) => {
    const id = attr(t, "id");
    if (id && labelFor.has(id)) return false;
    if ((attr(t, "aria-label") || "").trim() || attr(t, "aria-labelledby") || (attr(t, "title") || "").trim()) return false;
    return !wrapped.includes(t);
  });
  add({
    id: "field-label",
    title: "Form fields have labels",
    status: unlabeled.length === 0 ? "pass" : "fail",
    severity: "serious",
    wcag: "1.3.1 Info and Relationships, 3.3.2 Labels or Instructions",
    count: unlabeled.length,
    detail: unlabeled.length
      ? `${unlabeled.length} form fields have no label connected to them. Placeholder text disappears when you type and isn’t a reliable label.`
      : fields.length ? `All ${fields.length} form fields have labels.` : "No form fields found on this page.",
    fix: 'Connect a <label for="id"> to each field, or add an aria-label if the label must be hidden.',
    examples: unlabeled.slice(0, 4).map((t) => `${(attr(t, "type") || t.match(/^<(\w+)/)?.[1] || "field").toLowerCase()} ${attr(t, "name") ? `name="${attr(t, "name")}"` : ""} ${attr(t, "placeholder") ? `placeholder="${attr(t, "placeholder")}"` : ""}`.trim().slice(0, 80)),
  });

  // 8. Autocomplete on personal-data fields
  const personal = fields.filter((t) => /email|name|phone|tel|postcode|postal|zip|address|city/i.test(`${attr(t, "type")} ${attr(t, "name")} ${attr(t, "id")}`) && !/search/i.test(`${attr(t, "type")} ${attr(t, "name")}`));
  const noAuto = personal.filter((t) => !attr(t, "autocomplete") || /^off$/i.test(attr(t, "autocomplete") || ""));
  if (personal.length) {
    add({
      id: "autocomplete",
      title: "Personal-data fields support autofill",
      status: noAuto.length === 0 ? "pass" : "warn",
      severity: "moderate",
      wcag: "1.3.5 Identify Input Purpose",
      count: noAuto.length,
      detail: noAuto.length ? `${noAuto.length} name, email, phone or address fields are missing an autocomplete value, which makes forms harder for people with motor or memory difficulties.` : "Personal-data fields declare their purpose.",
      fix: 'Add autocomplete values such as autocomplete="email", "given-name" or "postal-code".',
      examples: noAuto.slice(0, 4).map((t) => attr(t, "name") || attr(t, "id") || "field"),
    });
  }

  // 9. Headings
  const headings = [...body.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  const h1 = headings.filter((h) => h === 1).length;
  const skips = headings.filter((h, i) => i > 0 && h - headings[i - 1] > 1).length;
  add({
    id: "h1",
    title: "Page has one main heading (H1)",
    status: h1 === 1 ? "pass" : h1 === 0 ? "fail" : "warn",
    severity: "moderate",
    wcag: "1.3.1 Info and Relationships, 2.4.6 Headings and Labels",
    count: h1,
    detail: h1 === 1 ? "There is exactly one H1." : h1 === 0 ? "There is no H1, so screen reader users who jump by headings have no clear starting point." : `There are ${h1} H1 headings, which makes the page outline confusing.`,
    fix: "Use one H1 that describes the page, then H2 and H3 for sections in order.",
  });
  if (headings.length > 1) {
    add({
      id: "heading-order",
      title: "Heading levels don't skip",
      status: skips === 0 ? "pass" : "warn",
      severity: "minor",
      wcag: "1.3.1 Info and Relationships",
      count: skips,
      detail: skips ? `Heading levels jump ${skips} time${skips > 1 ? "s" : ""} (for example H2 straight to H4).` : "Heading levels go in order.",
      fix: "Don't skip levels; style headings with CSS instead of picking a level for its size.",
    });
  }

  // 10. Skip link + main landmark
  const firstAnchors = links.slice(0, 8);
  const skip = firstAnchors.some(([open, , inner]) => (attr(open, "href") || "").startsWith("#") && /skip|main content|jump to/i.test(stripTags(inner) + " " + (attr(open, "aria-label") || "")));
  add({
    id: "skip-link",
    title: "“Skip to content” link",
    status: skip ? "pass" : "fail",
    severity: "moderate",
    wcag: "2.4.1 Bypass Blocks",
    detail: skip ? "A skip link was found near the top of the page." : "No skip link was found, so keyboard users must tab through the whole header on every page.",
    fix: 'Add <a href="#main" class="skip-link">Skip to content</a> as the first focusable element, visible on focus.',
  });
  const hasMain = /<main\b|role\s*=\s*["']main["']/i.test(body);
  add({
    id: "main",
    title: "Main content landmark",
    status: hasMain ? "pass" : "warn",
    severity: "moderate",
    wcag: "1.3.1 Info and Relationships",
    detail: hasMain ? "The page has a <main> landmark." : "No <main> landmark, so screen reader users can't jump straight to the content.",
    fix: 'Wrap the page content in <main id="main">.',
  });

  // 11. iframes
  const iframes = body.match(/<iframe\b[^>]*>/gi) || [];
  const untitled = iframes.filter((t) => !(attr(t, "title") || "").trim() && !/aria-hidden\s*=\s*["']true/i.test(t));
  if (iframes.length) {
    add({
      id: "iframe-title",
      title: "Embedded frames have titles",
      status: untitled.length === 0 ? "pass" : "fail",
      severity: "moderate",
      wcag: "4.1.2 Name, Role, Value",
      count: untitled.length,
      detail: untitled.length ? `${untitled.length} embedded frames (maps, videos, widgets) have no title.` : "All embedded frames have a title.",
      fix: 'Add a title that says what the frame is, for example title="Store location map".',
    });
  }

  // 12. Positive tabindex
  const posTab = (body.match(/tabindex\s*=\s*["']?([1-9]\d*)/gi) || []).length;
  if (posTab) {
    add({
      id: "tabindex",
      title: "No positive tabindex",
      status: "fail",
      severity: "moderate",
      wcag: "2.4.3 Focus Order",
      count: posTab,
      detail: `${posTab} elements use a positive tabindex, which breaks the natural keyboard order.`,
      fix: 'Use tabindex="0" or rely on the document order instead.',
    });
  }

  // 13. Generic link text
  const generic = links.filter(([, open, inner]) => /^(click here|here|read more|learn more|more|shop now|discover|view)$/i.test(stripTags(inner)) && !(attr(open, "aria-label") || "").trim());
  if (generic.length) {
    add({
      id: "link-text",
      title: "Link text makes sense on its own",
      status: "warn",
      severity: "minor",
      wcag: "2.4.4 Link Purpose (In Context)",
      count: generic.length,
      detail: `${generic.length} links say things like “Click here” or “Shop now” with no context. In a screen reader's list of links they all sound the same.`,
      fix: "Make the text specific (“Shop women’s boots”) or add an aria-label with the full purpose.",
      examples: [...new Set(generic.map(([, , inner]) => stripTags(inner)))].slice(0, 4),
    });
  }

  // 14. Duplicate IDs
  const dupIds = [...idCounts.entries()].filter(([, n]) => n > 1);
  if (dupIds.length) {
    add({
      id: "duplicate-id",
      title: "IDs are unique",
      status: "warn",
      severity: "minor",
      wcag: "Best practice (affects 1.3.1 and 4.1.2)",
      count: dupIds.length,
      detail: `${dupIds.length} IDs are used more than once. Labels and ARIA references can point at the wrong element.`,
      fix: "Give every id a unique value.",
      examples: dupIds.slice(0, 4).map(([id]) => `#${id.slice(0, 40)}`),
    });
  }

  const overlay = OVERLAYS.find(([re]) => re.test(html))?.[1] ?? null;
  const hasStatement = links.some(([open, , inner]) => /accessib/i.test(`${attr(open, "href")} ${stripTags(inner)}`));
  const visibleText = stripTags(body).length;
  const looksClientRendered = visibleText < 400 || links.length < 5;

  let score = 100;
  for (const f of findings) {
    if (f.status === "fail") score -= PENALTY[f.severity];
    else if (f.status === "warn") score -= Math.ceil(PENALTY[f.severity] / 2);
  }
  score = Math.max(0, Math.min(100, score));
  const order: Record<A11yStatus, number> = { fail: 0, warn: 1, info: 2, pass: 3 };
  const sevOrder: Record<A11ySeverity, number> = { critical: 0, serious: 1, moderate: 2, minor: 3 };
  findings.sort((a, b) => order[a.status] - order[b.status] || sevOrder[a.severity] - sevOrder[b.severity]);

  return {
    ok: true,
    finalUrl,
    score,
    grade: score >= 85 ? "Good" : score >= 60 ? "Needs work" : "Poor",
    findings,
    overlay,
    hasStatement,
    looksClientRendered,
    counts: { images: imgs.length, links: links.length, buttons: buttons.length, fields: fields.length },
  };
}
