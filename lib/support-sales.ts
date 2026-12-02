/**
 * AI-assisted customer support & sales services.
 * Positioning: AI does the repetitive work, trained humans own the customer.
 * Plan ids must NOT start with "ai-" (that prefix switches the contact form into AI-testing mode).
 */

export const SUPPORT_SALES_PATH = "/ai-support-sales" as const;

export const supportSalesPlanIds = [
  "support-bot",
  "support-desk",
  "sales-team",
  "support-sales-custom",
] as const;

export type SupportSalesPlanId = (typeof supportSalesPlanIds)[number];

export function isSupportSalesInquiry(plan: string) {
  return (supportSalesPlanIds as readonly string[]).includes(plan);
}

export function supportSalesHref(plan: SupportSalesPlanId, source?: string) {
  const params = new URLSearchParams({ plan, need: plan === "sales-team" ? "sales" : "support" });
  if (source) params.set("source", source);
  return `/contact?${params.toString()}`;
}

export const supportSalesOffer = {
  eyebrow: "New — AI + human teams",
  title: "AI customer support & sales teams that customers actually like",
  summary:
    "AI handles the repetitive questions, drafts, and research. Trained people own every customer conversation that matters — refunds, angry customers, real buyers. You get faster replies and more booked calls for a fraction of a local hire.",
  differentiator:
    "We are a QA team first: every bot is tested against real customer questions before it goes live, and re-checked every month. No embarrassing AI answers in front of your customers.",
} as const;

export type SupportSalesPlan = {
  id: SupportSalesPlanId;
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

export const supportSalesPlans: SupportSalesPlan[] = [
  {
    id: "support-bot",
    name: "AI Chat Assistant",
    priceLabel: "$99",
    priceNote: "per month",
    setupNote: "+ $499 one-time setup",
    description:
      "A website / WhatsApp assistant trained on your FAQs, products, and policies — answers 24/7 and hands hard cases to a human.",
    bestFor: "Stores and SaaS teams drowning in the same 20 questions.",
    features: [
      "Trained on your site, docs, and policies",
      "Website chat + WhatsApp (optional)",
      "Captures leads and books calls",
      "Smart handoff to you or our team",
      "Tested on 100+ real questions before launch",
      "Monthly accuracy check and updates",
      "Up to 1,000 conversations / month",
    ],
    ctaLabel: "Get an AI assistant",
  },
  {
    id: "support-desk",
    name: "Support Desk",
    priceLabel: "$899",
    priceNote: "per month",
    description:
      "A dedicated, trained support agent working your inbox, chat, and tickets in your business hours — with AI drafting so replies are fast and consistent.",
    bestFor: "Ecommerce and SaaS teams that need a real person on support.",
    featured: true,
    features: [
      "1 dedicated agent · ~40 hours / week",
      "Email, live chat, and ticket queues",
      "Zendesk, Gorgias, Freshdesk, Intercom, Shopify inbox",
      "AI-drafted replies, human-approved",
      "Refunds, order issues, and escalations",
      "Weekly report: volume, response time, top issues",
      "AI Chat Assistant included free",
    ],
    ctaLabel: "Start Support Desk",
  },
  {
    id: "sales-team",
    name: "Sales Assistant",
    priceLabel: "$999",
    priceNote: "per month",
    description:
      "A trained sales assistant plus AI research: find the right leads, send personal outreach, follow up, and book calls on your calendar.",
    bestFor: "Founders and agencies who need more booked calls, not more tools.",
    features: [
      "Lead research & list building for your ICP",
      "Personal email + LinkedIn outreach",
      "Follow-ups until a clear yes or no",
      "Meetings booked on your calendar",
      "CRM kept clean (HubSpot, Pipedrive, Sheets)",
      "Weekly pipeline report",
    ],
    ctaLabel: "Start Sales Assistant",
  },
];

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
      "Our background is software testing. Every bot and every reply template is tested for wrong answers, made-up policies, and tone before launch.",
  },
  {
    title: "A fraction of a local hire",
    detail:
      "A full-time support or sales hire in the US, UK, or Gulf costs several times more once salary, benefits, and tools are added. We start this week, month-to-month.",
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
