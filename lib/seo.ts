import { SITE_NAME } from "@/lib/site";

const BRAND = ` | ${SITE_NAME}`;
const TITLE_MAX = 60;
const DESC_MAX = 160;

/** Full page title (used with `absolute`): drop the brand suffix when it would push the title past ~60 chars (Google truncates). */
export function fitTitle(title: string): string {
  if (title.length > TITLE_MAX && title.endsWith(BRAND)) return title.slice(0, -BRAND.length);
  return title;
}

/** Title without brand: add the brand only when it still fits. */
export function brandTitle(title: string): string {
  const full = `${title}${BRAND}`;
  return full.length <= TITLE_MAX ? full : title;
}

/** Meta description capped at ~160 chars, cut at a sentence or word boundary. */
export function fitDescription(text: string): string {
  if (text.length <= DESC_MAX) return text;
  const cut = text.slice(0, DESC_MAX);
  const sentence = cut.lastIndexOf(". ");
  if (sentence >= 90) return cut.slice(0, sentence + 1);
  const word = cut.lastIndexOf(" ");
  return `${cut.slice(0, word > 0 ? word : DESC_MAX - 1).replace(/[,;:—-]+$/, "")}…`;
}
