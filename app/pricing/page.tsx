import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import { AiPackageGrid } from "@/components/ai-package-grid";
import { FreeQaAuditCta } from "@/components/free-qa-audit-cta";
import { PackageGrid } from "@/components/package-grid";
import { auditHref, trialHref } from "@/lib/cta";
import { moreServices } from "@/lib/site";
import { aiPackagePolicy, aiPackages } from "@/lib/ai";
import {
  planComparisonColumns,
  planComparisonRows,
  pricingComparePoints,
  riskFreeWeek,
  oneOffTests,
} from "@/lib/packages";
import { packageNeedMap } from "@/lib/client-guide";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = withSocial({
  title: "QA Testing Pricing: Plans from $449/mo + $449 Trial Week",
  description:
    "QA testing pricing: 1-week trial $449, Starter $449/mo (~15h/week), Basic $999, Growth $1,899, Scale $2,799 (~40h/week). Bug Bash $499. Month to month.",
  keywords: [
    "QA testing pricing",
    "QA retainer pricing",
    "monthly QA packages",
    "outsourced QA cost",
    "software testing company pricing",
    "AI testing pricing",
  ],
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: `QA Testing Pricing | ${SITE_NAME}`,
    description:
      "Starter from $449/mo. Basic, Growth, and Scale each include ~40 QA hours/week. Risk-free first week, month-to-month.",
    url: `${SITE_URL}/pricing`,
  },
});

const pricingOfferJsonLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: `${SITE_NAME} QA and AI testing packages`,
  url: `${SITE_URL}/pricing`,
  itemListElement: [
    {
      "@type": "Offer",
      name: "Starter QA plan",
      price: "449",
      priceCurrency: "USD",
      description:
        "Part-time manual QA with ~15 hours per week on your region's calendar.",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Basic QA retainer",
      price: "999",
      priceCurrency: "USD",
      description:
        "Monthly manual QA with ~40 focused hours per week on your region's calendar.",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Growth QA retainer",
      price: "1899",
      priceCurrency: "USD",
      description:
        "Same ~40 QA hours/week plus API checks and automation start.",
      url: `${SITE_URL}/pricing`,
    },
    {
      "@type": "Offer",
      name: "Scale QA retainer",
      price: "2799",
      priceCurrency: "USD",
      description:
        "Same ~40 QA hours/week with performance spot checks, release gates, and named lead cadence.",
      url: `${SITE_URL}/pricing`,
    },
    ...aiPackages.map((plan) => ({
      "@type": "Offer" as const,
      name: plan.name,
      description: plan.description,
      url: `${SITE_URL}/ai`,
      priceSpecification: {
        "@type": "PriceSpecification" as const,
        priceCurrency: "USD",
        description: `${plan.priceLabel} — ${plan.priceNote}`,
      },
    })),
  ],
};

