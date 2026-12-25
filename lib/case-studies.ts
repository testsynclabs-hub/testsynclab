export type PortfolioLane = "manual" | "api" | "mobile";

export const portfolioLaneFilters = [
  { id: "all", label: "All work" },
  { id: "manual", label: "Manual" },
  { id: "api", label: "API" },
  { id: "mobile", label: "Mobile" },
] as const;

export type PortfolioLaneFilter = (typeof portfolioLaneFilters)[number]["id"];

export type CaseStudy = {
  id: string;
  industry: string;
  title: string;
  summary: string;
  problem: string;
  work: string;
  outcome: string;
  lanes: PortfolioLane[];
  services: { href: string; label: string }[];
  deliverables: string[];
};

/**
 * Example engagements: how we approach common projects. These are NOT client results.
 * Replace or add real case studies only with real clients and their permission.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: "saas-checkout",
    industry: "B2B SaaS",
    title: "Checkout & billing before a pricing launch",
    summary:
      "Pre-release coverage for checkout, seats, and failed payments before a pricing go-live.",
    problem:
      "Founders click-test checkout themselves the night before a pricing change, and the same payment edge cases keep coming back.",
    work: "Map the money journeys, then run exploratory and regression testing on billing, seat changes, coupons and failed payments.",
    outcome:
      "A prioritized bug list with steps and video before go-live, and a short regression checklist you can rerun on every pricing change.",
    lanes: ["manual"],
    services: [
      { href: "/saas-testing-services", label: "SaaS testing" },
      { href: "/services/manual-testing", label: "Manual testing" },
      { href: "/exploratory-testing-services", label: "Exploratory testing" },
      { href: "/regression-testing-services", label: "Regression testing" },
    ],
    deliverables: [
      "Critical-journey map for checkout, seats, and failed payments",
      "Exploratory notes plus a regression pass on billing",
      "Pre-release defects with steps, severity, and evidence",
    ],
  },
  {
    id: "mobile-onboarding",
    industry: "Consumer mobile",
    title: "Onboarding funnel before a store release",
    summary:
      "Shared iOS and Android coverage for install, signup, and the first session before a store release.",
    problem:
      "Users drop off between install, sign-up and first use, and nobody has tested iOS and Android side by side.",
    work: "A smoke pass across a device matrix, then deep exploratory testing on login, permissions and the first session.",
    outcome:
      "Bugs per device and OS version with recordings, plus a go/no-go checklist for each store release.",
    lanes: ["mobile", "manual"],
    services: [
      { href: "/mobile-app-testing", label: "Mobile app testing" },
      { href: "/ios-app-testing", label: "iOS app testing" },
      { href: "/android-app-testing", label: "Android app testing" },
      { href: "/smoke-testing-services", label: "Smoke testing" },
    ],
    deliverables: [
      "Shared test notes across iOS and Android",
      "Device-matrix smoke on auth, permissions, and first session",
      "Go/no-go checklist for the store release",
    ],
  },
  {
    id: "api-regression",
    industry: "Fintech-adjacent SaaS",
    title: "API regressions during a weekly ship cadence",
    summary:
      "Contract checks on auth, webhooks, and error shapes, wired into a weekly release gate.",
    problem:
      "The UI looks fine, but API and webhook changes break partner integrations in production.",
    work: "API and contract checks on auth, webhooks and error responses, run before every release.",
    outcome:
      "Failing requests with exact payloads your engineers can reproduce, and a check that runs before each weekly release.",
    lanes: ["api"],
    services: [
      { href: "/services/api-testing", label: "API testing" },
      { href: "/api-testing-services", label: "API testing services" },
      { href: "/continuous-testing-services", label: "Continuous testing" },
      { href: "/fintech-testing-services", label: "Fintech testing" },
    ],
    deliverables: [
      "Contract checks on auth, webhooks, and error shapes",
      "Release-gate checks before each weekly ship",
      "Reproducible payloads for engineering, not screenshot-only bugs",
    ],
  },
];

export function getCaseStudy(id: string) {
  return caseStudies.find((item) => item.id === id);
}

export const auditSampleSections = [
  {
    title: "Risk map",
    detail:
      "Top product journeys ranked by blast radius — checkout, auth, permissions, money paths.",
  },
  {
    title: "Coverage plan",
    detail:
      "What we would test this sprint vs next month: manual depth, API checks, automation candidates.",
  },
  {
    title: "Package fit",
    detail:
      "A clear plan recommendation — Starter, Basic, Growth, or Scale — with weekly hours, depth, and what’s out of scope.",
  },
] as const;
