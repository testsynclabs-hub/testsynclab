/**
 * AI-assisted customer support & sales services.
 * Positioning: AI does the repetitive work, trained humans own the customer.
 * Plan ids must NOT start with "ai-" (that prefix switches the contact form into AI-testing mode).
 */

export const SUPPORT_SALES_PATH = "/ai-support-sales" as const;

export const supportSalesPlanIds = [
  "support-bot",
  "support-shared",
  "support-desk",
  "support-voice",
  "sales-outreach",
  "sales-team",
  "sales-caller",
  "support-sales-custom",
] as const;

export type SupportSalesPlanId = (typeof supportSalesPlanIds)[number];

export function isSupportSalesInquiry(plan: string) {
  return (supportSalesPlanIds as readonly string[]).includes(plan);
}

export function supportSalesHref(plan: SupportSalesPlanId, source?: string) {
  const params = new URLSearchParams({ plan, need: plan.startsWith("sales") ? "sales" : "support" });
  if (source) params.set("source", source);
  return `/contact?${params.toString()}`;
}

export const supportSalesOffer = {
  eyebrow: "New — AI + human teams",
  title: "AI customer support & sales teams that customers actually like",
  summary:
    "AI handles the repetitive questions, drafts, and research. Trained people own every customer conversation that matters — refunds, angry customers, real buyers. You get faster replies and more booked calls for a fraction of a local hire.",
  differentiator:
    "Every bot is tested by our in-house QA team against real customer questions before it goes live, and re-checked every month. No embarrassing AI answers in front of your customers.",
} as const;

export type SupportSalesPlan = {
  id: SupportSalesPlanId;
  group: "support" | "sales";
  level: "AI" | "AI + human" | "Human-led";
  name: string;
  priceLabel: string;
  priceNote: string;
  setupNote?: string;
  description: string;
  bestFor: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
};

/**
 * Priced cheapest → most human effort. Chat < email/tickets < phone; AI outreach < SDR < calling.
 * Benchmarked below typical US-facing offshore vendors (dedicated agents ~$1,100–$2,500/mo,
 * offshore SDR programs ~$3,000+/mo) while staying sustainable.
 */
export const supportSalesPlans: SupportSalesPlan[] = [
  {
    id: "support-bot",
    group: "support",
    level: "AI",
    name: "AI Chat Assistant",
    priceLabel: "$99",
    priceNote: "per month",
    setupNote: "+ $499 one-time setup",
    description:
      "A 24/7 website / WhatsApp assistant trained on your FAQs, products, and policies. Hard questions go to your team.",
    bestFor: "Small stores and SaaS teams answering the same questions all day.",
    features: [
      "Trained on your site, docs, and policies",
      "Website chat + WhatsApp (optional)",
      "Order status, returns, and FAQs",
      "Lead capture and call booking",
      "Tested on 100+ real questions before launch",
      "Up to 1,000 conversations / month",
    ],
    ctaLabel: "Get an AI assistant",
  },
  {
    id: "support-shared",
    group: "support",
    level: "AI + human",
    name: "Live Chat Team",
    priceLabel: "$399",
    priceNote: "per month",
    description:
      "AI answers first; our trained chat agents take over when a real person is needed — during your business hours.",
    bestFor: "Shopify and online stores that want real people on chat without a full-time hire.",
    featured: true,
    features: [
      "AI Chat Assistant included",
      "Shared human agents · your business hours",
      "Up to 300 human-handled chats / month",
      "Shopify, Gorgias, Tidio, Zendesk, WhatsApp",
      "Order issues, returns, and pre-sale questions",
      "Monthly report: top questions and lost sales",
    ],
    ctaLabel: "Start Live Chat Team",
  },
  {
    id: "support-desk",
    group: "support",
    level: "Human-led",
    name: "Dedicated Support Agent",
    priceLabel: "$999",
    priceNote: "per month",
    description:
      "One trained agent who works only on your brand — chat, email, and tickets — about 40 hours a week, with AI drafting for speed.",
    bestFor: "Growing brands with steady daily tickets.",
    features: [
      "1 dedicated agent · ~40 hours / week",
      "Live chat, email, tickets, and social DMs",
      "Refunds, exchanges, and escalations",
      "AI-drafted replies, human-approved",
      "Weekly report: volume, response time, CSAT",
      "AI Chat Assistant included",
    ],
    ctaLabel: "Hire a support agent",
  },
  {
    id: "support-voice",
    group: "support",
    level: "Human-led",
    name: "Phone + Chat Support Agent",
    priceLabel: "$1,399",
    priceNote: "per month",
    description:
      "A dedicated agent who also answers and returns phone calls in clear English, plus chat and email — about 40 hours a week.",
    bestFor: "Businesses whose customers call: services, clinics, high-ticket stores.",
    features: [
      "1 dedicated agent · ~40 hours / week",
      "Inbound & callback phone support",
      "Chat, email, and tickets too",
      "Call notes logged in your CRM",
      "Weekly call and ticket report",
      "AI Chat Assistant included",
    ],
    ctaLabel: "Hire a phone agent",
  },
  {
    id: "sales-outreach",
    group: "sales",
    level: "AI + human",
    name: "AI Lead Generation",
    priceLabel: "$599",
    priceNote: "per month",
    description:
      "AI finds and researches the right leads; our team writes and sends personal email and LinkedIn outreach and hands you the replies.",
    bestFor: "Founders who need a steady flow of conversations, not another tool.",
    features: [
      "Up to 1,000 researched leads / month",
      "Personalised email + LinkedIn outreach",
      "Follow-up sequences",
      "Warm replies sent to your inbox",
      "Weekly results report",
    ],
    ctaLabel: "Start lead generation",
  },
  {
    id: "sales-team",
    group: "sales",
    level: "Human-led",
    name: "Dedicated Sales Assistant",
    priceLabel: "$1,299",
    priceNote: "per month",
    description:
      "A trained sales assistant working only for you — outreach, live sales chat, follow-ups, and meetings booked on your calendar.",
    bestFor: "B2B teams and agencies that want more booked calls every week.",
    featured: true,
    features: [
      "1 dedicated assistant · ~40 hours / week",
      "Email, LinkedIn, and sales chat",
      "Lead research with AI tools",
      "Meetings booked on your calendar",
      "CRM kept clean (HubSpot, Pipedrive, Sheets)",
      "Weekly pipeline report",
    ],
    ctaLabel: "Hire a sales assistant",
  },
  {
    id: "sales-caller",
    group: "sales",
    level: "Human-led",
    name: "Sales Caller / Appointment Setter",
    priceLabel: "$1,799",
    priceNote: "per month",
    description:
      "A dedicated English-speaking caller for cold calls, lead follow-up, and appointment setting — in your time zone.",
    bestFor: "Teams with leads or lists that need real phone conversations.",
    features: [
      "1 dedicated caller · ~40 hours / week",
      "Cold calls and inbound lead follow-up",
      "Appointment setting and reminders",
      "Call scripts improved every week",
      "Call recordings and notes in your CRM",
      "Weekly calls / meetings report",
    ],
    ctaLabel: "Hire a sales caller",
  },
];

