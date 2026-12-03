import { headers } from "next/headers";
import { SITE_URL } from "@/lib/site";

function hostOf(value: string | null | undefined) {
  if (!value) return null;
  try {
    return new URL(value.includes("://") ? value : `https://${value}`).hostname.toLowerCase();
  } catch {
    return null;
  }
}

/**
 * Reject cross-site POSTs to server actions (CSRF guard, in addition to Next.js'
 * built-in Origin/Host check).
 *
 * Accepted origins — exact hostname matches only:
 *  - the canonical site (www.testsynclab.com) and its apex
 *  - this deployment's own hostname (covers Vercel preview URLs of *this* project)
 *  - localhost during development
 * Any other *.vercel.app origin (anyone can deploy there) is rejected, and a
 * request without an Origin header is rejected (browsers always send it on POST).
 */
export async function assertTrustedOrigin(): Promise<boolean> {
  const h = await headers();
  const originHost = hostOf(h.get("origin")?.trim());
  if (!originHost) return false;

  const allowed = new Set<string>();
  const canonical = hostOf(SITE_URL);
  if (canonical) {
    allowed.add(canonical);
    allowed.add(canonical.replace(/^www\./, ""));
  }

  // The host this request was served on (Vercel sets x-forwarded-host).
  const requestHost = hostOf(
    h.get("x-forwarded-host")?.split(",")[0]?.trim() || h.get("host")?.trim(),
  );
  if (requestHost) allowed.add(requestHost);

  // Vercel system env: this deployment's own URLs (preview + branch aliases).
  for (const value of [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]) {
    const host = hostOf(value);
    if (host) allowed.add(host);
  }

  if (process.env.NODE_ENV !== "production") {
    allowed.add("localhost");
    allowed.add("127.0.0.1");
  }

  return allowed.has(originHost);
}
