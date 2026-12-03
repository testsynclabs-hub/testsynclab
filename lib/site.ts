/** Canonical host must match the live www URL (apex 308s to www). */
export const SITE_URL = "https://www.testsynclab.com" as const;
export const SITE_NAME = "TestSync Lab" as const;
export const SITE_EMAIL = "info@testsynclab.com" as const;
/** Stable JSON-LD node ids so every page's schema links to one Organization / WebSite. */
export const ORG_ID = "https://www.testsynclab.com/#organization" as const;
export const WEBSITE_ID = "https://www.testsynclab.com/#website" as const;
export const SITE_LOGO = "https://www.testsynclab.com/brand/logo-icon-1024.png" as const;
export const SITE_LINKEDIN =
  "https://www.linkedin.com/company/testsync-lab/" as const;

export const SITE_TITLE =
  "TestSync Lab | QA, AI Chatbots & Remote Teams from $449" as const;

export const SITE_DESCRIPTION =
  "TestSync Lab tests, builds, and runs software for teams in the USA, UK, Europe, Canada, Australia, UAE, and Saudi Arabia: QA testing from $449/mo, AI chatbots and agents, websites and apps, and AI + human support and sales teams. Senior QA engineers, fixed prices, risk-free first week." as const;

export const SITE_TAGLINE =
  "One senior remote team to test, build, and run your product — with AI." as const;

export const SITE_ALTERNATE_NAMES = [
  "TestSync Lab QA",
  "TestSync Lab QA Agency",
  "Test Sync Lab",
] as const;

export const SITE_KEYWORDS = [
  "TestSync Lab",
  "TestSync Lab QA agency",
  "TestSync Lab QA",
  "hire QA testers",
  "hire QA testers USA",
  "best QA company",
  "best QA company USA",
  "QA agency",
  "QA agency Lahore",
  "software testing company",
  "testing company",
  "QA company Lahore",
  "software testing company Pakistan",
  "hire QA agency",
  "remote QA agency",
  "software QA agency",
  "monthly QA retainer",
  "software testing services",
  "Playwright testing company",
  "API testing services",
  "outsourced QA for startups",
  "QA automation agency",
  "QA services USA",
  "QA services Canada",
  "QA services UK",
  "QA services Australia",
  "QA services Europe",
  "QA services Germany",
  "QA services New York",
  "QA services NYC",
  "QA services San Francisco",
  "QA services Bay Area",
  "QA services Toronto",
  "QA services London",
  "hire QA testers London",
  "hire QA testers New York",
  "hire QA testers Toronto",
  "hire QA testers Sydney",
  "hire QA testers Berlin",
  "outsourced QA United States",
  "outsourced QA Europe",
  "remote QA services",
  "QA outsourcing",
  "Playwright testing company",
  "software testing services",
  "software quality assurance",
  "SQA services",
  "quality assurance services",
  "quality control testing",
  "QA QC services",
  "software QA services",
  "regression testing services",
  "automation testing services",
  "mobile app testing",
  "AI QA testing",
  "AI SQA",
  "chatbot testing services",
  "LLM testing",
  "SaaS testing services",
  "ecommerce testing services",
  "functional testing services",
  "end to end testing",
  "smoke testing services",
  "UAT testing services",
  "API testing services",
  "load testing services",
  "performance testing services",
  "Cypress testing services",
  "Selenium testing services",
  "continuous testing services",
  "accessibility testing services",
  "hire remote QA team",
  "Free QA Audit",
  "QA Testing Blog",
  "Regression Testing",
  "Remote QA Partner",
  "AI testing services",
  "chatbot testing",
  "LLM QA",
  "RAG testing",
  "AI testing sprint",
  "prompt regression testing",
  "verification vs validation in software testing",
  "severity vs priority in software testing",
  "smoke testing vs sanity testing",
  "regression testing meaning",
  "software testing interview questions 2 years experience",
  "SDLC vs STLC",
  "load testing vs stress testing",
  "best QA company USA",
  "best QA services for startups",
  "affordable outsourced QA",
  "cheap QA outsourcing",
  "hire QA testers USA",
  "top QA agency",
  "why software testing is important",
  "what is SQA",
  "benefits of software quality assurance",
  "Playwright vs Selenium",
  "manual testing services",
  "web application testing",
  "website testing services",
  "exploratory testing services",
  "integration testing services",
  "cross browser testing",
  "QA as a service",
  "QAaaS",
  "dedicated QA team",
  "offshore QA testing",
  "agile testing services",
  "fintech testing services",
  "test automation company",
  "independent software testing",
  "compatibility testing services",
  "usability testing services",
  "chatbot testing services",
  "iOS app testing",
  "Android app testing",
  "QA services Austin",
  "QA services Seattle",
  "QA services Chicago",
  "QA services Los Angeles",
  "QA services Boston",
  "QA services Dallas",
  "QA services Denver",
  "QA services Miami",
  "QA services Vancouver",
  "QA services Sydney",
  "QA services Melbourne",
  "QA services Manchester",
  "QA services Berlin",
  "QA services Amsterdam",
  "how to choose a QA agency",
] as const;