export default function PricingPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: "/pricing",
          name: "TestSync Lab pricing",
          description: String(metadata.description ?? ""),
          type: "WebPage",
          crumbs: [{ name: "Pricing", path: "/pricing" }],
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingOfferJsonLd) }}
      />

      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
            Simple QA pricing — part-time from $449, full-time from $999
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Starter gives you ~15 QA hours a week. Basic, Growth, and Scale
            each include about 40 hours a week — the price buys depth of work,
            not more hours. Your first week is risk-free, and every plan is
            month-to-month.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={auditHref("pricing-hero")}
              className="inline-flex justify-center rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-deep"
            >
              Get a free QA audit
            </Link>
            <Link
              href={trialHref("pricing-hero")}
              className="inline-flex justify-center rounded-xl border border-brand/30 bg-white px-5 py-3 text-sm font-bold text-brand-deep hover:bg-brand-soft"
            >
              Start 1-week trial ($449)
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <PackageGrid />

          <div className="mt-16" id="compare-plans">
            <h2
              id="compare-plans-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep"
            >
              Compare the plans side by side
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Basic, Growth, and Scale all get about 40 hours a week. What changes
              is the kind of work inside those hours.
            </p>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
              <table
                className="w-full min-w-[640px] text-left text-sm"
                aria-labelledby="compare-plans-heading"
              >
                <thead>
                  <tr className="border-b border-line bg-surface">
                    <th scope="col" className="px-4 py-3 font-semibold text-slate-700">
                      What you get
                    </th>
                    {planComparisonColumns.map((name) => (
                      <th
                        key={name}
                        scope="col"
                        className={`px-4 py-3 text-center font-bold ${
                          name === "Growth" ? "text-brand" : "text-brand-deep"
                        }`}
                      >
                        {name}
                        {name === "Growth" ? (
                          <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-wide text-brand">
                            Most popular
                          </span>
                        ) : null}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {planComparisonRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="px-4 py-3 font-medium text-slate-800">
                        {row.label}
                      </th>
                      {row.values.map((value, i) => (
                        <td key={i} className="px-4 py-3 text-center">
                          {value === true ? (
                            <span className="font-bold text-emerald-600" aria-label="Included">
                              ✓
                            </span>
                          ) : value === false ? (
                            <span className="text-slate-300" aria-label="Not included">
                              –
                            </span>
                          ) : (
                            <span className="font-semibold text-slate-800">{value}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-brand/20 bg-brand-soft p-6">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-brand-deep">
              {riskFreeWeek.heading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
              {riskFreeWeek.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="text-brand" aria-hidden>
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              The free QA audit is separate. It&apos;s a short written review of
              your product before you pick any plan, and it costs nothing.
            </p>
          </div>
          <div className="mt-10">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-brand-deep">
              One-off tests, no monthly plan
            </h3>
            <p className="mt-1 text-sm text-muted">
              Want to try us on one piece of work first? These are fixed price and done in days.
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {oneOffTests.map((t) => (
                <li key={t.name} className="rounded-2xl border border-line bg-white p-5">
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="mt-1 text-xl font-bold text-brand-deep">{t.price}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{t.summary}</p>
                  <Link
                    href={t.href}
                    className="mt-3 inline-block text-sm font-semibold text-brand hover:text-brand-deep"
                  >
                    See how it works<span className="sr-only"> for {t.name}</span> →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-10 text-center text-sm text-muted">
            Need more than one pod, a game/desktop scope, or a custom SLA?{" "}
            <Link
              href="/contact?plan=audit&source=pricing-enterprise"
              className="font-semibold text-brand hover:text-brand-deep"
            >
              Talk to an expert
            </Link>
            .
          </p>
        </div>
      </section>

      <section
        className="border-t border-line bg-surface py-16 sm:py-20"
        aria-labelledby="pricing-map-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2
            id="pricing-map-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep"
          >
            If you only know this, pick this
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Same pattern as the homepage cards — you want this, you get that.
            We confirm the fit on the free audit.
          </p>
          <ul className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {packageNeedMap.map((row) => (
              <li
                key={row.id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="max-w-xl">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
                    You want
                  </p>
                  <p className="mt-1 font-medium text-slate-800">{row.youWant}</p>
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
                    You get
                  </p>
                  <p className="mt-1 text-sm text-muted">{row.youGet}</p>
                </div>
                <Link
                  href={row.href}
                  className="shrink-0 text-sm font-bold text-brand hover:text-brand-deep"
                >
                  {row.pick} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-line bg-white py-16 sm:py-20"
        aria-labelledby="pricing-compare-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2
            id="pricing-compare-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep"
          >
            Why retainers beat waiting to hire
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Coverage this month — without a six-figure headcount bet or a long
            lock-in. Clear weekly capacity, aligned to your region&apos;s calendar.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {pricingComparePoints.map((item) => (
              <li
                key={item.title}
                className="border-t border-brand/25 pt-5"
              >
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
                {"sourceHref" in item ? (
                  <a
                    href={item.sourceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex text-xs font-semibold text-brand hover:text-brand-deep"
                  >
                    {item.sourceLabel} ↗
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="ai-testing"
        className="scroll-mt-28 border-t border-line bg-surface py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            {aiPackagePolicy.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            {aiPackagePolicy.body}
          </p>
          <p className="mt-3 max-w-2xl text-base font-semibold text-brand-deep">
            {aiPackagePolicy.tip}
          </p>
          <div className="mt-10">
            <AiPackageGrid emphasizeCta={false} sourceSuffix="pricing-ai" />
          </div>
          <p className="mt-8 text-sm text-muted">
            Full AI testing lanes and sprint flow:{" "}
            <Link href="/ai" className="font-semibold text-brand hover:text-brand-deep">
              AI testing →
            </Link>
          </p>
        </div>
      </section>

      <section
        className="border-t border-line bg-white py-16 sm:py-20"
        aria-labelledby="pricing-more-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2
            id="pricing-more-heading"
            className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-brand-deep sm:text-3xl"
          >
            More services
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Besides QA, we also build and run products. Prices are on each page.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {moreServices.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block h-full rounded-2xl border border-line bg-surface p-5 transition hover:border-brand/40"
                >
                  <span className="font-bold text-slate-900">{item.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{item.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FreeQaAuditCta
        source="pricing-footer"
        heading="Unsure which package fits?"
        body="Shopify, game, desktop, Cypress — say it in your words. Free audit, then we point you at Basic, Growth, Scale, or a custom scope."
      />
    </main>
  );
}
