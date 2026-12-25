/**
 * SEO landings for AI, development, support, sales, and Gulf markets.
 * Honest copy: our own prices and process, no invented stats or "#1" claims.
 */

export type GrowthPlan = {
  name: string;
  price: string;
  note: string;
  detail: string;
  href: string;
};

export type GrowthLanding = {
  slug: string;
  path: string;
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string;
  highlightsHeading: string;
  highlights: { title: string; detail: string }[];
  plans: GrowthPlan[];
  faqs: { question: string; answer: string }[];
  related: { href: string; label: string }[];
  cta: { href: string; label: string };
  closing: string;
  serviceName: string;
  serviceType: string;
  areaServed: string[];
  /** Real client reviews only, word for word, with the client's permission. */
  testimonials?: { quote: string; name: string; linkedin?: string }[];
};

const GLOBAL = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "United Arab Emirates",
  "Saudi Arabia",
];

const c = (plan: string, source: string, need?: string) =>
  `/contact?plan=${plan}${need ? `&need=${need}` : ""}&source=${source}`;

const plan = {
  bot: (s: string): GrowthPlan => ({
    name: "AI Chat Assistant",
    price: "$99",
    note: "/mo + $449 setup",
    detail: "24/7 AI answers on your website or WhatsApp, with handoff to people.",
    href: c("support-bot", s, "support"),
  }),
  liveChat: (s: string): GrowthPlan => ({
    name: "Live Chat Team",
    price: "$449",
    note: "/mo",
    detail: "AI first, then trained chat agents in your business hours.",
    href: c("support-shared", s, "support"),
  }),
  agent: (s: string): GrowthPlan => ({
    name: "Dedicated Support Agent",
    price: "$999",
    note: "/mo",
    detail: "One agent only for your brand — chat, email, and tickets.",
    href: c("support-desk", s, "support"),
  }),
  phone: (s: string): GrowthPlan => ({
    name: "Phone + Chat Agent",
    price: "$1,399",
    note: "/mo",
    detail: "Dedicated agent who also answers and returns calls.",
    href: c("support-voice", s, "support"),
  }),
  leadGen: (s: string): GrowthPlan => ({
    name: "AI Lead Generation",
    price: "$449",
    note: "/mo",
    detail: "Researched leads and personal email + LinkedIn outreach.",
    href: c("sales-outreach", s, "sales"),
  }),
  sdr: (s: string): GrowthPlan => ({
    name: "Dedicated Sales Assistant",
    price: "$1,299",
    note: "/mo",
    detail: "Outreach, sales chat, follow-ups, and booked meetings.",
    href: c("sales-team", s, "sales"),
  }),
  caller: (s: string): GrowthPlan => ({
    name: "Sales Caller",
    price: "$1,799",
    note: "/mo",
    detail: "Cold calls, lead follow-up, and appointment setting.",
    href: c("sales-caller", s, "sales"),
  }),
  chatbotBuild: (s: string): GrowthPlan => ({
    name: "AI Chatbot build",
    price: "$449",
    note: "setup + $99/mo",
    detail: "Trained on your content, tested on real questions, then launched.",
    href: c("build-chatbot", s, "build"),
  }),
  agentBuild: (s: string): GrowthPlan => ({
    name: "AI Agent & Automation",
    price: "$1,499",
    note: "from, one-time",
    detail: "AI that reads, sorts, writes, and updates your tools.",
    href: c("build-agent", s, "build"),
  }),
  starterEng: (s: string): GrowthPlan => ({
    name: "Starter Engineer",
    price: "$449",
    note: "/mo · ~10h/week",
    detail: "Developer or AI engineer for fixes and small features.",
    href: c("hire-starter", s, "build"),
  }),
  aiPart: (s: string): GrowthPlan => ({
    name: "Part-time AI/ML Engineer",
    price: "$1,199",
    note: "/mo · ~20h/week",
    detail: "One AI feature at a time: chatbot, RAG search, or automation.",
    href: c("hire-ai-part", s, "build"),
  }),
  aiFull: (s: string): GrowthPlan => ({
    name: "Dedicated AI/ML Engineer",
    price: "$2,199",
    note: "/mo · ~40h/week",
    detail: "Your own AI engineer for agents, models, and data pipelines.",
    href: c("hire-ai-full", s, "build"),
  }),
  aiPod: (s: string): GrowthPlan => ({
    name: "AI Product Team",
    price: "$4,499",
    note: "/mo",
    detail: "AI engineer + developer + QA to build and launch.",
    href: c("hire-ai-pod", s, "build"),
  }),
  qaStarter: (s: string): GrowthPlan => ({
    name: "QA Starter",
    price: "$449",
    note: "/mo · ~15h/week",
    detail: "A real tester on your key journeys before every release.",
    href: c("starter", s),
  }),
};