/** Flat links for footer / sitemap-style lists */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/ai", label: "AI testing" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export type NavChild = {
  href: string;
  label: string;
  description?: string;
};

export type PrimaryNavItem =
  | { type: "link"; href: string; label: string }
  | { type: "menu"; id: string; label: string; href?: string; children: NavChild[] };

/** Testlio-style primary navigation with dropdowns */
export const primaryNav: PrimaryNavItem[] = [
  { type: "link", href: "/", label: "Home" },
  {
    type: "menu",
    id: "services",
    label: "Services",
    href: "/services",
    children: [
      {
        href: "/services",
        label: "Test — QA & testing",
        description: "Manual, API, automation, and AI testing from $449/mo.",
      },
      {
        href: "/ai-development",
        label: "Build — AI chatbots & development",
        description: "AI chatbots, agents, websites, and apps at fixed prices.",
      },
      {
        href: "/ai-support-sales",
        label: "Run — AI support & sales teams",
        description: "AI chat assistant plus human support and sales agents.",
      },
      {
        href: "/hire-remote-agents",
        label: "Hire remote agents by role",
        description: "Support, CSM, collections, SDR, MIS — from $449/mo.",
      },
      {
        href: "/ai-chatbot-development",
        label: "AI chatbot development",
        description: "Website and WhatsApp chatbots from $449 setup.",
      },
      {
        href: "/hire-ai-ml-engineers",
        label: "Hire AI/ML engineers",
        description: "Remote AI engineers from $449/mo.",
      },
      {
        href: "/customer-support-outsourcing",
        label: "Customer support outsourcing",
        description: "Live chat, email, and phone agents from $449/mo.",
      },
      {
        href: "/services/manual-testing",
        label: "Manual testing",
        description: "Exploratory and regression coverage before every release.",
      },
      {
        href: "/services/api-testing",
        label: "API testing",
        description: "Contract and integration checks that protect your backend.",
      },
      {
        href: "/services/playwright-automation",
        label: "Playwright automation",
        description: "Playwright suites wired into CI for critical paths.",
      },
      {
        href: "/services/performance-testing",
        label: "Performance testing",
        description: "Load signals and release gates for traffic spikes.",
      },
      {
        href: "/ai",
        label: "AI testing",
        description: "Chatbots, RAG, LLM evals, and AI product QA.",
      },
      {
        href: "/ai-qa-testing",
        label: "AI QA / AI SQA",
        description: "AI quality assurance for LLM and chatbot releases.",
      },
      {
        href: "/software-quality-assurance",
        label: "Software quality assurance",
        description: "SQA retainers — risk, gates, and senior testing.",
      },
      {
        href: "/quality-assurance-services",
        label: "Quality assurance services",
        description: "Remote QA services for SaaS teams.",
      },
      {
        href: "/sqa-services",
        label: "SQA services",
        description: "Hire remote SQA on a monthly retainer.",
      },
      {
        href: "/qa-qc-services",
        label: "QA QC services",
        description: "Quality assurance and quality control together.",
      },
      {
        href: "/regression-testing-services",
        label: "Regression testing",
        description: "Release regression packs for weekly shipping.",
      },
      {
        href: "/automation-testing-services",
        label: "Automation testing",
        description: "Playwright, Cypress, Selenium CI suites.",
      },
      {
        href: "/mobile-app-testing",
        label: "Mobile app testing",
        description: "iOS and Android QA on remote retainers.",
      },
    ],
  },
  { type: "link", href: "/pricing", label: "Pricing" },
  {
    type: "menu",
    id: "resources",
    label: "Resources",
    children: [
      {
        href: "/blog",
        label: "Blog",
        description: "Practical QA guides for product and engineering teams.",
      },
      {
        href: "/faq",
        label: "FAQ",
        description: "Retainers, timelines, and how engagements work.",
      },
      {
        href: "/ai",
        label: "AI testing guide",
        description: "Chatbots, RAG, LLM evals — and how we price the lane.",
      },
      {
        href: "/blog/ai-testing-sprint-vs-retainer-addon",
        label: "AI sprint vs add-on",
        description: "When to buy a sprint vs fold AI into Growth or Scale.",
      },
    ],
  },
  {
    type: "menu",
    id: "company",
    label: "Company",
    children: [
      {
        href: "/about",
        label: "About us",
        description: "Hands-on QA with AI testing and optional AI build.",
      },
      {
        href: "/portfolio",
        label: "Portfolio",
        description: "Anonymized QA snapshots — one lab, one report.",
      },
      {
        href: "/best-qa-company",
        label: "Best QA company",
        description: "How to choose a QA partner — and when we fit.",
      },
      {
        href: "/hire-qa-testers",
        label: "Hire QA testers",
        description: "Retainer vs full-time hire for SaaS teams.",
      },
      {
        href: "/qa-retainer-vs-hiring",
        label: "Retainer vs hiring",
        description: "Cost and fit: monthly QA vs a full-time seat.",
      },
      {
        href: "/qa-agency",
        label: "QA agency",
        description: "Remote monthly retainers for product teams.",
      },
      {
        href: "/qa-agency-lahore",
        label: "QA agency Lahore",
        description: "Lahore-based testing company for local and global teams.",
      },
      {
        href: "/software-testing-company",
        label: "Testing company",
        description: "Manual, API, and Playwright software testing.",
      },
      {
        href: "/qa-services-usa",
        label: "QA for US teams",
        description: "Remote retainers for United States product teams.",
      },
      {
        href: "/qa-services-new-york",
        label: "QA for New York",
        description: "NYC / EST overnight verification retainers.",
      },
      {
        href: "/qa-services-san-francisco",
        label: "QA for San Francisco",
        description: "Bay Area / PST follow-the-sun QA.",
      },
      {
        href: "/qa-services-canada",
        label: "QA for Canadian teams",
        description: "USD packages and ET/PT-friendly handoffs.",
      },
      {
        href: "/qa-services-toronto",
        label: "QA for Toronto",
        description: "Toronto SaaS — ET handoffs, USD retainers.",
      },
      {
        href: "/qa-services-uk",
        label: "QA for UK teams",
        description: "USD retainers with UK-hour overlap.",
      },
      {
        href: "/qa-services-london",
        label: "QA for London",
        description: "London SaaS — UK-hour overlap, USD retainers.",
      },
      {
        href: "/qa-services-australia",
        label: "QA for Australian teams",
        description: "USD packages and AEST-friendly handoffs.",
      },
      {
        href: "/qa-services-europe",
        label: "QA for European teams",
        description: "USD retainers with EU-hour overlap.",
      },
      {
        href: "/qa-services-germany",
        label: "QA for German teams",
        description: "Remote QA for German SaaS — English delivery.",
      },
      {
        href: "/remote-qa-services",
        label: "Remote QA services",
        description: "Follow-the-sun QA without a local hire.",
      },
      {
        href: "/qa-outsourcing",
        label: "QA outsourcing",
        description: "Outsource software QA on a monthly retainer.",
      },
      {
        href: "/playwright-testing-company",
        label: "Playwright testing company",
        description: "Playwright automation wired into CI.",
      },
      {
        href: "/software-testing-services",
        label: "Software testing services",
        description: "Manual, API, automation, and performance QA.",
      },
      {
        href: "/outsourced-qa",
        label: "Outsourced QA",
        description: "Senior coverage without a hiring cycle.",
      },
      {
        href: "/qa-agency",
        label: "QA agency overview",
        description: "What TestSync Lab is — remote QA retainers for SaaS.",
      },
      {
        href: "/contact",
        label: "Contact",
        description: "Book a free QA audit or ask about AI testing.",
      },
      {
        href: "/become-a-tester",
        label: "Careers / Join us",
        description: "QA testers, support agents, and sales assistants.",
      },
    ],
  },
] as const;

