/** Content for the QA-first homepage. */

export const TRIAL_LABEL = "Start 1-week trial ($449)" as const;
export const TRIAL_NAME = "1-week QA trial" as const;
export const TRIAL_HREF = "/qa-release-check" as const;

export const homeAudiences = [
  {
    title: "SaaS startups without in-house QA",
    detail:
      "Your developers test their own work and bugs still reach customers. We test every release so your team can keep building.",
    href: "/saas-testing-services",
    linkLabel: "SaaS testing",
  },
  {
    title: "Shopify and e-commerce stores",
    detail:
      "A broken checkout or discount code costs you sales every hour it stays live. We test checkout, payments and mobile shopping on real devices.",
    href: "/ecommerce-testing-services",
    linkLabel: "E-commerce testing",
  },
  {
    title: "Dev agencies that need white-label QA",
    detail:
      "We test your client projects before handover and report bugs under your name. Project by project, no retainer needed.",
    href: "/white-label-qa",
    linkLabel: "QA for agencies",
  },
] as const;

export const homeQaServices = [
  {
    title: "Manual & exploratory testing",
    detail: "Real testers on your key journeys, plus the odd paths customers take.",
    href: "/services/manual-testing",
  },
  {
    title: "Playwright & API automation",
    detail: "Automated regression for flows that rarely change, running in your CI.",
    href: "/services/playwright-automation",
  },
  {
    title: "Mobile app testing",
    detail: "iOS and Android on real phones, from first build to store launch.",
    href: "/mobile-app-testing",
  },
  {
    title: "AI chatbot testing",
    detail: "Wrong answers, broken hand-offs and risky replies, caught before launch.",
    href: "/chatbot-testing-services",
  },
  {
    title: "Bug Bash",
    price: "$499",
    detail: "A small team spends a day trying to break your app. Bugs with video in 48 hours.",
    href: "/bug-bash-testing",
  },
  {
    title: "Real User Test",
    price: "$299",
    detail: "Watch 5 people new to your product try it, on video, in 3 business days.",
    href: "/real-user-testing",
  },
] as const;

export const homeSteps = [
  {
    title: "Free QA audit",
    detail:
      "Tell us what you're building. We look at it and reply within 24 hours with the main risks and a fixed price.",
  },
  {
    title: "Test plan",
    detail:
      "We agree the journeys, devices and browsers that matter most, and how bugs reach your team (Jira, Linear, Slack or email).",
  },
  {
    title: "Testing & bug reports",
    detail:
      "Testers work through your product. Every bug arrives with steps, expected vs actual, device details and a screen recording.",
  },
  {
    title: "Ongoing monthly QA",
    detail:
      "Keep the same testers on every release, month to month. Scale up or pause when your roadmap changes.",
  },
] as const;

export const homeFaqs = [
  {
    question: "What does the free QA audit include?",
    answer:
      "A short review of your product and release plans: the journeys most likely to break, what we'd test first, and a fixed price. It takes one message to start and costs nothing.",
  },
  {
    question: "How does the 1-week QA trial work?",
    answer:
      "For $449 our testers spend one week on your web or mobile app, on the 5 journeys that matter most, and you get every bug with steps and video plus a short walkthrough call. It's risk-free: you pay only if the report is useful. After that, stay month to month or stop.",
  },
  {
    question: "What do the monthly QA plans include?",
    answer:
      "Starter ($449/mo) is about 15 QA hours a week of manual testing. Basic ($999), Growth ($1,899) and Scale ($2,799) each include about 40 hours a week; higher plans add API testing, automation and release-gate support. All plans are month to month.",
  },
  {
    question: "Do you test Shopify stores and mobile apps?",
    answer:
      "Yes. We test Shopify and other e-commerce checkouts, web apps, and iOS and Android apps on real devices, including in-app purchases and app store launch checks.",
  },
  {
    question: "How fast can you start?",
    answer:
      "Usually within 3 to 5 business days after we agree the scope. If you have a launch date, tell us and we'll plan around it.",
  },
  {
    question: "Can you work with our tools?",
    answer:
      "Yes. We report bugs where your team already works: Jira, Linear, GitHub Issues, Trello, Slack or email.",
  },
] as const;

/**
 * Case studies and testimonials. Only add REAL ones, with the client's permission.
 * The homepage section stays hidden until SHOW_HOME_PROOF is true AND there is at least one entry.
 */
export const SHOW_HOME_PROOF = true;

export type HomeCaseStudy = {
  /** e.g. "Shopify store, US" or the client name if they agreed to be named */
  client: string;
  /** what we tested, in one line */
  work: string;
  /** a real result the client agreed to share */
  result: string;
  href?: string;
};

export type HomeTestimonial = {
  quote: string;
  /** e.g. "Amina K., Founder" as the client agreed */
  name: string;
  /** optional extra line, e.g. "Shopify store testing" */
  context?: string;
  /** optional public LinkedIn profile the client agreed to share */
  linkedin?: string;
};

export const homeCaseStudies: HomeCaseStudy[] = [];
/** Real client reviews, word for word as the clients gave them. Do not edit the text. */
export const homeTestimonials: HomeTestimonial[] = [
  {
    quote:
      "We had TestSync Lab test our app on both iOS and Android before release. They tested it on real devices, found issues we had completely missed, and gave us clear bug reports with steps and screenshots, so our developers could fix them fast. The release went much smoother because of it. Professional, quick and easy to work with.",
    name: "Danish Ammar, App founder",
    linkedin: "https://www.linkedin.com/in/danishammar/",
  },
  {
    quote:
      "We brought in TestSync Lab to test our Magento store. They went through the full customer journey, from browsing and search to cart, checkout and account pages, on both desktop and mobile. Their bug reports were clear and well prioritised, so our team knew exactly what to fix first. Very thorough and easy to work with.",
    name: "Paul H., COO, Ecommerce company, Dubai",
  },
  {
    quote:
      "TestSync Lab moved our gaming store from Magento to a custom platform. They rebuilt the customer side so it works properly on mobile, built a web admin panel that makes managing products and orders much easier, and tested everything thoroughly before launch. They kept us updated throughout and delivered what they promised.",
    name: "Muhammad Sheikh, Ecommerce store owner, Dubai",
  },
];
