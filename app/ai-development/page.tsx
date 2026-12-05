import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ORG_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import {
  BUILD_PATH,
  buildHref,
  buildOffer,
  buildServices,
  buildSteps,
  engineerPlans,
} from "@/lib/offer";

export const metadata: Metadata = withSocial({
  title: "AI Chatbot, Website & App Development",
  description:
    "AI chatbots, AI agents, automations, websites, and web/mobile apps, built and QA-tested by one team. Fixed prices from $449 for the USA, UK, Europe, and the Gulf.",
  keywords: [
    "AI chatbot development",
    "AI agent development",
    "AI automation agency",
    "custom chatbot for website",
    "MVP development",
    "web app development",
    "hire remote developer",
    "AI development company UAE",
  ],
  alternates: { canonical: BUILD_PATH },
  openGraph: {
    title: `AI Chatbots, Agents & Development | ${SITE_NAME}`,
    description:
      "AI chatbots, agents, websites, and apps — fixed prices, QA-tested before launch.",
    url: `${SITE_URL}${BUILD_PATH}`,
  },
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "AI chatbot and software development",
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
  serviceType: "Software development",
  url: `${SITE_URL}${BUILD_PATH}`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI and development services",
    itemListElement: buildServices.map((item) => ({
      "@type": "Offer",
      name: item.title,
      description: item.detail,
      url: `${SITE_URL}${BUILD_PATH}`,
    })),
  },
};

export default function AiDevelopmentPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: "/ai-development",
          name: "AI chatbots & software development",
          description: String(metadata.description ?? ""),
          type: "WebPage",
          crumbs: [{ name: "AI development", path: "/ai-development" }],
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-line bg-[#07111f] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_12%_18%,rgba(37,99,235,0.38),transparent_55%),radial-gradient(ellipse_70%_50%_at_88%_12%,rgba(14,165,233,0.22),transparent_50%)]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-300">
            {buildOffer.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
            {buildOffer.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            {buildOffer.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={buildHref("build-hero")}
              className="inline-flex rounded-full bg-brand px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-bright"
            >
              Get a free plan & price
            </Link>
            <Link
              href="#hire"
              className="inline-flex rounded-full border border-white/25 bg-white/5 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              Hire an AI/ML engineer
            </Link>
          </div>
          <p className="mt-6 text-sm font-semibold text-slate-300">
            Fixed prices · QA-tested before launch · You own the code
          </p>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-24 bg-surface py-16 sm:py-20"
        aria-labelledby="build-services-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="build-services-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              What we build
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Starting prices are real. Final price is fixed after a short call
              — no surprise invoices.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {buildServices.map((item) => (
              <li key={item.id} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 sm:p-7">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
                    <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-brand-deep">
                      {item.price}
                    </span>
                    <span className="text-sm text-muted">{item.priceNote}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
                  <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-700">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-brand" aria-hidden="true">
                          ✓
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={buildHref("build-card", `build-${item.id}`)}
                    className="mt-6 inline-flex items-center justify-center rounded-xl border border-brand/30 bg-white px-5 py-3 text-sm font-bold text-brand-deep transition hover:bg-brand-soft"
                  >
                    Get a price
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="hire"
        className="scroll-mt-24 border-t border-line bg-white py-16 sm:py-20"
        aria-labelledby="hire-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="hire-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              Hire an AI/ML engineer or developer monthly
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Like having your own team member — without hiring, payroll, or a
              long contract. Month-to-month, risk-free first week.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {engineerPlans.map((plan) => (
              <li key={plan.id} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm ${
                    plan.featured ? "border-brand ring-2 ring-brand/20" : "border-line"
                  }`}
                >
                  <p
                    className={`text-xs font-bold uppercase tracking-[0.14em] ${
                      plan.featured ? "text-brand" : "text-slate-400"
                    }`}
                  >
                    {plan.featured ? "Most popular" : plan.hours}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                    {plan.title}
                  </h3>
                  <p className="mt-2 flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-brand-deep">
                      {plan.price}
                    </span>
                    <span className="text-sm text-muted">{plan.priceNote}</span>
                  </p>
                  {plan.featured ? (
                    <p className="mt-1 text-sm font-semibold text-slate-600">{plan.hours}</p>
                  ) : null}
                  <p className="mt-3 text-sm leading-relaxed text-muted">{plan.detail}</p>
                  <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-700">
                    {plan.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-brand" aria-hidden="true">
                          ✓
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={buildHref("hire-card", `hire-${plan.id}`)}
                    className={`mt-6 inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition ${
                      plan.featured
                        ? "bg-brand text-white hover:bg-brand-deep"
                        : "border border-brand/30 bg-white text-brand-deep hover:bg-brand-soft"
                    }`}
                  >
                    Hire now
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20" aria-labelledby="build-steps-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="build-steps-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              How it works
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {buildSteps.map((item, index) => (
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
          <p className="mt-12 text-sm text-muted">
            Already have a product?{" "}
            <Link href="/pricing" className="font-semibold text-brand hover:text-brand-deep">
              Get it tested →
            </Link>{" "}
            · Need people to run support or sales?{" "}
            <Link href="/ai-support-sales" className="font-semibold text-brand hover:text-brand-deep">
              AI support & sales teams →
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-brand-deep py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <p className="max-w-xl text-lg text-blue-100">
            Have an idea or a messy manual process? Describe it in a few lines.
            We reply within 24 hours with a plan and a price.
          </p>
          <Link
            href={buildHref("build-footer")}
            className="rounded-xl bg-white px-6 py-3 font-bold text-brand-deep transition hover:bg-brand-soft"
          >
            Get a free plan & price
          </Link>
        </div>
      </section>
    </main>
  );
}
