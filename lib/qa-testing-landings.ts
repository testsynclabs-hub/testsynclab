import type { RankLanding } from "@/lib/rank-landings";

const NA = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Europe",
] as const;

/** Extra commercial testing-intent landings (SaaS, ecommerce, E2E, tools). */
export const qaTestingLandings: RankLanding[] = [
  {
    slug: "saas-testing-services",
    path: "/saas-testing-services",
    navLabel: "SaaS testing services",
    navDescription: "QA for multi-tenant SaaS that ships weekly.",
    eyebrow: "SaaS testing",
    h1: "SaaS testing services for product teams that ship every week",
    title: "SaaS Testing Services | Remote QA Retainers from $449 | TestSync Lab",
    description:
      "SaaS testing services for US and global product teams. Manual QA, API checks, Playwright automation, and release gates on monthly retainers from $449. Free audit.",
    keywords: [
      "SaaS testing services",
      "SaaS QA testing",
      "SaaS software testing",
      "QA for SaaS companies",
      "SaaS regression testing",
      "hire SaaS testers",
    ],
    intro:
      "SaaS testing is permissions, multi-tenant edge cases, billing hooks, and weekly deploys — not a one-time UAT weekend. TestSync Lab runs remote SaaS testing services on monthly retainers for USA-first buyers, plus UK, Canada, Australia, and Europe.",
    highlights: [
      {
        title: "Built for SaaS release trains",
        detail:
          "Smoke + regression on auth, roles, billing, and core workflows every cycle.",
      },
      {
        title: "API + UI together",
        detail:
          "Contract checks catch backend breaks; exploratory QA catches UX and logic gaps.",
      },
      {
        title: "Retainers from $449",
        detail:
          "Basic / Growth / Scale — ~40 QA hours/week. AI features scoped separately.",
      },
    ],
    pains: [
      {
        title: "Generic website testers on a SaaS product",
        detail:
          "We test tenancy, roles, and money paths — the bugs that create churn.",
      },
      {
        title: "Flaky suites that block nobody",
        detail:
          "Growth/Scale stabilize Playwright on critical SaaS journeys.",
      },
      {
        title: "Hiring too slow for the next launch",
        detail:
          "Coverage starts in days after a free audit — see /qa-services-usa.",
      },
    ],
    faqs: [
      {
        question: "Do you test B2B and B2C SaaS?",
        answer:
          "Yes. Share roles, billing model, and next release on the audit form. We map a risk pack before you buy.",
      },
      {
        question: "Is SaaS testing different from software QA services?",
        answer:
          "Same lab and packages. This page targets SaaS search intent. Also see /software-qa-services.",
      },
      {
        question: "How do we start?",
        answer: "Free audit at /contact.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "SaaS testing services",
  },
  {
    slug: "ecommerce-testing-services",
    path: "/ecommerce-testing-services",
    navLabel: "Ecommerce testing services",
    navDescription: "Shopify, Magento, and custom store QA.",
    eyebrow: "Ecommerce QA",
    h1: "Ecommerce testing services for Shopify, Magento, and custom stores",
    title: "Ecommerce Testing Services | Shopify Magento QA from $449",
    description:
      "Ecommerce testing services for Shopify, Magento, and custom stores. Cart, checkout, payments, coupons, and admin QA on remote retainers from $449. Free audit.",
    keywords: [
      "ecommerce testing services",
      "Shopify testing services",
      "Magento testing",
      "ecommerce QA testing",
      "checkout testing services",
      "online store testing",
    ],
    intro:
      "Ecommerce testing protects cart, checkout, pay, refunds, and coupons — the flows that print money. TestSync Lab runs remote ecommerce QA for Shopify, Magento, and custom stores on monthly retainers, with positive and negative cases USA and global merchants can trust.",
    highlights: [
      {
        title: "Checkout-first risk packs",
        detail:
          "Happy path + failure path: declined cards, bad coupons, inventory edge cases.",
      },
      {
        title: "Store + admin coverage",
        detail:
          "Storefront journeys and the admin workflows your ops team actually uses.",
      },
      {
        title: "Automation when checkout stabilizes",
        detail:
          "Growth adds Playwright/Cypress on money paths so regressions do not return.",
      },
    ],
    pains: [
      {
        title: "Friday deploys that break checkout",
        detail:
          "A named regression pack beats founder QA the night before a campaign.",
      },
      {
        title: "Theme updates with silent cart bugs",
        detail:
          "We re-verify critical paths after theme/app changes.",
      },
      {
        title: "Agencies that only screenshot desktop",
        detail:
          "Mobile web checkout and payment edge cases are in scope when you need them.",
      },
    ],
    faqs: [
      {
        question: "Shopify and Magento only?",
        answer:
          "Those are common. Custom ecommerce stacks are fine — tell us the platform on /contact.",
      },
      {
        question: "Which package for a store?",
        answer:
          "Most stores start Basic ($999). Add Growth when you want automated checkout guards.",
      },
      {
        question: "Related pages?",
        answer:
          "/services/manual-testing and /regression-testing-services.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Ecommerce testing services",
  },
  {
    slug: "functional-testing-services",
    path: "/functional-testing-services",
    navLabel: "Functional testing services",
    navDescription: "Does the feature work — end user journeys verified.",
    eyebrow: "Functional testing",
    h1: "Functional testing services for web and SaaS products",
    title: "Functional Testing Services | Remote QA from $449 | TestSync Lab",
    description:
      "Functional testing services for SaaS and web apps. Verify features against requirements with exploratory + structured QA — monthly retainers from $449. Free audit.",
    keywords: [
      "functional testing services",
      "functional QA testing",
      "functional software testing",
      "hire functional testers",
      "outsourced functional testing",
    ],
    intro:
      "Functional testing answers: does this feature work for real users? TestSync Lab delivers remote functional testing services — requirements-based checks plus exploratory judgment — inside monthly retainers for US and global product teams.",
    highlights: [
      {
        title: "Requirements + exploration",
        detail:
          "We verify acceptance criteria and still hunt the edge cases scripts miss.",
      },
      {
        title: "Engineer-ready defects",
        detail:
          "Severity, steps, environment, evidence in Slack or Jira.",
      },
      {
        title: "Pairs with API and automation",
        detail:
          "Functional UI work sits beside /api-testing-services and /automation-testing-services as you grow.",
      },
    ],
    pains: [
      {
        title: "Ticket-only testing with no product sense",
        detail:
          "We understand business logic — permissions, billing, workflows.",
      },
      {
        title: "Functional testing only at the end",
        detail:
          "Retainers keep functional coverage on every weekly release.",
      },
      {
        title: "No link to regression",
        detail:
          "New functional finds feed the regression pack on /regression-testing-services.",
      },
    ],
    faqs: [
      {
        question: "Functional vs E2E testing?",
        answer:
          "Functional focuses on feature correctness; E2E walks full user journeys. We do both — see /end-to-end-testing.",
      },
      {
        question: "How do we start?",
        answer: "Free audit at /contact with feature list or tickets.",
      },
      {
        question: "USA delivery?",
        answer: "Yes — /qa-services-usa.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Functional testing services",
  },
  {
    slug: "end-to-end-testing",
    path: "/end-to-end-testing",
    navLabel: "End-to-end testing",
    navDescription: "Full user journeys across UI, API, and integrations.",
    eyebrow: "E2E testing",
    h1: "End-to-end testing for critical SaaS user journeys",
    title: "End-to-End Testing Services E2E | Remote QA Retainers from $449",
    description:
      "End-to-end testing (E2E) for SaaS journeys across UI, API, and integrations. Manual + Playwright E2E on retainers from $449. Free QA audit.",
    keywords: [
      "end to end testing",
      "E2E testing services",
      "end-to-end testing company",
      "E2E QA testing",
      "Playwright end to end testing",
      "hire E2E testers",
    ],
    intro:
      "End-to-end testing proves a real user can finish the job — signup to value, cart to paid, invite to active seat. TestSync Lab designs and runs E2E journeys manually and with Playwright where stable, for USA and global SaaS teams on monthly retainers.",
    highlights: [
      {
        title: "Journeys that match revenue",
        detail:
          "We map E2E paths from how customers buy and use the product — not random clicks.",
      },
      {
        title: "Manual E2E + automated guards",
        detail:
          "Humans explore; automation locks stable E2E contracts in CI on Growth/Scale.",
      },
      {
        title: "Integrations included when scoped",
        detail:
          "Payments, email, SSO, webhooks — call out systems on the audit form.",
      },
    ],
    pains: [
      {
        title: "Unit tests green, customers blocked",
        detail:
          "E2E catches integration gaps unit tests never see.",
      },
      {
        title: "Giant E2E suites that flake",
        detail:
          "We keep a thin trusted set and grow from escapes.",
      },
      {
        title: "E2E only before “big bang” releases",
        detail:
          "Weekly shippers need always-on journey coverage.",
      },
    ],
    faqs: [
      {
        question: "Playwright for E2E?",
        answer:
          "Yes — default for web. See /playwright-testing-company and /automation-testing-services.",
      },
      {
        question: "Mobile E2E too?",
        answer:
          "Yes when builds allow — /mobile-app-testing.",
      },
      {
        question: "How do we start?",
        answer: "Free audit at /contact.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "End-to-end testing services",
  },
  {
    slug: "smoke-testing-services",
    path: "/smoke-testing-services",
    navLabel: "Smoke testing services",
    navDescription: "Fast ship/no-ship checks on every build.",
    eyebrow: "Smoke testing",
    h1: "Smoke testing services for fast SaaS release confidence",
    title: "Smoke Testing Services | Release Smoke QA from $449 | TestSync Lab",
    description:
      "Smoke testing services for SaaS releases. Fast ship/no-ship checks on critical paths — manual and CI smoke — on remote retainers from $449. Free audit.",
    keywords: [
      "smoke testing services",
      "smoke testing QA",
      "software smoke testing",
      "release smoke testing",
      "build smoke test services",
    ],
    intro:
      "Smoke testing answers: is this build worth deeper testing? TestSync Lab runs remote smoke testing services — thin critical-path checks after deploys — so US and global teams get a fast ship/no-ship signal before full regression.",
    highlights: [
      {
        title: "Minutes-to-signal packs",
        detail:
          "Auth, home/dashboard, and top money path — enough to catch broken builds early.",
      },
      {
        title: "Pairs with full regression",
        detail:
          "Smoke first, then deeper packs on /regression-testing-services.",
      },
      {
        title: "CI smoke when ready",
        detail:
          "Growth/Scale can wire automated smoke into your pipeline.",
      },
    ],
    pains: [
      {
        title: "Deploying and hoping",
        detail:
          "A named smoke cycle beats Slack silence after release.",
      },
      {
        title: "Smoke suites that take hours",
        detail:
          "If smoke is slow, it is not smoke. We keep it thin on purpose.",
      },
      {
        title: "No owner after CI goes green",
        detail:
          "Humans still smoke new UI that automation does not cover yet.",
      },
    ],
    faqs: [
      {
        question: "Smoke vs sanity testing?",
        answer:
          "Smoke is build confidence; sanity is narrow verification after a fix. We use both language as your team prefers — see /blog/smoke-testing-vs-sanity-testing.",
      },
      {
        question: "How do we start?",
        answer: "Free audit at /contact with your deploy cadence.",
      },
      {
        question: "Related?",
        answer: "/continuous-testing-services and /end-to-end-testing.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Smoke testing services",
  },
  {
    slug: "uat-testing-services",
    path: "/uat-testing-services",
    navLabel: "UAT testing services",
    navDescription: "User acceptance style verification before go-live.",
    eyebrow: "UAT",
    h1: "UAT testing services that make go-live less scary",
    title: "UAT Testing Services | User Acceptance Testing Support from $449",
    description:
      "UAT testing services for SaaS and web launches. Structured user-acceptance style verification, scripts, and defect triage on remote retainers from $449. Free audit.",
    keywords: [
      "UAT testing services",
      "user acceptance testing services",
      "UAT QA support",
      "hire UAT testers",
      "acceptance testing services",
    ],
    intro:
      "UAT testing services help stakeholders accept a release with evidence — not vibes. TestSync Lab supports user-acceptance style cycles: scripts from acceptance criteria, exploratory around the edges, and clear defects before go-live for USA and global product teams.",
    highlights: [
      {
        title: "Acceptance criteria → executable checks",
        detail:
          "We turn tickets and AC into a UAT pack your PM can follow.",
      },
      {
        title: "Business + edge coverage",
        detail:
          "Happy path for sign-off; negatives so go-live is not a surprise.",
      },
      {
        title: "Handoff stakeholders understand",
        detail:
          "Pass/fail with evidence — not a raw bug dump.",
      },
    ],
    pains: [
      {
        title: "UAT left to busy founders",
        detail:
          "A structured pack replaces last-minute clicking.",
      },
      {
        title: "UAT scripts nobody maintains",
        detail:
          "Retainers keep acceptance packs current as features move.",
      },
      {
        title: "UAT with no defect severity",
        detail:
          "We triage so blockers are obvious before launch day.",
      },
    ],
    faqs: [
      {
        question: "Do you replace business UAT sign-off?",
        answer:
          "No — you still own accept/reject. We prepare and execute the verification so sign-off is informed.",
      },
      {
        question: "UAT vs regression?",
        answer:
          "UAT is acceptance-focused; regression protects prior scope. Most launches need both.",
      },
      {
        question: "How do we start?",
        answer: "Share AC and launch date on /contact.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "UAT testing services",
  },
  {
    slug: "api-testing-services",
    path: "/api-testing-services",
    navLabel: "API testing services",
    navDescription: "REST/GraphQL contract and integration QA.",
    eyebrow: "API testing",
    h1: "API testing services for REST and GraphQL backends",
    title: "API Testing Services | REST GraphQL QA Retainers | TestSync Lab",
    description:
      "API testing services for REST and GraphQL. Contract checks, auth, and integration QA on remote retainers — Growth from $1,899 or scoped with manual QA. Free audit.",
    keywords: [
      "API testing services",
      "REST API testing",
      "GraphQL testing services",
      "API QA testing",
      "hire API testers",
      "Postman testing services",
    ],
    intro:
      "API testing services catch auth, contract, and integration breaks before the UI lies. TestSync Lab validates REST and GraphQL APIs inside remote retainers — Postman suites and CI-ready checks — for USA and global SaaS teams. Deep lane also on /services/api-testing.",
    highlights: [
      {
        title: "Contracts that protect the UI",
        detail:
          "Schema, status codes, auth, and error shapes your clients depend on.",
      },
      {
        title: "CI-friendly collections",
        detail:
          "Suites you can rerun on every meaningful backend change.",
      },
      {
        title: "Pairs with functional/E2E",
        detail:
          "API signal + UI journeys = fewer “works in Postman” surprises.",
      },
    ],
    pains: [
      {
        title: "UI automation only",
        detail:
          "Many SaaS bugs are API-level. We test there first when it pays.",
      },
      {
        title: "No auth/negative coverage",
        detail:
          "Permissions and failure contracts are first-class.",
      },
      {
        title: "Collections that rot",
        detail:
          "Retainers keep API packs updated with the release train.",
      },
    ],
    faqs: [
      {
        question: "Which package includes API testing?",
        answer:
          "Growth ($1,899) and Scale include API depth. Basic can add light API smoke when scoped.",
      },
      {
        question: "GraphQL supported?",
        answer: "Yes — say so on the audit form.",
      },
      {
        question: "How do we start?",
        answer: "Free audit at /contact with API docs or staging.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "API testing services",
  },
  {
    slug: "performance-testing-services",
    path: "/performance-testing-services",
    navLabel: "Performance testing services",
    navDescription: "Load signals and p95 gates before traffic spikes.",
    eyebrow: "Performance testing",
    h1: "Performance testing services for SaaS traffic spikes",
    title: "Performance Testing Services | Load & p95 QA | TestSync Lab",
    description:
      "Performance testing services for SaaS — load spot checks, p95 latency, and error-rate gates with JMeter-style profiles on Scale retainers. Free audit.",
    keywords: [
      "performance testing services",
      "load testing services",
      "software performance testing",
      "p95 latency testing",
      "JMeter testing services",
      "SaaS performance QA",
    ],
    intro:
      "Performance testing services prove your release survives real traffic — not just a happy demo. TestSync Lab runs load spot checks and p95/error-rate style gates (JMeter-based profiles) on Scale retainers for USA and global SaaS teams. Also see /services/performance-testing and /load-testing-services.",
    highlights: [
      {
        title: "Spot checks that inform go/no-go",
        detail:
          "Targeted load on critical APIs/journeys — not a month-long perf program by default.",
      },
      {
        title: "Bottleneck notes for eng",
        detail:
          "Actionable findings, not only charts.",
      },
      {
        title: "On Scale (or scoped Enterprise)",
        detail:
          "Performance depth sits in Scale ($2,799) or custom scopes — keep Basic/Growth honest.",
      },
    ],
    pains: [
      {
        title: "Launch day meltdown",
        detail:
          "A pre-launch spot check beats learning p95 in production.",
      },
      {
        title: "Perf theater with no release gate",
        detail:
          "We agree what fails the ship decision before the run.",
      },
      {
        title: "Only UI load tools",
        detail:
          "API-level load often finds the real bottleneck faster.",
      },
    ],
    faqs: [
      {
        question: "Full-time performance engineering?",
        answer:
          "We offer release-oriented spot checks. Continuous perf programs can be scoped as Enterprise.",
      },
      {
        question: "Load vs stress?",
        answer:
          "We can run both profiles when scoped — see /load-testing-services and /blog/load-testing-vs-stress-testing.",
      },
      {
        question: "How do we start?",
        answer: "Audit at /contact with target RPS and critical endpoints.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Performance testing services",
  },
  {
    slug: "load-testing-services",
    path: "/load-testing-services",
    navLabel: "Load testing services",
    navDescription: "Load profiles before campaigns and launches.",
    eyebrow: "Load testing",
    h1: "Load testing services before launches and campaigns",
    title: "Load Testing Services | SaaS Load QA | TestSync Lab",
    description:
      "Load testing services for SaaS launches and campaigns. JMeter-style load profiles, error rates, and latency signals on Scale or scoped engagements. Free audit.",
    keywords: [
      "load testing services",
      "website load testing",
      "API load testing",
      "load testing company",
      "hire load testers",
      "JMeter load testing services",
    ],
    intro:
      "Load testing services simulate expected concurrency so launches and campaigns do not invent your capacity plan in production. TestSync Lab runs scoped load profiles for critical APIs and journeys — paired with clear pass/fail signals — for US and global SaaS teams.",
    highlights: [
      {
        title: "Scenario-based load",
        detail:
          "Login, search, checkout, or your top API — not random noise.",
      },
      {
        title: "Signals eng can use",
        detail:
          "Latency, errors, and bottleneck notes tied to the release decision.",
      },
      {
        title: "Honest packaging",
        detail:
          "Load depth on Scale/Enterprise. Classic functional QA remains on Basic/Growth.",
      },
    ],
    pains: [
      {
        title: "Marketing traffic without a load story",
        detail:
          "Run a profile before the campaign, not during it.",
      },
      {
        title: "Load tests nobody interprets",
        detail:
          "We translate results into ship risk language.",
      },
      {
        title: "One huge annual load test",
        detail:
          "Spot checks around real releases beat a dusty annual ritual.",
      },
    ],
    faqs: [
      {
        question: "Same as performance testing services?",
        answer:
          "Closely related. /performance-testing-services is the broader hub; this page targets load-testing search intent.",
      },
      {
        question: "Tools?",
        answer:
          "JMeter-style profiles are our common path; tell us if you standardize on another tool.",
      },
      {
        question: "How do we start?",
        answer: "/contact with expected peak traffic.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Load testing services",
  },
  {
    slug: "selenium-testing-services",
    path: "/selenium-testing-services",
    navLabel: "Selenium testing services",
    navDescription: "Selenium automation for teams already on the stack.",
    eyebrow: "Selenium",
    h1: "Selenium testing services for teams standardized on Selenium",
    title: "Selenium Testing Services | Selenium QA Automation | TestSync Lab",
    description:
      "Selenium testing services for SaaS teams on Selenium. Stabilize suites, cut flakes, wire CI — or migrate paths to Playwright when it pays. Retainers from $449+. Free audit.",
    keywords: [
      "Selenium testing services",
      "Selenium automation services",
      "Selenium QA",
      "hire Selenium testers",
      "Selenium testing company",
    ],
    intro:
      "Selenium testing services should make your existing investment trustworthy. TestSync Lab stabilizes Selenium suites, reduces flakes, and wires CI for USA and global SaaS teams — or helps migrate critical paths to Playwright when that is the honest upgrade. Also /automation-testing-services.",
    highlights: [
      {
        title: "Work in your Selenium stack",
        detail:
          "No forced rewrite on day one. Stabilize signal first.",
      },
      {
        title: "Flake triage ownership",
        detail:
          "Red builds that eng ignores are not automation — we fix trust.",
      },
      {
        title: "Optional Playwright path",
        detail:
          "When migration pays, see /playwright-testing-company.",
      },
    ],
    pains: [
      {
        title: "Legacy Selenium nobody wants to touch",
        detail:
          "We prune dead tests and protect money paths first.",
      },
      {
        title: "Selenium + no CI gate",
        detail:
          "Suites that never block a bad deploy waste runway.",
      },
      {
        title: "Vendor rewrites everything",
        detail:
          "We propose migration only where ROI is clear.",
      },
    ],
    faqs: [
      {
        question: "Do you prefer Playwright?",
        answer:
          "For greenfield web, yes. For Selenium shops, we meet you where you are.",
      },
      {
        question: "Which package?",
        answer:
          "Growth/Scale for automation depth. Audit first on /contact.",
      },
      {
        question: "Related?",
        answer: "/cypress-testing-services and /automation-testing-services.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Selenium testing services",
  },
  {
    slug: "cypress-testing-services",
    path: "/cypress-testing-services",
    navLabel: "Cypress testing services",
    navDescription: "Cypress automation and CI for web SaaS.",
    eyebrow: "Cypress",
    h1: "Cypress testing services for web SaaS teams",
    title: "Cypress Testing Services | Cypress QA Automation | TestSync Lab",
    description:
      "Cypress testing services for SaaS. Build or stabilize Cypress suites, cut flakes, wire CI — Growth retainers from $1,899. Free audit.",
    keywords: [
      "Cypress testing services",
      "Cypress automation services",
      "Cypress QA",
      "hire Cypress testers",
      "Cypress testing company",
    ],
    intro:
      "Cypress testing services for teams that already standardized on Cypress — or want Cypress for critical web journeys. TestSync Lab builds maintainable specs, owns flake triage, and wires CI gates inside Growth/Scale retainers for US and global SaaS.",
    highlights: [
      {
        title: "Critical-path Cypress first",
        detail:
          "Auth and money paths before a thousand shallow clicks.",
      },
      {
        title: "CI you can trust",
        detail:
          "Runtime and flake budget that eng will actually wait for.",
      },
      {
        title: "Works beside Playwright shops",
        detail:
          "If you later mix tools, we keep ownership clear — see /playwright-testing-company.",
      },
    ],
    pains: [
      {
        title: "Cypress installed, suite ignored",
        detail:
          "We restore signal and document what blocks merge.",
      },
      {
        title: "Over-mocking that hides bugs",
        detail:
          "We balance isolation with real integration risk.",
      },
      {
        title: "No manual pair for new UI",
        detail:
          "Automation + exploratory QA in one retainer.",
      },
    ],
    faqs: [
      {
        question: "Cypress or Playwright?",
        answer:
          "Use what your team owns. Greenfield default is often Playwright; Cypress-standard teams should stay consistent.",
      },
      {
        question: "Package fit?",
        answer: "Growth or Scale. Start via /contact.",
      },
      {
        question: "Related?",
        answer: "/automation-testing-services and /selenium-testing-services.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Cypress testing services",
  },
  {
    slug: "continuous-testing-services",
    path: "/continuous-testing-services",
    navLabel: "Continuous testing services",
    navDescription: "QA that keeps pace with CI/CD deploys.",
    eyebrow: "Continuous testing",
    h1: "Continuous testing services for CI/CD SaaS teams",
    title: "Continuous Testing Services | CI/CD QA Retainers | TestSync Lab",
    description:
      "Continuous testing services for SaaS CI/CD — smoke gates, regression packs, and human exploratory QA that keep pace with deploys. Retainers from $449. Free audit.",
    keywords: [
      "continuous testing services",
      "continuous testing CI/CD",
      "CI CD QA services",
      "continuous QA testing",
      "shift left testing services",
    ],
    intro:
      "Continuous testing services mean quality feedback on every meaningful change — not a weekend QA phase. TestSync Lab pairs CI smoke/regression with senior exploratory QA so USA and global SaaS teams can deploy without gambling. Deep read: /blog/continuous-testing-for-saas-ci-cd.",
    highlights: [
      {
        title: "Pipeline + human loop",
        detail:
          "Fast automated gates; humans on new risk every sprint.",
      },
      {
        title: "Clear release policy",
        detail:
          "What must pass to deploy vs what warns — written down.",
      },
      {
        title: "Compounds in a retainer",
        detail:
          "Packs and ownership improve month over month.",
      },
    ],
    pains: [
      {
        title: "CD without CT",
        detail:
          "Shipping daily with no quality signal is just faster incidents.",
      },
      {
        title: "Only automation, no judgment",
        detail:
          "New features need exploratory continuous testing too.",
      },
      {
        title: "Gates that everyone skips",
        detail:
          "We design runtime and flake budgets people respect.",
      },
    ],
    faqs: [
      {
        question: "Is this only automation?",
        answer:
          "No — continuous testing includes CI checks plus ongoing human QA in the retainer.",
      },
      {
        question: "Related services?",
        answer:
          "/smoke-testing-services, /automation-testing-services, /regression-testing-services.",
      },
      {
        question: "How do we start?",
        answer: "Free audit at /contact with your CI tool and deploy cadence.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Continuous testing services",
  },
  {
    slug: "ada-compliance-website-testing",
    path: "/ada-compliance-website-testing",
    navLabel: "ADA compliance website testing",
    navDescription: "Manual ADA / WCAG 2.2 AA testing for your website.",
    eyebrow: "ADA website compliance",
    h1: "ADA compliance website testing and audits",
    title: "ADA Compliance Website Testing & Audit | WCAG 2.2 AA | TestSync Lab",
    description:
      "ADA compliance website testing by real testers with screen readers and keyboards. Find what blocks disabled users, get a WCAG 2.2 AA audit with fixes. Free check to start.",
    keywords: [
      "ada compliance website testing",
      "ada compliance website audit",
      "check ada compliance website",
      "ada website compliance checker",
      "ada compliance website checklist",
      "ada website accessibility audit",
    ],
    intro:
      "Most ADA website lawsuits in the US point to the same few problems: images without alt text, buttons and links a screen reader can\u2019t name, forms without labels and checkouts you can\u2019t finish with a keyboard. We test your site for those problems by hand, against WCAG 2.2 AA (the standard courts and the Department of Justice refer to), and give you a prioritised list of fixes. Start with our free checker for an instant score, then let a person check what a tool can\u2019t.",
    highlights: [
      {
        title: "Tested like a real user",
        detail:
          "NVDA and VoiceOver screen readers, keyboard only, 200% zoom and mobile, on the pages where customers buy, book or sign up.",
      },
      {
        title: "Clear WCAG 2.2 AA report",
        detail:
          "Every issue with the page, who it affects, the WCAG success criterion, severity and a fix your developer can apply.",
      },
      {
        title: "Fixes and a retest",
        detail:
          "We can fix the code ourselves on Shopify, WordPress, React and most stacks, then retest so you have a record of the work.",
      },
    ],
    pains: [
      {
        title: "Demand letters and lawsuits",
        detail:
          "Thousands of US businesses receive ADA website claims each year, most of them small and mid-size online stores.",
      },
      {
        title: "Widgets that don\u2019t fix the code",
        detail:
          "Overlay plugins can\u2019t add missing labels or keyboard support. Sites using them are still sued.",
      },
      {
        title: "Lost customers",
        detail:
          "About 1 in 4 US adults has a disability. If they can\u2019t check out, they buy somewhere else.",
      },
    ],
    faqs: [
      {
        question: "How do I check if my website is ADA compliant?",
        answer:
          "Run our free accessibility checker at /tools/accessibility-checker for an instant score on one page. An automated tool finds roughly a third of issues, so follow it with a manual check using a screen reader and keyboard on your main journeys.",
      },
      {
        question: "What does an ADA website audit cost?",
        answer:
          "Our one-off audit of up to 10 pages or flows, with a full report and one retest, starts at $699. Larger sites are quoted on the number of templates.",
      },
      {
        question: "Which standard is used for ADA website compliance?",
        answer:
          "The ADA doesn\u2019t list technical rules for websites, but courts and the Department of Justice use WCAG (now 2.2) Level AA as the benchmark. We test against WCAG 2.2 AA.",
      },
      {
        question: "Can you guarantee we won\u2019t be sued?",
        answer:
          "No one can honestly promise that. Fixing the issues we find and keeping a record of testing puts you in a much stronger position. For legal questions, speak to a lawyer.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "ADA compliance website testing",
  },
  {
    slug: "bug-bash-testing",
    path: "/bug-bash-testing",
    navLabel: "Bug bash testing",
    navDescription: "A day of testers trying to break your app. $499, bugs in 48h.",
    eyebrow: "Bug bash",
    h1: "Bug bash testing: a day of testers trying to break your app",
    title: "Bug Bash Testing Service | $499 Fixed Price, Bugs in 48h | TestSync Lab",
    description:
      "Book a bug bash: a small team of testers spends a day on your app or site on real phones and browsers. Every bug with steps and video in 48 hours. $499, no contract.",
    keywords: [
      "bug bash",
      "bug bash testing",
      "bug bash service",
      "crowdtesting alternative",
      "pre-launch bug hunt",
      "one-off app testing",
    ],
    intro:
      "A bug bash is the fastest way to find out what\u2019s broken before your users do. A small team of our testers, usually 3 to 5, spends one working day on your app or website across real iPhones, Android phones and desktop browsers. They follow your main flows, then go off-script to break things. Within 48 hours you get every bug with numbered steps, the device it happened on and a screen recording. One fixed price, $499, no monthly plan.",
    highlights: [
      {
        title: "Many devices in one day",
        detail:
          "Different phones, OS versions and browsers at the same time, so you see the bugs that only show up on someone else\u2019s device.",
      },
      {
        title: "Bugs you can fix straight away",
        detail:
          "Each issue has a clear title, steps, expected vs actual, device details and video. Duplicates are merged before you see them.",
      },
      {
        title: "Same testers, if you want more",
        detail:
          "Unlike a crowd platform, the people who tested your app stay the same. If you keep us monthly, they already know your product.",
      },
    ],
    pains: [
      {
        title: "Launching next week",
        detail:
          "Your team has tested its own work for months and can\u2019t see the gaps any more. Fresh eyes find them in a day.",
      },
      {
        title: "No QA team yet",
        detail:
          "You need a proper test before a release or a demo, not a full-time hire or a long contract.",
      },
      {
        title: "Crowd testing felt noisy",
        detail:
          "Pay-per-bug platforms can bury you in small duplicates. We send a cleaned-up list, worst bugs first.",
      },
    ],
    faqs: [
      {
        question: "What does a bug bash cost?",
        answer:
          "$499 for one working day of testing by a small team (usually 3 to 5 testers) on one app or website, with the bug list in 48 hours. Larger products or several apps are quoted before we start.",
      },
      {
        question: "What do you need from us?",
        answer:
          "A build or link we can test (TestFlight, an APK, a staging site or production), test accounts if login is needed, and the 3 to 5 flows that matter most.",
      },
      {
        question: "How is this different from crowdtesting platforms?",
        answer:
          "Crowd platforms send your app to many unknown testers, often paid per bug. We use a small, managed team, merge duplicates and rank the bugs, and the same people can keep testing your product afterwards.",
      },
      {
        question: "Can we keep testing after the bug bash?",
        answer:
          "Yes. Many teams move to a monthly QA plan from $449. The bug bash is a good way to see how we work first.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Bug bash testing",
  },
  {
    slug: "real-user-testing",
    path: "/real-user-testing",
    navLabel: "Real user testing",
    navDescription: "5 people try your product on video. $299, results in 3 days.",
    eyebrow: "Real user test",
    h1: "Watch 5 real people try your app or website",
    title: "Real User Testing | 5 Recorded Sessions for $299 | TestSync Lab",
    description:
      "See where people get stuck. 5 people who have never seen your product try it while recording their screen and voice. Videos and a short summary in 3 business days. $299.",
    keywords: [
      "real user testing",
      "user testing service",
      "usability test videos",
      "remote user testing",
      "test my website with real users",
      "app usability testing",
    ],
    intro:
      "You know your product too well to see what confuses a newcomer. For a Real User Test, 5 people who have never seen your app or website try to complete tasks you choose, such as signing up, finding a product or booking a call, while recording their screen and talking through what they think. You get the 5 videos plus a one-page summary of where people got stuck and what to fix first, in 3 business days. $299, one-off.",
    highlights: [
      {
        title: "Real reactions on video",
        detail:
          "Screen and voice for every session, so you hear the moment someone hesitates or gives up.",
      },
      {
        title: "Tasks you choose",
        detail:
          "Up to 5 tasks per person. We help you word them so they don\u2019t give away the answer.",
      },
      {
        title: "A summary you can act on",
        detail:
          "The main problems ranked by how many people hit them, with the timestamps in the videos.",
      },
    ],
    pains: [
      {
        title: "Sign-ups but no activation",
        detail:
          "People create an account, then leave. Watching 5 people usually shows why within minutes.",
      },
      {
        title: "Before a redesign",
        detail:
          "Find out what actually confuses people before you spend weeks changing the wrong screens.",
      },
      {
        title: "Arguments in the team",
        detail:
          "Five videos settle most \u201cusers will understand this\u201d debates faster than another meeting.",
      },
    ],
    faqs: [
      {
        question: "Who are the 5 people?",
        answer:
          "Adults from our tester network who have not seen your product before. They are good for spotting confusing design and copy. If you need a very specific audience, such as US nurses or CFOs, tell us first and we\u2019ll say honestly whether we can find them.",
      },
      {
        question: "What does a Real User Test cost?",
        answer:
          "$299 for 5 recorded sessions of up to 20 minutes each, plus a one-page summary, delivered in 3 business days.",
      },
      {
        question: "Can you test a prototype instead of a live product?",
        answer:
          "Yes. A clickable Figma prototype, a staging site, a TestFlight build or a live product all work.",
      },
      {
        question: "Is this the same as QA testing?",
        answer:
          "No. QA testing looks for bugs. A Real User Test shows whether people understand and can use the product. Many teams do both: a bug bash for bugs, a user test for clarity.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Real user testing",
  },
  {
    slug: "google-play-closed-testing",
    path: "/google-play-closed-testing",
    navLabel: "Google Play launch QA",
    navDescription: "Real QA during your 14-day closed test. $149.",
    eyebrow: "Google Play launch QA",
    h1: "Pass Google Play\u2019s 14-day closed test with real QA behind it",
    title: "Google Play Closed Testing QA | 14-Day Launch Help, $149 | TestSync Lab",
    description:
      "New Google Play account? We test your app during the 14-day closed test, send a bug report each week so you can ship updates, and help with the production access form. $149.",
    keywords: [
      "google play closed testing",
      "google play 12 testers 14 days",
      "google play production access rejected",
      "closed testing help",
      "android app testing before launch",
      "testers were not engaged with your app",
    ],
    intro:
      "New personal Google Play accounts must run a closed test with at least 12 testers for 14 days before they can publish. Having testers is only half of it: Google also looks for real use, feedback and updates. During your 14 days, our testers use your app on real Android phones in 3 rounds, send you a bug report after each round so you can ship fixes, check your store listing paperwork, and help you write clear answers for the production access form. $149, fixed.",
    highlights: [
      {
        title: "3 rounds of real testing",
        detail:
          "Days 1, 6 and 11 of your test: sign-up, main features, payments and crashes on real Android phones.",
      },
      {
        title: "A bug report each round",
        detail:
          "Steps, device, Android version and a screen recording for every bug, so you can ship an update each week.",
      },
      {
        title: "Production access help",
        detail:
          "A checklist for privacy policy, Data Safety, content rating and target audience, plus a review of your form answers.",
      },
    ],
    pains: [
      {
        title: "\u201cTesters were not engaged\u201d",
        detail:
          "Testers installed the app once and never opened it again. Our testers actually use it, every round.",
      },
      {
        title: "No feedback, no updates",
        detail:
          "Google likes to see feedback acted on. Our weekly bug reports give you real fixes to ship during the test.",
      },
      {
        title: "Missing store paperwork",
        detail:
          "A missing privacy policy or an unfinished Data Safety form can block you even after 14 good days.",
      },
    ],
    faqs: [
      {
        question: "Do you provide all 12 testers?",
        answer:
          "No. Our QA team counts toward your list, and you bring the rest: friends, colleagues, your community or a tester-exchange group. We\u2019ll tell you good free ways to find them. We never use fake accounts or installs, because Google can tell and it puts your account at risk.",
      },
      {
        question: "What does it cost?",
        answer:
          "$149 fixed for the full 14 days: 3 rounds of testing, 3 bug reports, the store paperwork checklist and a review of your production access answers.",
      },
      {
        question: "Do you guarantee production access?",
        answer:
          "No one can honestly guarantee Google\u2019s decision. We make sure the testing is real, the feedback is acted on and your answers are clear, which is what Google says it checks.",
      },
      {
        question: "What happens after launch?",
        answer:
          "Nothing, unless you want more. Many developers follow up with a Bug Bash before a big update or a monthly QA plan.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Google Play closed testing QA",
  },
  {
    slug: "shopify-accessibility-check",
    path: "/shopify-accessibility-check",
    navLabel: "Shopify accessibility check",
    navDescription: "Free WCAG 2.2 AA check for your Shopify store.",
    eyebrow: "Shopify accessibility",
    h1: "Free accessibility check for your Shopify store",
    title: "Shopify Accessibility Check (WCAG 2.2 AA / ADA) | Free | TestSync Lab",
    description:
      "Free accessibility check for Shopify stores. A real tester uses a screen reader and keyboard on your home, product, cart and checkout pages, then sends a plain-English fix list.",
    keywords: [
      "shopify accessibility",
      "shopify accessibility check",
      "shopify ada compliance",
      "shopify wcag",
      "shopify store accessibility audit",
      "is my shopify store ada compliant",
    ],
    intro:
      "Most Shopify themes look fine but still trip up shoppers who use a screen reader or a keyboard: product images with no alt text, cart and search icons with no name, variant pickers you can\u2019t reach, and pop-ups you can\u2019t close. Send us your store and a real tester will go through your home page, a product page, the cart and checkout against WCAG 2.2 AA. You get a short list of what to fix, in plain English, with the theme file or setting to change. It\u2019s free, and there\u2019s nothing to install.",
    highlights: [
      {
        title: "Checked by a person",
        detail:
          "NVDA and VoiceOver screen readers, keyboard only and mobile, on the pages where people actually buy. Not just an automated score.",
      },
      {
        title: "Fix list you can use",
        detail:
          "Each issue with where it is, who it affects and how to fix it in your theme, so you or your developer can sort it quickly.",
      },
      {
        title: "Help if you want it",
        detail:
          "If you\u2019d rather not touch the theme, we can fix the issues on a duplicate theme first and retest. That part is quoted separately, only if you ask.",
      },
    ],
    pains: [
      {
        title: "ADA demand letters",
        detail:
          "Small and mid-size online stores in the US regularly receive ADA website claims, often about the same few theme problems.",
      },
      {
        title: "Apps and widgets don\u2019t fix the theme",
        detail:
          "Accessibility overlay apps sit on top of the page. They can\u2019t add missing labels or keyboard support to your theme code.",
      },
      {
        title: "Shoppers who give up",
        detail:
          "If someone can\u2019t pick a size or reach the checkout button, they buy somewhere else and you never hear why.",
      },
    ],
    faqs: [
      {
        question: "Is the Shopify accessibility check really free?",
        answer:
          "Yes. We check your home page, one product page, the cart and checkout and send you the fix list. There\u2019s no obligation. If you want a full audit or help fixing things later, we\u2019ll quote that separately.",
      },
      {
        question: "Do I need to give you access to my Shopify admin?",
        answer:
          "No. We test your live storefront like a shopper would. We only need admin or collaborator access if you later ask us to fix the theme.",
      },
      {
        question: "Is my Shopify store ADA compliant out of the box?",
        answer:
          "Shopify\u2019s checkout is built with accessibility in mind, but themes, apps and your own content (images, colours, pop-ups, product options) often add problems. That\u2019s where most issues we find come from.",
      },
      {
        question: "Will an accessibility app make my store compliant?",
        answer:
          "Not on its own. Overlay apps can\u2019t change how your theme is built, and stores using them still get ADA claims. Fixing the theme itself is what actually helps shoppers.",
      },
      {
        question: "Can you guarantee we won\u2019t get an ADA claim?",
        answer:
          "No one can honestly promise that. Fixing the issues we find and keeping a record of testing puts you in a much stronger position. For legal questions, speak to a lawyer.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Shopify accessibility check",
  },
  {
    slug: "website-accessibility-audit",
    path: "/website-accessibility-audit",
    navLabel: "Website accessibility audit",
    navDescription: "WCAG 2.2 AA audit with report, fixes and retest.",
    eyebrow: "WCAG audit",
    h1: "Website accessibility audit (WCAG 2.2 AA)",
    title: "Website Accessibility Audit & WCAG Audit Services | From $699 | TestSync Lab",
    description:
      "Manual website accessibility audit against WCAG 2.2 AA. Screen reader and keyboard testing, a prioritised report with fixes, and a retest. One-off audits from $699.",
    keywords: [
      "website accessibility audit",
      "wcag audit",
      "wcag audit services",
      "website accessibility audit cost",
      "accessibility audit services",
      "wcag 2.2 audit",
    ],
    intro:
      "A website accessibility audit tells you exactly which parts of your site block people with disabilities and how to fix them. We audit your key templates and journeys by hand with NVDA, VoiceOver and keyboard only, check them against every WCAG 2.2 Level AA success criterion that applies, and hand your team a report they can work through. When the fixes are in, we retest.",
    highlights: [
      {
        title: "What we audit",
        detail:
          "Home, navigation, search, listing and product pages, basket, checkout, sign-in, account, forms and key content pages, on desktop and mobile.",
      },
      {
        title: "What you get",
        detail:
          "An executive summary, a full issue list with WCAG references, severity, screenshots and fixes, and a short call to walk your developers through it.",
      },
      {
        title: "Transparent price",
        detail:
          "One-off audits of up to 10 pages or flows start at $699, including one retest. Ongoing checks on every release fit our plans from $449/mo.",
      },
    ],
    pains: [
      {
        title: "Scanner reports nobody can act on",
        detail:
          "Hundreds of automated warnings with no priorities. We tell you what matters first and why.",
      },
      {
        title: "Audits that sit in a drawer",
        detail:
          "We write fixes developers can copy, and we can make the fixes too.",
      },
      {
        title: "No proof of effort",
        detail:
          "A dated audit and retest record shows customers, partners and regulators you take accessibility seriously.",
      },
    ],
    faqs: [
      {
        question: "How much does a website accessibility audit cost?",
        answer:
          "From $699 for up to 10 pages or flows with one retest. Most online stores fit in that. Bigger sites are priced on the number of unique templates, not every URL.",
      },
      {
        question: "How long does a WCAG audit take?",
        answer:
          "Usually 3 to 5 business days for a 10-page audit, plus the retest after your fixes.",
      },
      {
        question: "Is an automated scan enough?",
        answer:
          "No. Automated tools catch roughly a third of WCAG failures. Try our free checker at /tools/accessibility-checker, then let us test what tools can\u2019t, like keyboard traps and screen reader announcements.",
      },
      {
        question: "Do you provide a VPAT or accessibility statement?",
        answer:
          "We can draft an accessibility statement from the audit results, and help complete a VPAT/ACR for B2B buyers who ask for one.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Website accessibility audit",
  },
  {
    slug: "web-application-security-testing",
    path: "/web-application-security-testing",
    navLabel: "Web application security testing",
    navDescription: "OWASP Top 10 testing for web apps and APIs.",
    eyebrow: "Web app security",
    h1: "Web application security testing",
    title: "Web Application Security Testing Services | OWASP Top 10 | TestSync Lab",
    description:
      "Web application security testing against the OWASP Top 10: login, access control, injection, data exposure and APIs. Manual testing with Burp Suite and OWASP ZAP, clear fixes and a retest.",
    keywords: [
      "web application security testing",
      "web application security testing services",
      "web application penetration testing services",
      "owasp web application security testing",
      "website security testing",
      "affordable penetration testing for startups",
    ],
    intro:
      "Web application security testing finds the holes attackers use before they do. We test your web app and its APIs by hand against the OWASP Top 10 and OWASP API Top 10: broken login and sessions, one user reaching another user\u2019s data, injection, misconfiguration, exposed secrets and vulnerable components. You get a report with steps to reproduce, impact, severity and fixes, and a retest once you\u2019ve patched.",
    highlights: [
      {
        title: "Manual, not just a scanner",
        detail:
          "Burp Suite and OWASP ZAP plus hands-on testing of your roles and business logic, which scanners miss.",
      },
      {
        title: "Built for startups and SMBs",
        detail:
          "Fixed quotes sized to your app, tested on staging, scheduled around your releases.",
      },
      {
        title: "Fits your QA cycle",
        detail:
          "Combine security checks with functional and accessibility testing so every release is covered.",
      },
    ],
    pains: [
      {
        title: "Enterprise pen tests are out of budget",
        detail:
          "Many startups need real security testing without a five-figure engagement. We scope to what you actually have.",
      },
      {
        title: "Customers ask for proof",
        detail:
          "Security questionnaires ask when you were last tested. A dated report and retest answers that.",
      },
      {
        title: "Access-control bugs",
        detail:
          "Changing an ID in a URL or API call to see someone else\u2019s data is still one of the most common serious flaws.",
      },
    ],
    faqs: [
      {
        question: "What\u2019s the difference between security testing and a penetration test?",
        answer:
          "Our web application security testing is a hands-on assessment against OWASP. A formal, certified penetration test for compliance (SOC 2, ISO 27001, PCI DSS) has extra requirements; tell us if you need one and we\u2019ll scope it separately.",
      },
      {
        question: "How much does it cost?",
        answer:
          "It depends on the number of roles, pages and API endpoints. Send the scope at /contact for a fixed quote. Ongoing security checks can be added to our QA plans from $449/mo.",
      },
      {
        question: "Will testing break our site?",
        answer:
          "We test a staging copy wherever possible, with written permission, an agreed scope and test window, and a named contact on your side.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Web application security testing",
  },
  {
    slug: "security-testing-services",
    path: "/security-testing-services",
    navLabel: "Security testing services",
    navDescription: "OWASP Top 10 checks for web apps, APIs and stores.",
    eyebrow: "Security testing",
    h1: "Security testing for web apps, APIs and online stores",
    title: "Security Testing Services | OWASP Web & API Testing | TestSync Lab",
    description:
      "Web and API security testing against the OWASP Top 10: login, access control, data exposure and common vulnerabilities. Clear findings and fixes. Formal pen tests scoped on request.",
    keywords: [
      "security testing services",
      "web application security testing",
      "API security testing",
      "OWASP top 10 testing",
      "vulnerability assessment",
      "penetration testing services",
    ],
    intro:
      "Before attackers or a customer\u2019s security review find a weakness, we look for it. We test your web app, store or API against the OWASP Top 10 and the most common real-world issues: broken login and sessions, users seeing other users\u2019 data, injection, exposed secrets and outdated components. You get a clear list of what we found, how serious each issue is and how to fix it, and we retest after your fixes.",
    highlights: [
      {
        title: "OWASP-based checks",
        detail:
          "Authentication, sessions, access control, input handling, security headers and data exposure, tested by hand with standard tools such as Burp Suite and OWASP ZAP.",
      },
      {
        title: "APIs included",
        detail:
          "REST and GraphQL endpoints tested for broken object-level authorisation, missing rate limits and leaking data, following the OWASP API Top 10.",
      },
      {
        title: "Findings developers can act on",
        detail:
          "Each issue comes with steps to reproduce, impact, severity and a suggested fix. We retest once your fixes are in.",
      },
    ],
    pains: [
      {
        title: "One user can see another\u2019s data",
        detail:
          "Changing an ID in a URL or API call is still one of the most common serious flaws. We check every role and object we can reach.",
      },
      {
        title: "Security questionnaires from customers",
        detail:
          "Bigger customers ask what testing you do. A recent, documented security test gives you a straight answer.",
      },
      {
        title: "Fast releases, no security check",
        detail:
          "Add security checks to your normal QA cycle so new features don\u2019t quietly open new holes.",
      },
    ],
    faqs: [
      {
        question: "Is this a full penetration test?",
        answer:
          "Our standard offer is hands-on security testing of your web app or API against OWASP. If you need a formal, certified penetration test for compliance (for example SOC 2, ISO 27001 or PCI DSS), tell us and we\u2019ll scope it separately.",
      },
      {
        question: "Do you test production?",
        answer:
          "We prefer a staging copy of your app. We only test systems you own, with written permission and an agreed scope, test window and contact person.",
      },
      {
        question: "What does it cost?",
        answer:
          "It depends on the size of the app and the number of roles and endpoints. Send us the scope at /contact and we\u2019ll reply with a fixed quote.",
      },
      {
        question: "Can you also do functional and accessibility testing?",
        answer:
          "Yes. Many clients combine security, functional QA and accessibility testing in one plan, starting from $449/mo.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Security testing services",
  },
  {
    slug: "accessibility-testing-services",
    path: "/accessibility-testing-services",
    navLabel: "Accessibility testing services",
    navDescription: "WCAG 2.2 AA audits with real screen readers and keyboards.",
    eyebrow: "Accessibility testing",
    h1: "Accessibility testing for online stores and web apps",
    title: "Accessibility Testing Services | WCAG 2.2 AA Audits | TestSync Lab",
    description:
      "Accessibility testing by real testers using screen readers and keyboards. WCAG 2.2 AA audits for e-commerce and SaaS, with clear fixes for developers. Free short report to start.",
    keywords: [
      "accessibility testing services",
      "WCAG 2.2 audit",
      "website accessibility audit",
      "ecommerce accessibility testing",
      "ADA website accessibility testing",
      "screen reader testing",
      "a11y testing services",
    ],
    intro:
      "Can someone who uses a screen reader or only a keyboard find a product, add it to the bag and check out on your site? We test that by hand with NVDA and VoiceOver against WCAG 2.2 AA, then give your developers a prioritised list of what to fix and how. It helps you meet the ADA (US), the Equality Act (UK), the DDA (Australia) and the AODA (Canada), and it usually makes the site easier for everyone.",
    highlights: [
      {
        title: "Real assistive technology",
        detail:
          "Manual testing with NVDA, VoiceOver (macOS and iOS) and keyboard-only, not just an automated scanner.",
      },
      {
        title: "The pages that make money",
        detail:
          "Home, navigation and search, product, bag, checkout, sign-in and account: the journeys where barriers cost sales.",
      },
      {
        title: "Fixes your developers can use",
        detail:
          "Every issue has where it is, who it affects, the WCAG reference, a severity and a suggested fix. We can retest or make the fixes too.",
      },
    ],
    pains: [
      {
        title: "\u201cAdd to bag\u201d you can\u2019t reach",
        detail:
          "Custom buttons that a keyboard can\u2019t focus or a screen reader can\u2019t announce stop purchases. We find these first.",
      },
      {
        title: "Overlays don\u2019t fix the code",
        detail:
          "Accessibility widgets can\u2019t add missing labels or keyboard support to your components. An independent manual check shows what\u2019s really there.",
      },
      {
        title: "Forms and checkout",
        detail:
          "Labels not linked to fields, errors that aren\u2019t announced and blocked autofill make checkout hard for many shoppers.",
      },
    ],
    faqs: [
      {
        question: "How do we start?",
        answer:
          "Run our free accessibility checker at /tools/accessibility-checker for an instant score, then ask for a free manual review of your homepage and one key journey at /contact. No commitment.",
      },
      {
        question: "What does a full audit cost?",
        answer:
          "A one-off audit of up to 10 pages or flows, with a full report and one retest after your fixes, starts at $699. Ongoing accessibility checks on each release fit our QA plans from $449/mo.",
      },
      {
        question: "Which standard do you test against?",
        answer:
          "WCAG 2.2 Level AA, the standard behind most accessibility laws and settlements. We note which success criterion each issue fails.",
      },
      {
        question: "Can you fix the issues as well?",
        answer:
          "Yes. Our developers can implement the fixes on most stacks, including Shopify themes, React and Next.js, and we retest afterwards.",
      },
      {
        question: "Do you certify that a site is \u201cfully compliant\u201d?",
        answer:
          "No honest tester can promise that. We give you an accurate picture of where you stand and a clear plan to close the gaps.",
      },
    ],
    areaServedName: [...NA],
    serviceName: "Accessibility testing services",
  },
];
