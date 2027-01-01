import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ORG_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import {
  SUPPORT_SALES_PATH,
  supportSalesCustom,
  supportSalesFaqs,
  salesPlans,
  supportPlans,
  supportSalesHref,
  supportSalesOffer,
  supportSalesPlans,
  type SupportSalesPlan,
  supportSalesSteps,
  supportSalesWhyUs,
} from "@/lib/support-sales";

export const metadata: Metadata = withSocial({
  title: "AI Customer Support & Sales Teams from $449",
  description:
    "AI chat assistants, outsourced customer support agents, and AI-powered sales assistants for teams in the USA, UK, Europe, and the Gulf. From $99/mo, month-to-month.",
  keywords: [
    "AI customer support outsourcing",
    "AI chatbot for website",
    "outsourced customer support",
    "AI sales assistant",
    "outsourced SDR",
    "ecommerce customer support outsourcing",
    "WhatsApp AI chatbot",
    "customer support outsourcing UAE",
    "virtual support agent",
  ],
  alternates: { canonical: SUPPORT_SALES_PATH },
  openGraph: {
    title: `AI Customer Support & Sales Teams | ${SITE_NAME}`,
    description:
      "AI handles the repetitive work, trained people own the customer. AI chat assistant, support desk, and sales assistant plans.",
    url: `${SITE_URL}${SUPPORT_SALES_PATH}`,
  },
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI customer support and sales teams",
  provider: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL },
  areaServed: [
    "United States",
    "United Kingdom",
    "Europe",
    "Canada",
    "Australia",
    "United Arab Emirates",
    "Saudi Arabia",
  ],
  serviceType: "Customer support and sales outsourcing",
  url: `${SITE_URL}${SUPPORT_SALES_PATH}`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI support and sales plans",
    itemListElement: supportSalesPlans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      description: plan.description,
      url: `${SITE_URL}${SUPPORT_SALES_PATH}#plans`,
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: supportSalesFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

function PlanGroup({
  id,
  title,
  note,
  plans,
}: {
  id: string;
  title: string;
  note: string;
  plans: SupportSalesPlan[];
}) {
  return (
    <div id={id} className="mt-12 scroll-mt-24">
      <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-slate-900">
        {title}
      </h3>
      <p className="mt-2 text-muted">{note}</p>
      <ul
        className={`mt-6 grid gap-5 md:grid-cols-2 ${
          plans.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {plans.map((plan) => (
          <li key={plan.id} className="h-full">
            <article
              className={`flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/15 ${
                plan.featured ? "border-brand ring-2 ring-brand/20" : "border-line"
              }`}
            >
              <p className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.12em]">
                <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand-deep">
                  {plan.level}
                </span>
                {plan.featured ? <span className="text-brand">Popular</span> : null}
              </p>
              <h4 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                {plan.name}
              </h4>
              <p className="mt-2 flex items-baseline gap-1">
                <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-brand-deep">
                  {plan.priceLabel}
                </span>
                <span className="text-sm text-muted">{plan.priceNote}</span>
              </p>
              {plan.setupNote ? (
                <p className="mt-1 text-sm font-semibold text-slate-600">{plan.setupNote}</p>
              ) : null}
              <p className="mt-3 text-sm leading-relaxed text-muted">{plan.description}</p>
              <p className="mt-4 rounded-xl bg-brand-soft/60 px-3 py-2 text-xs font-semibold leading-relaxed text-brand-deep">
                Best for: {plan.bestFor}
              </p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-700">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="text-brand" aria-hidden="true">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={supportSalesHref(plan.id, "support-sales-card")}
                className={`mt-6 inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition ${
                  plan.featured
                    ? "bg-brand text-white hover:bg-brand-deep"
                    : "border border-brand/30 bg-white text-brand-deep hover:bg-brand-soft"
                }`}
              >
                {plan.ctaLabel}
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SupportSalesPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: "/ai-support-sales",
          name: "AI support & sales teams",
          description: String(metadata.description ?? ""),
          type: "WebPage",
          crumbs: [{ name: "AI support & sales", path: "/ai-support-sales" }],
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-line bg-[#07111f] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_12%_18%,rgba(37,99,235,0.38),transparent_55%),radial-gradient(ellipse_70%_50%_at_88%_12%,rgba(14,165,233,0.22),transparent_50%)]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-300">
            {supportSalesOffer.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
            {supportSalesOffer.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            {supportSalesOffer.summary}
          </p>
          <p className="mt-4 max-w-2xl text-base font-semibold text-sky-200">
            {supportSalesOffer.differentiator}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={supportSalesHref("support-sales-custom", "support-sales-hero")}
              className="inline-flex rounded-full bg-brand px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-bright"
            >
              Book a free 20-min call
            </Link>
            <Link
              href="#plans"
              className="inline-flex rounded-full border border-white/25 bg-white/5 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              See plans & prices
            </Link>
          </div>
          <p className="mt-6 text-sm font-semibold text-slate-300">
            From $99/mo · Risk-free first week · Month-to-month · NDA-ready
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="why-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="why-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              Why teams pick us over a chatbot tool or a big call center
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2">
            {supportSalesWhyUs.map((item, index) => (
              <li key={item.title}>
                <Reveal delayMs={index * 60}>
                  <article className="h-full border-t border-brand/25 pt-5">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-muted">{item.detail}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="plans"
        className="scroll-mt-24 border-t border-line bg-surface py-16 sm:py-20"
        aria-labelledby="plans-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="plans-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              Plans for every budget
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              No long contracts. Your first week is risk-free — if it is not
              useful, you do not pay for it.
            </p>
          </Reveal>
          <PlanGroup
            id="support-plans"
            title="Customer support"
            note="Cheapest first: AI bot → live chat team → dedicated agent → phone agent."
            plans={supportPlans}
          />
          <PlanGroup
            id="sales-plans"
            title="Sales & lead generation"
            note="AI-powered outreach, a dedicated sales assistant, or a sales caller."
            plans={salesPlans}
          />
          <aside className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                {supportSalesCustom.title}
              </h3>
              <p className="mt-2 max-w-2xl text-muted">{supportSalesCustom.detail}</p>
            </div>
            <Link
              href={supportSalesHref("support-sales-custom", "support-sales-custom")}
              className="inline-flex shrink-0 rounded-xl bg-brand-deep px-5 py-3 text-sm font-bold text-white hover:bg-brand"
            >
              {supportSalesCustom.ctaLabel}
            </Link>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16 sm:py-20" aria-labelledby="steps-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="steps-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              Live in about a week
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {supportSalesSteps.map((item, index) => (
              <li key={item.step}>
                <Reveal delayMs={index * 70}>
                  <p className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-brand/30">
                    {item.step}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted">{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20" aria-labelledby="ss-faq-heading">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="ss-faq-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              Questions
            </h2>
          </Reveal>
          <ul className="mt-10 space-y-4">
            {supportSalesFaqs.map((item) => (
              <li key={item.question}>
                <details className="group rounded-2xl border border-line bg-white open:border-brand/30">
                  <summary className="cursor-pointer list-none px-5 py-4 font-[family-name:var(--font-display)] text-base font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                    {item.question}
                  </summary>
                  <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </details>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            Need software testing too?{" "}
            <Link href="/pricing" className="font-semibold text-brand hover:text-brand-deep">
              See QA plans →
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-brand-deep py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <p className="max-w-xl text-lg text-blue-100">
            Tell us what your support inbox or sales pipeline looks like today.
            We will show you what to automate and what needs a person.
          </p>
          <Link
            href={supportSalesHref("support-sales-custom", "support-sales-footer")}
            className="rounded-xl bg-white px-6 py-3 font-bold text-brand-deep transition hover:bg-brand-soft"
          >
            Book a free 20-min call
          </Link>
        </div>
      </section>
    </main>
  );
}
