import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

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

/* ------------------------------------------------------------------ */
/* Social / Open Graph                                                 */
/* ------------------------------------------------------------------ */

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

/** Headline used on the generated share image: the title without " | brand" style suffixes. */
export function ogHeadline(title: string): string {
  const head = (title.split(" | ")[0]?.trim() || title.trim())
    .replace(/&/g, "and")
    .replace(/[<>"'`=\\{}]/g, "");
  return head.length > 110 ? `${head.slice(0, 107).trimEnd()}…` : head;
}

/** URL of the per-page share image rendered by `app/og/route.tsx`. */
export function ogImageUrl(title: string, eyebrow?: string): string {
  const params = new URLSearchParams({ title: ogHeadline(title) });
  if (eyebrow) params.set("eyebrow", eyebrow.slice(0, 60));
  return `/og?${params.toString()}`;
}

type TitleValue = Metadata["title"];

/** Resolve the plain-text title that will appear in <title> (approximating the root template). */
export function resolveTitleText(title: TitleValue): string {
  if (!title) return SITE_TITLE;
  if (typeof title === "string") return brandTitle(title);
  if ("absolute" in title && title.absolute) return title.absolute;
  if ("default" in title && title.default) return title.default;
  return SITE_TITLE;
}

function canonicalPath(meta: Metadata): string | undefined {
  const canonical = meta.alternates?.canonical;
  if (!canonical) return undefined;
  if (typeof canonical === "string") return canonical;
  if (canonical instanceof URL) return canonical.toString();
  const url = (canonical as { url?: string | URL }).url;
  return url ? url.toString() : undefined;
}

/** Absolute URL on the canonical host for a site path (or pass-through if already absolute). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`.replace(/\/$/, "") || SITE_URL;
}

/**
 * Next.js merges metadata *shallowly*: a page that sets `openGraph` replaces the
 * root one entirely (losing siteName, locale and the share image), and a page that
 * does not set `twitter` inherits the homepage's Twitter title/description.
 *
 * `withSocial` fills every social field from the page's own title, description and
 * canonical so each URL gets a correct, page-specific share card + image.
 */
export function withSocial(
  meta: Metadata,
  options: { eyebrow?: string; image?: string; imageAlt?: string } = {},
): Metadata {
  const titleText = resolveTitleText(meta.title);
  const description =
    (typeof meta.description === "string" && meta.description) || SITE_DESCRIPTION;
  const url = canonicalPath(meta);
  const og = (meta.openGraph ?? {}) as NonNullable<Metadata["openGraph"]> & {
    title?: unknown;
    description?: string;
    url?: string | URL;
    images?: unknown;
  };
  const ogTitle = typeof og.title === "string" && og.title ? og.title : titleText;
  const ogDescription = og.description || description;
  const imageAlt = options.imageAlt ?? ogHeadline(ogTitle);
  const defaultImage = {
    url: options.image ?? ogImageUrl(ogTitle, options.eyebrow),
    width: OG_IMAGE_SIZE.width,
    height: OG_IMAGE_SIZE.height,
    alt: imageAlt,
    type: "image/png",
  };
  const images = og.images ?? [defaultImage];

  const openGraph = {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    ...og,
    title: ogTitle,
    description: ogDescription,
    ...(url || og.url ? { url: og.url ?? url } : {}),
    images,
  } as Metadata["openGraph"];

  const twitterImages = Array.isArray(images)
    ? images.map((image) =>
        typeof image === "string" || image instanceof URL
          ? image
          : { url: (image as { url: string | URL }).url, alt: imageAlt },
      )
    : images;

  const twitter = {
    card: "summary_large_image",
    title: ogTitle,
    description: ogDescription,
    images: twitterImages,
    ...(meta.twitter ?? {}),
  } as Metadata["twitter"];

  return {
    ...meta,
    ...(typeof meta.description === "string"
      ? { description: fitDescription(meta.description) }
      : {}),
    openGraph,
    twitter,
  };
}
