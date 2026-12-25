/**
 * The whole offer in three simple pillars: Test, Build, Run.
 * Keep wording plain — buyers should understand it in 5 seconds.
 */

export const BUILD_PATH = "/ai-development" as const;

export const pillars = [
  {
    id: "test",
    verb: "Test",
    title: "QA & software testing",
    summary:
      "Senior testers find the bugs before your customers do — web, mobile, ecommerce, APIs, and automation.",
    fromPrice: "from $449/mo",
    href: "/pricing",
    cta: "See QA plans",
    points: ["Manual & exploratory testing", "API & Playwright automation", "AI / chatbot testing"],
  },
  {
    id: "build",
    verb: "Build",
    title: "AI chatbots, agents & development",
    summary:
      "We build AI chatbots, AI agents, automations, websites, and apps — and test them properly before launch.",
    fromPrice: "projects from $449 · engineers from $449/mo",
    href: BUILD_PATH,
    cta: "See what we build",
    points: ["AI chatbots & AI agents", "Websites, web apps & MVPs", "Hire AI/ML engineers monthly"],
  },
  {
    id: "run",
    verb: "Run",
    title: "AI + human support & sales",
    summary:
      "AI handles the repetitive work; trained people handle your customers and your leads.",
    fromPrice: "from $99/mo",
    href: "/ai-support-sales",
    cta: "See support & sales plans",
    points: ["24/7 AI chat assistant", "Agents by role: support, CSM, collections", "SDRs, lead gen, MIS & back office"],
  },
] as const;

/** Plan ids: "build", "build-<service>", or "hire-<engineer plan>" so the lead shows exactly what was clicked. */
export function buildHref(source?: string, plan = "build") {
  const params = new URLSearchParams({ plan, need: "build" });
  if (source) params.set("source", source);
  return `/contact?${params.toString()}`;
}

export const buildOffer = {
  eyebrow: "Build — AI & development",
  title: "AI chatbots, AI agents, websites & apps — built and tested by one team",
  summary:
    "Tell us what you need in plain words. We give you a simple plan, a fixed price, and a delivery date. Our in-house QA team tests everything before you see it.",
} as const;

export const buildServices = [
  {
    id: "chatbot",
    title: "AI chatbot",
    price: "from $449",
    priceNote: "+ $99/mo to run",
    detail:
      "A chatbot for your website or WhatsApp that answers from your own content, captures leads, and hands hard questions to a person.",
    points: ["Trained on your site & docs", "Website + WhatsApp", "Lead capture & booking"],
  },
  {
    id: "agent",
    title: "AI agent & automation",
    price: "from $1,499",
    priceNote: "one-time",
    detail:
      "AI that does real work: reads emails, sorts tickets, fills your CRM, writes reports, or connects your tools so your team stops copy-pasting.",
    points: ["Email, CRM & sheet workflows", "OpenAI / Claude / Gemini", "Zapier, Make, or n8n"],
  },
  {
    id: "website",
    title: "Website or landing page",
    price: "from $449",
    priceNote: "landing page · full website from $799",
    detail:
      "A fast, modern business website or landing page that loads quickly, works on every phone, and is ready for Google.",
    points: ["Next.js or WordPress", "Mobile-first & SEO-ready", "Contact forms that work"],
  },
  {
    id: "app",
    title: "Web or mobile app (MVP)",
    price: "from $2,999",
    priceNote: "fixed scope",
    detail:
      "Turn your idea into a working first version — login, payments, dashboard, and the core feature — tested before launch.",
    points: ["Web app or mobile app", "Payments & user accounts", "QA included, not extra"],
  },
] as const;

/** Monthly "hire" plans — same idea as QA retainers. Benchmarked below typical offshore AI rates. */
export const engineerPlans = [
  {
    id: "starter",
    title: "Starter Engineer",
    price: "$449",
    priceNote: "per month",
    hours: "~10 hours / week",
    detail: "Small fixes, updates, and one feature at a time — developer or AI engineer.",
    points: ["Website & app updates", "Small AI / automation tasks", "Upgrade any month"],
    featured: false,
  },
  {
    id: "dev",
    title: "Dedicated Developer",
    price: "$1,499",
    priceNote: "per month",
    hours: "~40 hours / week",
    detail: "Websites, web apps, Shopify, and integrations — React, Next.js, Node.",
    points: ["Works only on your product", "Weekly demo & report", "QA review of every release"],
    featured: false,
  },
  {
    id: "ai-part",
    title: "Part-time AI/ML Engineer",
    price: "$1,199",
    priceNote: "per month",
    hours: "~20 hours / week",
    detail: "For one AI feature at a time: a chatbot, RAG search, or an automation.",
    points: ["LLMs: OpenAI, Claude, Gemini", "RAG, vector search, agents", "Python & APIs"],
    featured: false,
  },
  {
    id: "ai-full",
    title: "Dedicated AI/ML Engineer",
    price: "$2,199",
    priceNote: "per month",
    hours: "~40 hours / week",
    detail: "Your own AI engineer for agents, ML models, data pipelines, and AI features.",
    points: ["LLM apps, agents & evals", "ML models & data pipelines", "Weekly demo + QA checks"],
    featured: true,
  },
  {
    id: "ai-pod",
    title: "AI Product Team",
    price: "$4,499",
    priceNote: "per month",
    hours: "AI engineer + developer + QA",
    detail: "A small team to design, build, test, and launch an AI product or big feature.",
    points: ["3 people, one weekly plan", "Build → test → launch", "Scale up or down monthly"],
    featured: false,
  },
] as const;

export const buildSteps = [
  {
    step: "01",
    title: "Free 20-minute call",
    detail: "You explain the idea or problem in your own words. No tech knowledge needed.",
  },
  {
    step: "02",
    title: "Simple plan + fixed price",
    detail: "Within 48 hours you get what we will build, the price, and the delivery date.",
  },
  {
    step: "03",
    title: "Build, test, launch",
    detail: "Weekly updates you can click. Everything is QA-tested before it goes live.",
  },
] as const;