export const services = [
  {
    slug: "manual-testing",
    title: "Manual Testing",
    summary:
      "Exploratory and structured cycles that catch usability gaps, edge cases, and business-logic defects before release.",
    details:
      "We design pragmatic test charters, execute regression and smoke suites, and deliver clear bug reports your engineers can act on immediately.",
  },
  {
    slug: "api-testing",
    title: "API Testing",
    summary:
      "Contract, schema, and integration validation across REST and GraphQL so backends stay reliable under change.",
    details:
      "From Postman collections to automated contract checks, we harden the integrations your UI depends on.",
  },
  {
    slug: "automation",
    title: "Test Automation",
    summary:
      "Stable Playwright and Selenium suites wired into CI/CD so every commit is verified without slowing delivery.",
    details:
      "We prioritize high-value paths, reduce flaky tests, and leave you with maintainable automation — not a brittle script pile.",
  },
  {
    slug: "performance",
    title: "Performance Testing",
    summary:
      "Load, stress, and soak testing that surfaces bottlenecks early and proves your product scales with confidence.",
    details:
      "JMeter-based spot checks and performance budgets keep p95 latency and error rates inside release gates.",
  },
] as const;

/** Shown on /about as "What we do" (name kept for existing imports). */
export const futureRoadmap = [
  {
    title: "Test — QA & software testing",
    description:
      "Manual, automation, API, and AI chatbot testing on simple monthly plans from $449.",
    href: "/pricing",
  },
  {
    title: "Build — AI chatbots & development",
    description:
      "AI chatbots, AI agents, automations, websites, and apps at fixed prices.",
    href: "/ai-development",
  },
  {
    title: "Run — AI support & sales teams",
    description:
      "AI chat assistant plus trained support and sales agents, from $99/mo.",
    href: "/ai-support-sales",
  },
] as const;

