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
export const SITE_INSTAGRAM = "https://www.instagram.com/testsync_lab/" as const;
/**
 * 15-minute call booking page (Google Calendar appointment schedule or Calendly).
 * Set NEXT_PUBLIC_BOOKING_URL in Vercel. Booking buttons stay hidden until it is set.
 */
export const BOOKING_URL = (() => {
  const raw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "";
  return /^https:\/\/(calendar\.app\.google|calendar\.google\.com|calendly\.com|cal\.com)\//.test(raw) ? raw : "";
})();

export const SITE_TITLE =
  "QA Testing for SaaS & Shopify Stores | TestSync Lab" as const;

export const SITE_DESCRIPTION =
  "TestSync Lab is a QA testing company for SaaS teams, Shopify and e-commerce stores, and dev agencies: manual and exploratory testing, Playwright and API automation, mobile and AI chatbot testing. Free QA audit, 1-week trial for $449, then month to month." as const;

export const SITE_TAGLINE =
  "QA testing that catches bugs before your users do." as const;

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

/** QA-first primary navigation. Non-QA services sit one level deeper under "More Services". */
export const primaryNav: PrimaryNavItem[] = [
  {
    type: "menu",
    id: "qa",
    label: "QA Services",
    href: "/services",
    children: [
      {
        href: "/services/manual-testing",
        label: "Manual & exploratory testing",
        description: "Real people testing your key journeys before every release.",
      },
      {
        href: "/services/playwright-automation",
        label: "Playwright automation",
        description: "Automated regression for critical paths, wired into CI.",
      },
      {
        href: "/services/api-testing",
        label: "API testing",
        description: "Contract and integration checks that protect your backend.",
      },
      {
        href: "/mobile-app-testing",
        label: "Mobile app testing",
        description: "iOS and Android on real devices, including launch testing.",
      },
      {
        href: "/chatbot-testing-services",
        label: "AI chatbot testing",
        description: "Wrong answers, hand-offs and edge cases before customers see them.",
      },
      {
        href: "/ecommerce-testing-services",
        label: "Shopify & e-commerce testing",
        description: "Checkout, discounts, payments and mobile shopping flows.",
      },
      {
        href: "/bug-bash-testing",
        label: "Bug Bash ($499)",
        description: "A day of testers trying to break your app. Bugs in 48 hours.",
      },
      {
        href: "/real-user-testing",
        label: "Real User Test ($299)",
        description: "Watch 5 people try your product on video.",
      },
      {
        href: "/accessibility-testing-services",
        label: "Accessibility testing",
        description: "WCAG 2.2 AA and ADA audits from $699.",
      },
      {
        href: "/services",
        label: "All QA services",
        description: "Every testing service we offer.",
      },
    ],
  },
  { type: "link", href: "/pricing", label: "Pricing" },
  { type: "link", href: "/portfolio", label: "Case Studies" },
  { type: "link", href: "/white-label-qa", label: "For Agencies" },
  { type: "link", href: "/blog", label: "Blog" },
  { type: "link", href: "/contact", label: "Contact" },
  {
    type: "menu",
    id: "more",
    label: "More Services",
    href: "/more-services",
    children: [
      {
        href: "/ai-chatbot-development",
        label: "AI chatbots & automation",
        description: "Website and WhatsApp chatbots, AI agents and workflows.",
      },
      {
        href: "/ai-development",
        label: "Websites & MVPs",
        description: "Landing pages, websites and web or mobile app MVPs.",
      },
      {
        href: "/ai-support-sales",
        label: "AI + human support & sales teams",
        description: "Chat assistant plus human support and sales agents.",
      },
      {
        href: "/hire-remote-agents",
        label: "Hire remote engineers & agents",
        description: "Developers, AI/ML engineers and agents by role.",
      },
      {
        href: "/more-services",
        label: "See all other services",
        description: "Everything we do besides QA.",
      },
    ],
  },
];

/** Non-QA services, shown on /more-services and in the footer. */
export const moreServices = [
  {
    href: "/ai-chatbot-development",
    title: "AI chatbots & automation",
    summary:
      "Website and WhatsApp chatbots that answer customers, plus AI agents that automate repetitive work. Chatbots from $449 setup + $99/mo, agents from $1,499.",
  },
  {
    href: "/ai-development",
    title: "Websites & MVPs",
    summary:
      "Landing pages from $449, websites from $799 and web or mobile app MVPs from $2,999, tested by our own QA team before launch.",
  },
  {
    href: "/ai-support-sales",
    title: "AI + human support & sales teams",
    summary:
      "An AI chat assistant plus human agents for live chat, email, phone and outbound sales. From $449/mo.",
  },
  {
    href: "/hire-remote-agents",
    title: "Hire remote engineers & agents",
    summary:
      "Developers, AI/ML engineers, support agents and SDRs by role, part-time or full-time, month to month.",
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
  sameAs: [SITE_LINKEDIN, SITE_INSTAGRAM],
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
