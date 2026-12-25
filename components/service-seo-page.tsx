import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import type { GrowthLanding } from "@/lib/growth-landings";
import { ORG_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import { fitDescription, fitTitle, withSocial } from "@/lib/seo";

export function serviceSeoMetadata(landing: GrowthLanding): Metadata {
  return withSocial({
    title: { absolute: fitTitle(landing.title) },
    description: fitDescription(landing.description),
    keywords: [...landing.keywords],
    alternates: { canonical: landing.path },
    openGraph: {
      title: landing.title,
      description: landing.description,
      url: landing.path,
    },
  }, { eyebrow: landing.eyebrow });
}

function jsonLd(landing: GrowthLanding) {
  const url = `${SITE_URL}${landing.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: landing.serviceName,
        serviceType: landing.serviceType,
        provider: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL },
        areaServed: landing.areaServed.map((name) => ({ "@type": "Country", name })),
        description: landing.description,
        url,
        offers: landing.plans.map((plan) => ({
          "@type": "Offer",
          name: plan.name,
          priceCurrency: "USD",
          price: plan.price.replace(/[^0-9.]/g, ""),
          url,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: landing.eyebrow, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: landing.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

export function ServiceSeoPage({ landing }: { landing: GrowthLanding }) {
  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(landing)) }}
      />
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-brand">
            <Link href="/" className="hover:text-brand-deep">
              Home
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="text-slate-700">{landing.eyebrow}</span>
          </nav>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-brand">
            {landing.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
            {landing.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{landing.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={landing.cta.href}
              className="inline-flex rounded-xl bg-brand px-6 py-3.5 font-bold text-white hover:bg-brand-deep"
            >
              {landing.cta.label}
            </Link>
            <Link
              href="#plans"
              className="inline-flex rounded-xl border border-brand/30 bg-white px-6 py-3.5 font-bold text-brand-deep hover:bg-brand-soft"
            >
              See prices
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="why-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="why-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              {landing.highlightsHeading}
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {landing.highlights.map((item, index) => (
              <li key={item.title}>
                <Reveal delayMs={index * 60}>
                  <article className="h-full border-t border-brand/25 pt-5">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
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
              Prices
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">
              Month-to-month. Risk-free first week. Prices in USD.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {landing.plans.map((plan) => (
              <li key={plan.name} className="h-full">
                <Link
                  href={plan.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
                >
                  <span className="font-[family-name:var(--font-display)] text-base font-bold text-slate-900">
                    {plan.name}
                  </span>
                  <span className="mt-2 flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-brand-deep">
                      {plan.price}
                    </span>
                    <span className="text-xs text-muted">{plan.note}</span>
                  </span>
                  <span className="mt-2 flex-1 text-sm text-muted">{plan.detail}</span>
                  <span className="mt-4 text-sm font-bold text-brand group-hover:text-brand-deep">
                    Get started →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {landing.testimonials && landing.testimonials.length > 0 ? (
        <section
          className="border-t border-line bg-surface py-16 sm:py-20"
          aria-labelledby="client-reviews-heading"
        >
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2
              id="client-reviews-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              What clients say
            </h2>
            <ul className="mt-8 space-y-5">
              {landing.testimonials.map((t) => (
                <li key={t.name} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
                  <blockquote className="text-base leading-relaxed text-slate-800 sm:text-lg">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <p className="mt-5 border-t border-line pt-4 text-sm font-bold text-slate-900">
                    {t.name}
                  </p>
                  {t.linkedin ? (
                    <a
                      href={t.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-semibold text-brand hover:text-brand-deep"
                    >
                      LinkedIn profile<span className="sr-only"> of {t.name} (opens in a new tab)</span>
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="border-t border-line bg-white py-16 sm:py-20" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2
            id="faq-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
          >
            Questions
          </h2>
          <ul className="mt-8 space-y-4">
            {landing.faqs.map((item) => (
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
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {landing.related.map((link) => (
              <Link key={link.href} href={link.href} className="text-brand hover:text-brand-deep">
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-brand-deep py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <p className="max-w-xl text-lg text-blue-100">{landing.closing}</p>
          <Link
            href={landing.cta.href}
            className="rounded-xl bg-white px-6 py-3 font-bold text-brand-deep transition hover:bg-brand-soft"
          >
            {landing.cta.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