export const team = [
  {
    title: "QA & delivery lead",
    detail:
      "Hands-on manual, exploratory, and release quality — strategy stays next to execution.",
  },
  {
    title: "Automation & engineering lead",
    detail:
      "Automation, API, and performance cadence so coverage compounds month over month.",
  },
  {
    title: "In-house AI engineer",
    detail:
      "Supports AI testing on chatbots and LLM products — plus optional build sprints when you need a feature and the QA gate together.",
  },
] as const;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE_NAME,
  legalName: SITE_NAME,
  alternateName: ["TestSync", "Test Sync Lab", ...SITE_ALTERNATE_NAMES],
  slogan: SITE_TAGLINE,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#logo`,
    url: SITE_LOGO,
    contentUrl: SITE_LOGO,
    width: 1024,
    height: 1024,
    caption: SITE_NAME,
  },
  image: { "@id": `${SITE_URL}/#logo` },
  description: SITE_DESCRIPTION,
  email: SITE_EMAIL,
  brand: {
    "@type": "Brand",
    name: SITE_NAME,
    slogan: SITE_TAGLINE,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: SITE_EMAIL,
    availableLanguage: ["English"],
    url: `${SITE_URL}/contact`,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  areaServed: [
    { "@type": "City", name: "New York" },
    { "@type": "City", name: "San Francisco" },
    { "@type": "City", name: "Toronto" },
    { "@type": "City", name: "London" },
    { "@type": "City", name: "Lahore" },
    { "@type": "Country", name: "Pakistan" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "Australia" },
    { "@type": "Country", name: "Germany" },
    { "@type": "Place", name: "European Union" },
    "Europe",
    "Worldwide",
  ],
  serviceType: [
    "Software quality assurance",
    "Manual testing",
    "API testing",
    "Test automation",
    "Performance testing",
    "AI product QA",
    "AI chatbot development",
    "Software development",
    "Customer support outsourcing",
    "Sales development",
  ],
  knowsAbout: [...SITE_KEYWORDS],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "TestSync Lab services",
    itemListElement: [
      {
        "@type": "Offer",
        name: "QA Starter",
        price: "449",
        priceCurrency: "USD",
        description: "Part-time manual QA, ~15 hours per week",
      },
      {
        "@type": "Offer",
        name: "AI Chat Assistant",
        price: "99",
        priceCurrency: "USD",
        description: "24/7 AI chatbot for website or WhatsApp, plus one-time setup",
      },
      {
        "@type": "Offer",
        name: "Live Chat Team",
        price: "449",
        priceCurrency: "USD",
        description: "AI + human chat support in your business hours",
      },
      {
        "@type": "Offer",
        name: "AI Lead Generation",
        price: "449",
        priceCurrency: "USD",
        description: "Researched leads and personal outreach",
      },
      {
        "@type": "Offer",
        name: "Dedicated AI/ML Engineer",
        price: "2199",
        priceCurrency: "USD",
        description: "Remote AI/ML engineer, ~40 hours per week",
      },
      {
        "@type": "Offer",
        name: "Basic",
        price: "999",
        priceCurrency: "USD",
        description: "Manual testing retainer",
      },
      {
        "@type": "Offer",
        name: "Growth",
        price: "1899",
        priceCurrency: "USD",
        description: "Manual + API + automation retainer",
      },
      {
        "@type": "Offer",
        name: "Scale",
        price: "2799",
        priceCurrency: "USD",
        description: "Full-stack QA with dedicated lead cadence",
      },
      {
        "@type": "Offer",
        name: "AI Testing Sprint",
        description:
          "Scoped QA for chatbots, RAG, and LLM products — golden sets, jailbreak checks, and release gates",
      },
    ],
  },
  sameAs: [SITE_LINKEDIN],
  mainEntityOfPage: `${SITE_URL}/qa-agency`,
} as const;

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  alternateName: [...SITE_ALTERNATE_NAMES],
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
} as const;