export const supportPlans = supportSalesPlans.filter((plan) => plan.group === "support");
export const salesPlans = supportSalesPlans.filter((plan) => plan.group === "sales");

export const supportSalesCustom = {
  title: "Need a bigger team or a mix?",
  detail:
    "Multiple agents, weekend cover, support + sales together, or QA + support as one team — we scope it after a short call. Bundles get 10% off.",
  ctaLabel: "Plan a custom team",
} as const;

export const supportSalesWhyUs = [
  {
    title: "AI does the busywork, people own the customer",
    detail:
      "Bots answer the repetitive questions. Real, trained people handle refunds, complaints, and buyers — the conversations AI should not own yet.",
  },
  {
    title: "QA-tested before your customers see it",
    detail:
      "We run our own QA team. Every bot and every reply template is tested for wrong answers, made-up policies, and tone before launch.",
  },
  {
    title: "Pay for the level you need",
    detail:
      "Start with an AI bot for $99, add human chat for $399, or get a dedicated agent or sales caller. Cheaper than typical outsourcing firms, month-to-month, and a fraction of a local hire.",
  },
  {
    title: "Time zones that work for you",
    detail:
      "We sit in Pakistan (UTC+5): same working day as UAE and Saudi Arabia, a strong morning overlap with the UK and Europe, and overnight cover for the US, Canada, and Australia.",
  },
] as const;

export const supportSalesSteps = [
  {
    step: "01",
    title: "Free 20-minute call",
    detail:
      "You show us your inbox, store, or sales process. We tell you what to automate, what needs a human, and the right plan.",
  },
  {
    step: "02",
    title: "Set up in 5–7 days",
    detail:
      "We learn your products and tone, build the AI assistant and reply library, and test them against your real past conversations.",
  },
  {
    step: "03",
    title: "Go live with a risk-free first week",
    detail:
      "If the first week is not useful, tell us and you do not pay for it. After that it is month-to-month — no long contract.",
  },
] as const;

export const supportSalesFaqs = [
  {
    question: "Will customers know they are talking to AI?",
    answer:
      "Yes — we label the assistant clearly and always offer a human. Hiding AI hurts trust. Customers mainly want a fast, correct answer, and the handoff keeps hard cases with people.",
  },
  {
    question: "What tools do you work in?",
    answer:
      "Your existing ones: Gmail/Outlook, Zendesk, Gorgias, Freshdesk, Intercom, Shopify, WhatsApp Business, HubSpot, Pipedrive, and Google Sheets. We do not force you to switch.",
  },
  {
    question: "How do you keep our customer data safe?",
    answer:
      "NDA before access, named accounts with only the permissions needed, no sharing of customer data outside your tools, and access removed the day an engagement ends.",
  },
  {
    question: "Which countries do you serve?",
    answer:
      "Mainly the USA, UK, Europe, Canada, Australia, UAE, and Saudi Arabia. All work is in clear English, in your business hours.",
  },
  {
    question: "Can I combine support or sales with QA testing?",
    answer:
      "Yes. Many teams start with QA or support and add the other later. Bundles get 10% off and one shared weekly report.",
  },
] as const;
