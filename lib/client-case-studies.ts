/**
 * Real client case studies.
 *
 * RULES: only add a case study for real work, with the client's permission for every detail
 * shown (their name or anonymous label, numbers, quote). Never invent clients, quotes or numbers.
 * Leave a field as an empty string / empty array if you don't have it; the page hides empty parts.
 *
 * To publish one: copy CASE_STUDY_TEMPLATE into clientCaseStudies below, fill it in, give it a
 * unique slug. It appears at /case-studies/<slug> and on the Case Studies page (/portfolio).
 */

export type BugCounts = { critical: number; high: number; medium: number; low: number };

export type ClientCaseStudy = {
  slug: string;
  /** e.g. "US Shopify store" or "Acme Inc. (US SaaS)" if the client agreed to be named */
  clientType: string;
  /** one-line headline, e.g. "Checkout testing before a Black Friday sale" */
  headline: string;
  /** what was going wrong or what they were worried about */
  problem: string;
  /** what we tested: journeys, devices, tools */
  tested: string[];
  /** bugs found by severity; leave null if not shared */
  bugs: BugCounts | null;
  /** the result, in the client's terms, only what they agreed to share */
  result: string;
  /** client quote, word for word, only with permission */
  quote: { text: string; name: string; role: string } | null;
  services: { href: string; label: string }[];
  /** ISO date the work finished, e.g. "2027-01-15" */
  date: string;
};

/** Placeholder shown at /case-studies/template (not indexed). Do not publish as-is. */
export const CASE_STUDY_TEMPLATE: ClientCaseStudy = {
  slug: "template",
  clientType: "[Client type, e.g. US Shopify store]",
  headline: "[One-line headline: what we tested and why]",
  problem: "[The problem in 1-3 sentences: what was breaking or what they were worried about before launch]",
  tested: [
    "[Journey or area tested, e.g. checkout on iPhone and Android]",
    "[Devices and browsers]",
    "[Tools or methods, e.g. manual exploratory + Playwright regression]",
  ],
  bugs: { critical: 0, high: 0, medium: 0, low: 0 },
  result: "[The result in the client's words, only numbers they agreed to share]",
  quote: { text: "[Client quote, word for word, with permission]", name: "[Name as they want it shown]", role: "[Role, company type]" },
  services: [{ href: "/services", label: "[Service used]" }],
  date: "",
};

export const clientCaseStudies: ClientCaseStudy[] = [];

export function getClientCaseStudy(slug: string) {
  if (slug === CASE_STUDY_TEMPLATE.slug) return CASE_STUDY_TEMPLATE;
  return clientCaseStudies.find((c) => c.slug === slug) ?? null;
}