export const growthLandings: GrowthLanding[] = [
  {
    slug: "qa-release-check",
    path: "/qa-release-check",
    title: "1-Week QA Trial ($449 Fixed): Test Before You Commit | TestSync Lab",
    description:
      "Try our QA team for one week: senior testers on your web or mobile app, real devices, a prioritized bug report with screen recordings and a walkthrough call. $449 fixed, pay only if it's useful.",
    keywords: [
      "QA release check",
      "1 week QA trial",
      "QA trial",
      "pre-release testing service",
      "one week QA audit",
      "app testing before launch",
      "fixed price software testing",
      "UAT testing service",
    ],
    eyebrow: "1-week QA trial",
    h1: "1-week QA trial: $449 fixed",
    intro:
      "Before your next release, our senior testers spend one week on your web or mobile app. You get a prioritized bug report with steps, screenshots, and screen recordings — and a 20-minute walkthrough. No contract, no monthly commitment.",
    highlightsHeading: "What you get in one week",
    highlights: [
      {
        title: "Day 1: your top journeys mapped",
        detail: "Sign-up, login, checkout, payments, and the 5 flows your users depend on most — agreed with you on a short call.",
      },
      {
        title: "Days 2–4: tested on real devices",
        detail: "iPhone, Android, and desktop browsers. Edge cases included: slow networks, back buttons, coupons, time zones, and form validation.",
      },
      {
        title: "Day 5: report and walkthrough",
        detail: "Every bug logged in your Jira, Linear, or a shared sheet — with steps to reproduce, severity, and a video. Then a 20-minute call to go through it.",
      },
      {
        title: "Only what a real user would do",
        detail: "We test through the app like your customers do, on staging or production with your permission. No security scans or load tests unless agreed in writing.",
      },
      {
        title: "Risk-free first week",
        detail: "Pay only if the report is useful. Month-to-month afterwards, never a lock-in.",
      },
      {
        title: "NDA on day one",
        detail: "Least-privilege test accounts, your data stays in your tools, and access is removed when we finish.",
      },
    ],
    plans: [
      {
        name: "1-week QA trial",
        price: "$449",
        note: "fixed",
        detail: "One app or website, 5 key journeys, real devices, bug report with videos, walkthrough call.",
        href: c("release-check", "release-check"),
      },
      {
        name: "Monthly QA after that",
        price: "$999",
        note: "/mo",
        detail: "Keep the same testers on every release — regression checks and new features.",
        href: c("basic", "release-check"),
      },
    ],
    faqs: [
      {
        question: "What does a bug report look like?",
        answer:
          "Each issue has a short title, the device and browser, numbered steps to reproduce, expected vs actual result, severity (critical, major, minor), and a screenshot or screen recording. See a sample at testsynclab.com/sample-bug-report.",
      },
      {
        question: "Do you need access to our code?",
        answer: "No. We test the app the way your users do. A staging link and test accounts are enough.",
      },
      {
        question: "Can you test both iOS and Android?",
        answer: "Yes. Send a TestFlight or Play Console internal test link, or a production build.",
      },
      {
        question: "What happens after the week?",
        answer: "Nothing, unless you want more. Many teams keep us on a monthly plan to check every release.",
      },
    ],
    related: [
      { href: "/sample-bug-report", label: "See our sample work" },
      { href: "/mobile-app-testing", label: "Mobile app testing" },
      { href: "/uat-testing-services", label: "UAT testing" },
      { href: "/pricing", label: "All QA plans" },
    ],
    cta: { href: c("release-check", "release-check-hero"), label: "Start your 1-week trial" },
    closing: "Tell us what you are shipping and when. We reply within one business day with a start date.",
    serviceName: "1-week QA trial",
    serviceType: "Software testing",
    areaServed: GLOBAL,
  },
  {
    slug: "ai-chatbot-development",
    path: "/ai-chatbot-development",
    title: "AI Chatbot Development Company | Custom Chatbots from $449 | TestSync Lab",
    description:
      "Custom AI chatbots for websites and WhatsApp, trained on your own content and QA-tested before launch. Setup from $449 plus $99/mo. For businesses in the USA, UK, Europe, UAE, and Saudi Arabia.",
    keywords: [
      "AI chatbot development",
      "AI chatbot development company",
      "custom AI chatbot",
      "chatbot for website",
      "WhatsApp AI chatbot",
      "GPT chatbot development",
      "AI customer service chatbot",
    ],
    eyebrow: "AI chatbot development",
    h1: "AI chatbot development — trained on your business, tested before launch",
    intro:
      "We build AI chatbots that answer from your own website, documents, and policies, capture leads, and hand difficult conversations to a person. Unlike most chatbot builders, our in-house QA team tests every bot against real customer questions before it goes live.",
    highlightsHeading: "What makes our chatbots different",
    highlights: [
      {
        title: "Answers from your content only",
        detail:
          "The bot is grounded in your pages, FAQs, and product data. When it does not know, it says so and offers a human — no made-up refund policies.",
      },
      {
        title: "QA-tested, then re-checked monthly",
        detail:
          "We test wrong answers, tone, prompt-injection tricks, and handoffs before launch, then re-check accuracy every month as your content changes.",
      },
      {
        title: "Humans when you need them",
        detail:
          "Add our Live Chat Team or a dedicated agent any time, so the bot and real people work the same inbox.",
      },
    ],
    plans: [
      plan.chatbotBuild("ai-chatbot-development"),
      plan.liveChat("ai-chatbot-development"),
      plan.agentBuild("ai-chatbot-development"),
      plan.aiPart("ai-chatbot-development"),
    ],
    faqs: [
      {
        question: "How long does it take to build an AI chatbot?",
        answer:
          "A standard website or WhatsApp chatbot is usually live in 5–7 days: content collection, setup, QA testing on real questions, and launch.",
      },
      {
        question: "Which AI models do you use?",
        answer:
          "We pick the right model for the job — OpenAI, Anthropic Claude, or Google Gemini — and keep it swappable so you are not locked in.",
      },
      {
        question: "Can the chatbot work in Arabic or other languages?",
        answer:
          "Yes. Modern models handle Arabic and most European languages well. We test answers in each language you need before launch.",
      },
      {
        question: "What does the $99 per month cover?",
        answer:
          "Hosting and running the bot, up to 1,000 conversations a month, and a monthly accuracy check with content updates.",
      },
    ],
    related: [
      { href: "/ai-development", label: "All AI & development services" },
      { href: "/ai-support-sales", label: "AI + human support teams" },
      { href: "/chatbot-testing-services", label: "Chatbot testing" },
    ],
    cta: { href: c("build-chatbot", "ai-chatbot-development-hero", "build"), label: "Get a chatbot quote" },
    closing: "Tell us your website and the questions customers ask most. We reply within 24 hours with a plan and a price.",
    serviceName: "AI chatbot development",
    serviceType: "Software development",
    areaServed: GLOBAL,
  },
  {
    slug: "customer-support-outsourcing",
    path: "/customer-support-outsourcing",
    title: "Customer Support Outsourcing | Live Chat Agents from $449/mo",
    description:
      "Outsource customer support for your US, UK, CA or AU business: live chat from $449/mo, dedicated agents from $999/mo. Month-to-month, quote in 24 hours.",
    keywords: [
      "customer support outsourcing",
      "outsourced customer service",
      "outsource customer support",
      "virtual customer support agent",
      "live chat outsourcing",
      "24/7 customer support outsourcing",
      "affordable customer support outsourcing",
    ],
    eyebrow: "Customer support outsourcing",
    h1: "Customer support outsourcing — AI for speed, people for care",
    intro:
      "Pay only for the level of support you need: an AI assistant for instant answers, a shared live chat team, a dedicated agent for your brand, or phone support. Clear English, your business hours, and no long contracts.",
    highlightsHeading: "How our support works",
    highlights: [
      {
        title: "AI answers the repetitive questions",
        detail:
          "Order status, shipping, returns, opening hours — the AI assistant handles them instantly, day and night.",
      },
      {
        title: "Trained people handle the rest",
        detail:
          "Refunds, complaints, and high-value customers go to real agents who know your products and tone.",
      },
      {
        title: "Weekly report you can act on",
        detail:
          "Volume, response times, top questions, and lost-sale reasons — so you can fix the cause, not just answer tickets.",
      },
    ],
    plans: [
      plan.bot("customer-support-outsourcing"),
      plan.liveChat("customer-support-outsourcing"),
      plan.agent("customer-support-outsourcing"),
      plan.phone("customer-support-outsourcing"),
    ],
    faqs: [
      {
        question: "Which tools do your agents work in?",
        answer:
          "Your existing ones — Gmail/Outlook, Zendesk, Gorgias, Freshdesk, Intercom, Shopify inbox, WhatsApp Business, and most CRMs.",
      },
      {
        question: "Can you cover nights and weekends?",
        answer:
          "Yes. The AI assistant runs 24/7, and we can add extra agents or weekend shifts as a custom team.",
      },
      {
        question: "How do you keep quality high?",
        answer:
          "Agents follow your reply library, we review a sample of conversations every week, and the AI assistant is re-tested every month.",
      },
    ],
    related: [
      { href: "/ai-support-sales", label: "All support & sales plans" },
      { href: "/shopify-customer-support-outsourcing", label: "Shopify customer support" },
      { href: "/ai-chatbot-development", label: "AI chatbot development" },
    ],
    cta: { href: c("support-sales-custom", "customer-support-outsourcing-hero", "support"), label: "Book a free 20-min call" },
    closing: "Tell us your channels and daily ticket volume. We will recommend the cheapest plan that works.",
    serviceName: "Customer support outsourcing",
    serviceType: "Customer support",
    areaServed: GLOBAL,
  },
  {
    slug: "shopify-customer-support-outsourcing",
    path: "/shopify-customer-support-outsourcing",
    title: "Shopify Customer Support Outsourcing | Live Chat from $449/mo | TestSync Lab",
    description:
      "Customer support for Shopify stores: AI chat assistant, live chat agents, and dedicated support agents for orders, returns, and pre-sale questions. From $99/mo. Month-to-month.",
    keywords: [
      "Shopify customer support outsourcing",
      "Shopify live chat agents",
      "ecommerce customer support outsourcing",
      "Shopify customer service",
      "Gorgias support agents",
      "outsourced ecommerce support",
    ],
    eyebrow: "Shopify customer support",
    h1: "Customer support for Shopify stores — answer faster, sell more",
    intro:
      "Shoppers ask about sizes, shipping, and returns right before they buy. Our AI assistant answers instantly, and our chat agents step in for orders, exchanges, and refunds inside Shopify, Gorgias, or your helpdesk.",
    highlightsHeading: "Built for online stores",
    highlights: [
      {
        title: "Pre-sale questions answered",
        detail:
          "Product, size, and delivery questions get answered while the shopper is still on the page.",
      },
      {
        title: "Orders, returns, and refunds",
        detail:
          "Agents look up orders, process exchanges, and follow your refund rules — escalating anything unusual to you.",
      },
      {
        title: "Checkout tested too",
        detail:
          "Because we are also a QA team, we can test your checkout, discounts, and apps before big sales.",
      },
    ],
    plans: [
      plan.bot("shopify-support"),
      plan.liveChat("shopify-support"),
      plan.agent("shopify-support"),
      plan.qaStarter("shopify-support"),
    ],
    faqs: [
      {
        question: "Do you work in Gorgias, Shopify Inbox, or Tidio?",
        answer: "Yes — and also Zendesk, Freshdesk, Intercom, and WhatsApp Business.",
      },
      {
        question: "Can agents issue refunds?",
        answer:
          "Only within the rules you set. Anything outside those rules is sent to you for approval.",
      },
      {
        question: "What happens during Black Friday or big sales?",
        answer:
          "Tell us two weeks ahead and we add temporary agents for the busy period.",
      },
    ],
    related: [
      { href: "/ecommerce-testing-services", label: "Ecommerce QA testing" },
      { href: "/customer-support-outsourcing", label: "Customer support outsourcing" },
      { href: "/ai-support-sales", label: "All support & sales plans" },
    ],
    cta: { href: c("support-shared", "shopify-support-hero", "support"), label: "Start with Live Chat Team" },
    closing: "Send us your store link. We will tell you which questions to automate and which need a person.",
    serviceName: "Shopify customer support outsourcing",
    serviceType: "Customer support",
    areaServed: GLOBAL,
  },
  {
    slug: "hire-ai-ml-engineers",
    path: "/hire-ai-ml-engineers",
    title: "Hire AI/ML Engineers Remotely | From $449/mo | TestSync Lab",
    description:
      "Hire remote AI/ML engineers monthly: starter engineer $449/mo, part-time AI engineer $1,199/mo, dedicated AI/ML engineer $2,199/mo, or an AI product team. LLMs, RAG, agents, and ML — QA-checked work.",
    keywords: [
      "hire AI engineer",
      "hire ML engineer",
      "hire AI/ML engineers remotely",
      "dedicated AI developer",
      "offshore AI engineer",
      "LLM developer for hire",
      "RAG developer",
    ],
    eyebrow: "Hire AI/ML engineers",
    h1: "Hire AI/ML engineers monthly — without hiring or long contracts",
    intro:
      "Get an AI engineer who builds chatbots, RAG search, agents, and ML features for your product. Weekly demos, a QA review of every release, and month-to-month plans that scale up or down.",
    highlightsHeading: "What our AI engineers work on",
    highlights: [
      {
        title: "LLM apps and agents",
        detail:
          "Chatbots, copilots, RAG search over your documents, and agents that call your tools — with evaluation sets so changes do not break things.",
      },
      {
        title: "ML and data pipelines",
        detail:
          "Classic ML models, data cleaning, and pipelines in Python, with clear notes your team can maintain.",
      },
      {
        title: "Tested like production software",
        detail:
          "Our QA team checks every release: wrong answers, edge cases, and regressions — not just the demo path.",
      },
    ],
    plans: [
      plan.starterEng("hire-ai-ml"),
      plan.aiPart("hire-ai-ml"),
      plan.aiFull("hire-ai-ml"),
      plan.aiPod("hire-ai-ml"),
    ],
    faqs: [
      {
        question: "How quickly can an engineer start?",
        answer: "Usually within one to two weeks after a short call about your stack and goals.",
      },
      {
        question: "Who owns the code?",
        answer: "You do. Code lives in your repository, and access is removed when the engagement ends.",
      },
      {
        question: "Can we switch between part-time and full-time?",
        answer: "Yes, at the start of any month.",
      },
    ],
    related: [
      { href: "/ai-development", label: "AI & development services" },
      { href: "/ai-chatbot-development", label: "AI chatbot development" },
      { href: "/ai", label: "AI & LLM testing" },
    ],
    cta: { href: c("hire-ai-full", "hire-ai-ml-hero", "build"), label: "Hire an AI engineer" },
    closing: "Tell us what you want to build with AI. We will suggest the right plan and a first-month goal.",
    testimonials: [
      {
        quote:
          "I reached out to TestSync Lab for technical support on the machine learning side of my research work. They were patient, explained things clearly and helped me get my setup and experiments running properly. Communication was easy even with the time difference, and they always replied quickly. I'd recommend them to anyone who needs reliable AI/ML help.",
        name: "Amina J., PhD researcher, China",
        linkedin: "https://www.linkedin.com/in/amna-javed-8a6883221/",
      },
    ],
    serviceName: "Remote AI/ML engineers",
    serviceType: "Software development",
    areaServed: GLOBAL,
  },
  {
    slug: "appointment-setting-services",
    path: "/appointment-setting-services",
    title: "Appointment Setting & Outsourced SDR Services | From $449/mo | TestSync Lab",
    description:
      "AI-powered lead generation from $449/mo, a dedicated sales assistant at $1,299/mo, or a sales caller for appointment setting at $1,799/mo. Booked meetings on your calendar, month-to-month.",
    keywords: [
      "appointment setting services",
      "outsourced SDR",
      "B2B lead generation services",
      "cold calling services",
      "LinkedIn outreach service",
      "affordable appointment setting",
    ],
    eyebrow: "Appointment setting & SDR",
    h1: "Appointment setting and outsourced SDRs — more booked calls, lower cost",
    intro:
      "AI finds and researches your best-fit leads. Our team writes personal outreach, follows up, calls when needed, and books meetings on your calendar. Start with AI lead generation and add a dedicated person when it works.",
    highlightsHeading: "How we fill your calendar",
    highlights: [
      {
        title: "Researched, not scraped",
        detail:
          "Every lead is checked against your ideal customer profile before anyone contacts them.",
      },
      {
        title: "Personal messages",
        detail:
          "Short, specific emails and LinkedIn messages written by people — no generic blasts that hurt your domain.",
      },
      {
        title: "Clear weekly numbers",
        detail:
          "Leads contacted, replies, meetings booked, and what we are changing next week.",
      },
    ],
    plans: [
      plan.leadGen("appointment-setting"),
      plan.sdr("appointment-setting"),
      plan.caller("appointment-setting"),
      plan.bot("appointment-setting"),
    ],
    faqs: [
      {
        question: "Do you guarantee a number of meetings?",
        answer:
          "No honest provider can promise exact numbers before testing your offer. We share weekly results and adjust targeting and messaging until they improve.",
      },
      {
        question: "Which markets do you call?",
        answer: "English-speaking markets — mainly the USA, UK, Canada, Australia, and the Gulf.",
      },
      {
        question: "Do you use our CRM?",
        answer: "Yes — HubSpot, Pipedrive, or a shared Google Sheet if you do not have a CRM yet.",
      },
    ],
    related: [
      { href: "/ai-support-sales", label: "All support & sales plans" },
      { href: "/customer-support-outsourcing", label: "Customer support outsourcing" },
    ],
    cta: { href: c("sales-outreach", "appointment-setting-hero", "sales"), label: "Start lead generation" },
    closing: "Tell us who your ideal customer is. We will draft the first outreach plan for free.",
    serviceName: "Appointment setting and outsourced SDR",
    serviceType: "Sales development",
    areaServed: GLOBAL,
  },
  {
    slug: "ai-automation-agency",
    path: "/ai-automation-agency",
    title: "AI Automation Agency | AI Agents & Workflows from $1,499",
    description:
      "AI automation for small and mid-size businesses: AI agents that read emails, sort tickets, update your CRM, and write reports. Zapier, Make, n8n, OpenAI, Claude. Fixed prices, QA-tested.",
    keywords: [
      "AI automation agency",
      "AI agent development",
      "workflow automation services",
      "n8n automation agency",
      "Zapier automation expert",
      "business process automation AI",
    ],
    eyebrow: "AI automation",
    h1: "AI automation that removes copy-paste work from your team",
    intro:
      "We connect your email, CRM, spreadsheets, and helpdesk with AI agents that do real work — then test them so they do not quietly break. Fixed price, delivered in weeks, not months.",
    highlightsHeading: "Common automations we build",
    highlights: [
      {
        title: "Inbox and ticket triage",
        detail: "AI reads incoming messages, tags them, drafts replies, and routes urgent ones to the right person.",
      },
      {
        title: "CRM and sheet updates",
        detail: "New leads, orders, or form entries are cleaned and added to your CRM automatically.",
      },
      {
        title: "Reports written for you",
        detail: "Weekly summaries from your data, sent to Slack or email in plain language.",
      },
    ],
    plans: [
      plan.agentBuild("ai-automation"),
      plan.chatbotBuild("ai-automation"),
      plan.starterEng("ai-automation"),
      plan.aiPart("ai-automation"),
    ],
    faqs: [
      {
        question: "Which tools do you use?",
        answer: "Zapier, Make, or n8n for workflows, and OpenAI, Claude, or Gemini for the AI steps — whatever fits your stack and budget.",
      },
      {
        question: "What if an automation breaks?",
        answer: "Every automation is tested before handover, and a Starter Engineer plan can keep it monitored and updated each month.",
      },
    ],
    related: [
      { href: "/ai-development", label: "AI & development services" },
      { href: "/hire-ai-ml-engineers", label: "Hire AI/ML engineers" },
    ],
    cta: { href: c("build-agent", "ai-automation-hero", "build"), label: "Get an automation quote" },
    closing: "Describe the task your team repeats every day. We will tell you if AI can do it — and the price.",
    serviceName: "AI automation",
    serviceType: "Software development",
    areaServed: GLOBAL,
  },
  {
    slug: "qa-services-uae",
    path: "/qa-services-uae",
    title: "QA Testing, AI Chatbots & Support Teams in UAE (Dubai, Abu Dhabi) | TestSync Lab",
    description:
      "Remote QA testing, AI chatbot development, and AI + human customer support for businesses in Dubai, Abu Dhabi, and across the UAE. Same working day (UTC+5), Arabic-ready chatbots, starter plans from $449.",
    keywords: [
      "QA testing services UAE",
      "software testing company Dubai",
      "AI chatbot development Dubai",
      "customer support outsourcing UAE",
      "AI development company UAE",
      "WhatsApp chatbot Dubai",
    ],
    eyebrow: "UAE",
    h1: "QA testing, AI chatbots, and support teams for UAE businesses",
    intro:
      "We work with startups and businesses in Dubai, Abu Dhabi, and across the UAE. Our team is one hour ahead of UAE time, so we share the same working day — fast replies, live handoffs, and no overnight waiting.",
    highlightsHeading: "Why UAE teams work with us",
    highlights: [
      {
        title: "Same working day",
        detail: "Pakistan (UTC+5) is one hour ahead of the UAE, so meetings, bug fixes, and support shifts line up with your hours.",
      },
      {
        title: "WhatsApp and Arabic-ready",
        detail: "Most UAE customers message on WhatsApp. We build and test chatbots for WhatsApp in English and Arabic.",
      },
      {
        title: "One partner for test, build, and run",
        detail: "Test your app, build an AI chatbot, and staff your support inbox with one team and one weekly report.",
      },
    ],
    plans: [
      plan.qaStarter("uae"),
      plan.chatbotBuild("uae"),
      plan.liveChat("uae"),
      plan.starterEng("uae"),
    ],
    faqs: [
      {
        question: "Do you invoice in USD or AED?",
        answer: "We invoice in USD by default. Ask if you need a specific invoice format for your finance team.",
      },
      {
        question: "Can your chatbot reply in Arabic?",
        answer: "Yes. We configure and test Arabic and English answers before launch.",
      },
      {
        question: "Do you work on Sunday?",
        answer: "We follow your region's working week for support shifts, so coverage matches UAE business days.",
      },
    ],
    related: [
      { href: "/qa-services-saudi-arabia", label: "Saudi Arabia" },
      { href: "/ai-chatbot-development", label: "AI chatbot development" },
      { href: "/customer-support-outsourcing", label: "Customer support outsourcing" },
    ],
    cta: { href: c("general", "uae-hero"), label: "Free consultation" },
    closing: "Tell us what you need — testing, a chatbot, or a support team. We reply the same business day.",
    serviceName: "QA, AI development, and support for UAE businesses",
    serviceType: "Software quality assurance and development",
    areaServed: ["United Arab Emirates"],
  },
  {
    slug: "qa-services-saudi-arabia",
    path: "/qa-services-saudi-arabia",
    title: "QA, AI Chatbots & Support Teams in Saudi Arabia | TestSync Lab",
    description:
      "Remote QA testing, AI chatbot and app development, and customer support teams for businesses in Riyadh, Jeddah, and across Saudi Arabia. Overlapping working hours and starter plans from $449.",
    keywords: [
      "QA testing services Saudi Arabia",
      "software testing company Riyadh",
      "AI chatbot development Saudi Arabia",
      "customer support outsourcing Saudi Arabia",
      "app testing Riyadh",
      "AI development company KSA",
    ],
    eyebrow: "Saudi Arabia",
    h1: "QA testing, AI chatbots, and support teams for Saudi businesses",
    intro:
      "We help startups and growing companies in Riyadh, Jeddah, and across Saudi Arabia test their apps, launch AI chatbots, and staff customer support — with working hours that overlap with yours.",
    highlightsHeading: "Why Saudi teams work with us",
    highlights: [
      {
        title: "Overlapping hours",
        detail: "Pakistan (UTC+5) is two hours ahead of Saudi Arabia, so most of your working day overlaps with ours.",
      },
      {
        title: "Apps tested before launch",
        detail: "Web and mobile apps tested on real devices — sign-up, payments, and Arabic right-to-left layouts.",
      },
      {
        title: "Chatbots for WhatsApp",
        detail: "AI assistants in Arabic and English, tested on real customer questions before they go live.",
      },
    ],
    plans: [
      plan.qaStarter("saudi"),
      plan.chatbotBuild("saudi"),
      plan.liveChat("saudi"),
      plan.aiPart("saudi"),
    ],
    faqs: [
      {
        question: "Can you test Arabic (RTL) layouts?",
        answer: "Yes. We check right-to-left layouts, mixed Arabic/English text, and forms on web and mobile.",
      },
      {
        question: "How do we start?",
        answer: "Book a free consultation. We reply within one business day with a plan and the right starter package.",
      },
    ],
    related: [
      { href: "/qa-services-uae", label: "UAE" },
      { href: "/mobile-app-testing", label: "Mobile app testing" },
      { href: "/ai-chatbot-development", label: "AI chatbot development" },
    ],
    cta: { href: c("general", "saudi-hero"), label: "Free consultation" },
    closing: "Tell us about your product or support inbox. We will suggest the simplest way to start.",
    serviceName: "QA, AI development, and support for Saudi businesses",
    serviceType: "Software quality assurance and development",
    areaServed: ["Saudi Arabia"],
  },
];

export function getGrowthLanding(slug: string) {
  return growthLandings.find((item) => item.slug === slug);
}
