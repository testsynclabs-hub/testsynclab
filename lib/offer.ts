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
    fromPrice: "from $499/mo",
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
    fromPrice: "from $499",
    href: BUILD_PATH,
    cta: "See what we build",
    points: ["AI chatbots & AI agents", "Websites, web apps & MVPs", "Workflow automation"],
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
    points: ["24/7 AI chat assistant", "Support desk agents", "Sales assistants & lead gen"],
  },
] as const;

export function buildHref(source?: string) {
  const params = new URLSearchParams({ plan: "build", need: "build" });
  if (source) params.set("source", source);
  return `/contact?${params.toString()}`;
}

export const buildOffer = {
  eyebrow: "Build — AI & development",
  title: "AI chatbots, AI agents, websites & apps — built and tested by one team",
  summary:
    "Tell us what you need in plain words. We give you a simple plan, a fixed price, and a delivery date. Because we are QA engineers first, everything is tested before you see it.",
} as const;

export const buildServices = [
  {
    id: "chatbot",
    title: "AI chatbot",
    price: "from $499",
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
    price: "from $799",
    priceNote: "one-time",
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
  {
    id: "developer",
    title: "Dedicated developer",
    price: "$1,499",
    priceNote: "per month · ~40h/week",
    detail:
      "A developer working on your product every week, with a QA engineer checking the work — month-to-month.",
    points: ["React / Next.js / Node", "Weekly demo & report", "Cancel any month"],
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
