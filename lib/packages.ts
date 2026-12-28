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
    priceLabel: "$449",
    priceNote: "per month",
    description:
      "Part-time manual QA for small stores, MVPs, and early SaaS — the key journeys checked before every release.",
    youWant:
      "A real tester on your checkout, sign-up, and core flows — without a full-time budget.",
    youGet: "Manual tests + clear bugs. ~15h/week. $449/mo.",
    capacity: "~15 QA hours / week · your region's calendar",
    notIncluded: "Automation, API suites, or performance testing",
    ctaLabel: "Start with Starter",
    ctaHref: "/contact?plan=starter&source=pricing-card",
    features: [
      "~15 QA hours every week",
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
      "Starter is ~15 hours a week for smaller products. Basic, Growth, and Scale all include ~40 hours a week — the price buys depth (API, automation, release gates), not more hours.",
  },
  {
    title: "Your region's calendar",
    detail:
      "We align offs to the client's market — weekends and public holidays for where your team sits — so planning stays predictable.",
  },
  {
    title: "vs hiring full-time QA",
    detail:
      "The median US salary for QA analysts and testers was $104,300 in May 2025, before benefits, tools, and months of recruiting. A retainer starts coverage this month.",
    sourceLabel: "Source: US Bureau of Labor Statistics",
    sourceHref:
      "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
  },
] as const;

/** Side-by-side view of the four monthly QA plans. true = included, false = not included, string = detail. */
export const planComparisonColumns = ["Starter", "Basic", "Growth", "Scale"] as const;

export const planComparisonRows: {
  label: string;
  values: [boolean | string, boolean | string, boolean | string, boolean | string];
}[] = [
  { label: "Price per month", values: ["$449", "$999", "$1,899", "$2,799"] },
  { label: "QA hours per week", values: ["~15", "~40", "~40", "~40"] },
  { label: "Manual testing of key journeys", values: [true, true, true, true] },
  { label: "Bug reports with steps and screenshots", values: [true, true, true, true] },
  { label: "Weekly status summary", values: [true, true, true, true] },
  { label: "Exploratory and regression testing", values: [false, true, true, true] },
  { label: "Email / Slack support window", values: [false, true, true, true] },
  { label: "API / contract checks", values: [false, false, true, true] },
  { label: "Playwright, Cypress, or Selenium automation", values: [false, false, true, true] },
  { label: "Regression suite ready for CI", values: [false, false, true, true] },
  { label: "Priority bug triage", values: [false, false, true, true] },
  { label: "Performance spot checks (JMeter)", values: [false, false, false, true] },
  { label: "Release-gate checklist and sign-off", values: [false, false, false, true] },
  { label: "Named QA lead", values: [false, false, false, true] },
  { label: "AI testing add-on", values: [false, "On request", "Optional", "Optional"] },
];

export const riskFreeWeek = {
  heading: "What \"risk-free first week\" means",
  points: [
    "Week one is a normal working week on your product, on the plan you picked.",
    "If it isn't useful, tell us at the end of the week and you don't pay for it.",
    "If you stay, billing runs month to month. No annual contract, cancel any month.",
  ],
} as const;

/** One-off, fixed-price tests. A low-risk first step before a monthly plan. */
export const oneOffTests = [
  {
    name: "Bug Bash",
    price: "$499",
    href: "/bug-bash-testing",
    summary:
      "A small team of testers (usually 3 to 5) spends a day trying to break your app or site on real phones and browsers. Every bug with steps and video within 48 hours.",
  },
  {
    name: "App launch testing",
    price: "Fixed quote",
    href: "/app-launch-testing",
    summary:
      "A full pre-launch pass on iOS and Android: sign-up, payments, notifications, store-review issues. Quoted per app before we start.",
  },
  {
    name: "Real User Test",
    price: "$299",
    href: "/real-user-testing",
    summary:
      "5 people who have never seen your product try to use it while recording their screen and voice. You see where they get stuck, in 3 business days.",
  },
  {
    name: "Google Play Launch QA",
    price: "$149",
    href: "/google-play-closed-testing",
    summary:
      "Real testing during your 14-day Google Play closed test: 3 rounds on Android phones, a bug report each round, and help with the production access form.",
  },
] as const;
