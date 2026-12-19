import { headers } from "next/headers";

/** Escape text before interpolating into HTML email bodies. */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Trim, drop control characters (keeps \n and \t for multi-line fields), and cap length. */
export function clampText(value: string, max: number) {
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u2028\u2029]/g, "").trim().slice(0, max);
}

/** Single-line value (names, companies, subjects): no CR/LF so it can never split an email header. */
export function singleLine(value: string, max: number) {
  return clampText(value.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " "), max);
}

/** Plain first name for greetings: letters, spaces, apostrophes and hyphens only. */
export function safeFirstName(name: string) {
  const first = name.trim().split(/\s+/)[0] ?? "";
  // Latin (incl. accents) + Arabic/Urdu letters; everything else is dropped.
  const clean = first.replace(/[^A-Za-z\u00C0-\u024F\u0600-\u06FF'-]/g, "").slice(0, 30);
  return clean || "there";
}

const CONTACT_PLANS = new Set([
  "audit",
  "starter",
  "growth",
  "scale",
  "ai",
  "ai-consult",
  "retainer",
  "custom",
]);

export function sanitizePlan(value: string) {
  const plan = value.trim().toLowerCase().slice(0, 40);
  if (!plan) return "audit";
  if (CONTACT_PLANS.has(plan)) return plan;
  // Allow simple slug-like custom plans from CTAs, still bounded.
  if (/^[a-z0-9][a-z0-9_-]{0,39}$/.test(plan)) return plan;
  return "audit";
}

export function sanitizeSource(value: string) {
  const source = value.trim().toLowerCase().slice(0, 160);
  if (!source) return "direct";
  if (/^[a-z0-9][a-z0-9_./:-]{0,159}$/.test(source)) return source;
  return "direct";
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string) {
  return value.length <= 254 && EMAIL_PATTERN.test(value);
}

/**
 * Best-effort in-memory rate limit (per serverless instance).
 * Bounded so spoofed keys cannot grow memory without limit. The durable layer is
 * the Vercel Firewall rate-limit rule on POST requests (see SECURITY.md).
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 5000;

function prune(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
  // Still too many live keys: drop the oldest entries (Map keeps insertion order).
  while (buckets.size > MAX_BUCKETS) {
    const oldest = buckets.keys().next().value;
    if (oldest === undefined) break;
    buckets.delete(oldest);
  }
}

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  if (buckets.size > MAX_BUCKETS) prune(now);
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  if (current.count >= limit) {
    return { ok: false, remaining: 0 };
  }
  current.count += 1;
  return { ok: true, remaining: limit - current.count };
}

export async function clientKey(prefix: string) {
  const h = await headers();
  // On Vercel these are set by the edge network (client-supplied values are overwritten).
  const vercelIp = h.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  const realIp = h.get("x-real-ip")?.trim();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = (vercelIp || realIp || forwarded || "unknown").slice(0, 64);
  return `${prefix}:${ip}`;
}

export const CV_CONTENT_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

/** Content-Type from the (already validated) extension — never trust the browser's value. */
export function cvContentType(filename: string) {
  const lower = filename.toLowerCase();
  const ext = Object.keys(CV_CONTENT_TYPES).find((e) => lower.endsWith(e));
  return ext ? CV_CONTENT_TYPES[ext] : "application/octet-stream";
}

function includesAscii(buffer: Buffer, needle: string) {
  return buffer.includes(Buffer.from(needle, "latin1"));
}

function includesUtf16(buffer: Buffer, needle: string) {
  return buffer.includes(Buffer.from(needle, "utf16le"));
}

/**
 * PDF (%PDF) or ZIP/DOCX (PK) / OLE (.doc) magic bytes — rejects renamed executables —
 * plus a scan for active content a recruiter's PC could execute: PDF JavaScript,
 * launch actions and embedded files; Word VBA macros.
 */
export function looksLikeAllowedCv(buffer: Buffer, filename: string) {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".pdf")) {
    if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") return false;
    const active = ["/JavaScript", "/JS ", "/JS(", "/JS<", "/JS\n", "/JS\r", "/Launch", "/EmbeddedFile", "/RichMedia", "/XFA"];
    return !active.some((token) => includesAscii(buffer, token));
  }
  if (lower.endsWith(".docx")) {
    const zip = buffer.length >= 4 && buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
    if (!zip) return false;
    // vbaProject.bin = macros (a renamed .docm); oleObject = embedded OLE payloads.
    return !includesAscii(buffer, "vbaProject") && !includesAscii(buffer, "oleObject");
  }
  if (lower.endsWith(".doc")) {
    const ole =
      buffer.length >= 8 &&
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0 &&
      buffer[4] === 0xa1 &&
      buffer[5] === 0xb1 &&
      buffer[6] === 0x1a &&
      buffer[7] === 0xe1;
    if (!ole) return false;
    // OLE directory entry names are UTF-16LE: "Macros" / "_VBA_PROJECT" storages.
    return !includesUtf16(buffer, "Macros") && !includesUtf16(buffer, "_VBA_PROJECT") && !includesAscii(buffer, "_VBA_PROJECT");
  }
  return false;
}
