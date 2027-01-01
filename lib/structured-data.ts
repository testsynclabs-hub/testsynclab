import { ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID } from "@/lib/site";

export type Crumb = { name: string; path: string };

function abs(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** BreadcrumbList node. "Home" is prepended automatically. */
export function breadcrumbNode(crumbs: Crumb[]) {
  const items = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(crumbs.at(-1)?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: abs(crumb.path),
    })),
  };
}

/** WebPage-family node tied to the site's WebSite + Organization ids. */
export function webPageNode(options: {
  path: string;
  name: string;
  description: string;
  type?:
    | "WebPage"
    | "AboutPage"
    | "ContactPage"
    | "FAQPage"
    | "CollectionPage"
    | "CheckoutPage"
    | "ItemPage";
  withBreadcrumb?: boolean;
}) {
  const url = abs(options.path);
  return {
    "@type": options.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(options.withBreadcrumb === false
      ? {}
      : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
  };
}

/**
 * Standard page graph: WebPage (typed) + BreadcrumbList (+ any extra nodes).
 * Render with <JsonLd data={pageGraph(...)} />.
 */
export function pageGraph(options: {
  path: string;
  name: string;
  description: string;
  type?: Parameters<typeof webPageNode>[0]["type"];
  crumbs: Crumb[];
  extra?: Record<string, unknown>[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageNode({
        path: options.path,
        name: options.name,
        description: options.description,
        type: options.type,
      }),
      breadcrumbNode(options.crumbs),
      ...(options.extra ?? []),
    ],
  };
}

export const providerRef = { "@id": ORG_ID, name: SITE_NAME } as const;
