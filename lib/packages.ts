export type PackageId = "starter" | "basic" | "growth" | "scale" | "enterprise";

export type PackagePlan = {
  id: PackageId;
  name: string;
  priceLabel: string;
  priceNote: string;
  description: string;
  youWant: string;
  youGet: string;
  capacity: string;
  notIncluded: string;
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
};

/** Shared across Basic / Growth / Scale — price buys depth, not a thinner clock. */
export const WEEKLY_QA_CAPACITY =
  "~40 QA hours / week · your region's calendar" as const;

export const packages: PackagePlan[] = [
  {
    id: "starter",
    name: "Starter",
    priceLabel: "$499",
    priceNote: "per month",
    description:
      "Part-time manual QA for small stores, MVPs, and early SaaS — the key journeys checked before every release.",
    youWant:
      "A real tester on your checkout, sign-up, and core flows — without a full-time budget.",
    youGet: "Manual tests + clear bugs. ~20h/week. $499/mo.",
    capacity: "~20 QA hours / week · your region's calendar",
    notIncluded: "Automation, API suites, or performance testing",
    ctaLabel: "Start with Starter",
    ctaHref: "/contact?plan=starter&source=pricing-card",
    features: [
      "~20 QA hours every week",
      "Manual testing of your key journeys",
      "Shopify / web / mobile (positive + negative)",
      "Clear bug reports with steps and screenshots",
      "Weekly status summary",
      "Upgrade to Basic any month",
    ],
  },
  {
    id: "basic",
    name: "Basic",
    priceLabel: "$999",
    priceNote: "per month",
    description:
      "Hands-on manual QA for web, ecommerce (Shopify/Magento), mobile, and apps — including happy-path and negative checks.",
    youWant:
      "Shopify, Magento, web, or mobile journeys that real people must finish.",
    youGet: "Manual tests + bugs with steps. ~40h/week. $999/mo.",
    capacity: WEEKLY_QA_CAPACITY,
    notIncluded: "Heavy automation builds, load campaigns, or multi-app pods",
    ctaLabel: "Start with Basic",
    ctaHref: "/contact?plan=basic&source=pricing-card",
    features: [
      "~40 QA hours every week",
      "Manual exploratory & regression testing",
      "Shopify / Magento / web / mobile journeys (positive + negative)",
      "Clear bug reports and test notes",
      "Weekly status summary",
      "Weekends & holidays match your region",
      "Email / Slack support window",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    priceLabel: "$1,899",
    priceNote: "per month",
    description:
      "Same ~40 hours a week — plus API checks and automation so releases move faster with fewer surprises.",
    youWant:
      "Cypress, Playwright, Selenium, or APIs that stay green when you ship.",
    youGet: "Automation start + API checks. $1,899/mo.",
    capacity: WEEKLY_QA_CAPACITY,
    notIncluded: "Dedicated full-time pod or multi-brand portfolios",
    featured: true,
    ctaLabel: "Choose Growth",
    ctaHref: "/contact?plan=growth&source=pricing-card",
    features: [
      "~40 QA hours every week",
      "Everything in Basic",
      "API / contract validation",
      "Playwright, Cypress, or Selenium automation start",
      "Regression suites ready for CI",
      "Priority bug triage support",
      "Optional AI testing add-on (scoped separately)",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    priceLabel: "$2,799",
    priceNote: "per month",
    description:
      "Same weekly capacity, deeper stack — gates, reporting, performance spot checks, and a named lead cadence.",
    youWant: "A go / no-go before you ship — not Friday-night clicking.",
    youGet: "Release gates, JMeter spots, named lead. $2,799/mo.",
    capacity: WEEKLY_QA_CAPACITY,
    notIncluded: "24/7 follow-the-sun staffing (available as Enterprise)",
    ctaLabel: "Choose Scale",
    ctaHref: "/contact?plan=scale&source=pricing-card",
    features: [
      "~40 QA hours every week",
      "Everything in Growth",
      "Performance spot checks (JMeter)",
      "Release-gate checklist & sign-off support",
      "Named lead cadence",
      "Priority turnaround on critical paths",
      "Optional AI testing add-on (scoped separately)",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceLabel: "Custom",
    priceNote: "let’s discuss",
    description:
      "Need more than one pod, a game or desktop scope, multi-product coverage, SLAs, or compliance-minded delivery? We’ll scope it with you.",
    youWant: "A game, desktop app, several products, or a custom SLA.",
    youGet: "A scoped pod after the free audit — not a guess.",
    capacity: "Dedicated pods · custom SLA · your region's calendar",
    notIncluded: "Scoped only after discovery — no surprise line items",
    ctaLabel: "Talk to an expert",
    ctaHref: "/contact?plan=enterprise&source=pricing-card",
    features: [
      "Multi-app / multi-squad capacity",
      "Custom SLAs and reporting",
      "Dedicated QA pod options",
      "Weekends & holidays match your region",
      "Compliance-minded workflows",
      "Strategic quality roadmap",
      "AI testing pods available on request",
    ],
  },
];

export const pricingComparePoints = [
  {
    title: "Part-time or full-time",
    detail:
      "Starter is ~20 hours a week for smaller products. Basic, Growth, and Scale all include ~40 hours a week — the price buys depth (API, automation, release gates), not more hours.",
  },
  {
    title: "Your region's calendar",
    detail:
      "We align offs to the client's market — weekends and public holidays for where your team sits — so planning stays predictable.",
  },
  {
    title: "vs hiring full-time QA",
    detail:
      "A mid-level US hire often lands $90k–$130k+ fully loaded before tools and ramp. A retainer starts coverage this month.",
  },
] as const;
