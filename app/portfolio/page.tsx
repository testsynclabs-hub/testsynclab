import type { Metadata } from "next";
import { withSocial } from "@/lib/seo";
import { breadcrumbNode, webPageNode } from "@/lib/structured-data";
import Link from "next/link";
import { PortfolioBrowser } from "@/components/portfolio-browser";
import { caseStudies } from "@/lib/case-studies";
import {
  AI_CONSULT_LABEL,
  aiHref,
  auditHref,
  FREE_QA_AUDIT_LABEL,
} from "@/lib/cta";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { clientCaseStudies } from "@/lib/client-case-studies";

export const metadata: Metadata = withSocial({
  title: "Case Studies & Example QA Work: SaaS, Mobile & API",
  description:
    "How TestSync Lab tests SaaS checkouts, mobile apps and APIs: example engagements, what we test and what you get, plus a sample bug report. Client case studies coming soon.",
  keywords: [
    "TestSync Lab portfolio",
    "QA agency portfolio",
    "software testing case studies",
    "SaaS QA portfolio",
    "remote QA work samples",
  ],
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "QA portfolio | TestSync Lab",
    description:
      "Example QA engagements from TestSync Lab: what we test and what you get.",
    url: "/portfolio",
  },
}, { eyebrow: "Portfolio" });

const portfolioJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...webPageNode({
        path: "/portfolio",
        name: `${SITE_NAME} QA portfolio`,
        description: "Example QA engagements from TestSync Lab.",
        type: "CollectionPage",
      }),
      mainEntity: { "@id": `${SITE_URL}/portfolio#list` },
    },
    breadcrumbNode([{ name: "Portfolio", path: "/portfolio" }]),
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/portfolio#list`,
      itemListElement: caseStudies.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `${SITE_URL}/portfolio/${item.id}`,
      })),
    },
  ],
};

export default function PortfolioPage() {
  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioJsonLd) }}
      />
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand">
            Case studies
          </p>
          <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
            How we test, with examples
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            We&apos;re a young team, so instead of polished client stories
            here&apos;s exactly how we approach common projects and what you get
            at the end. Client case studies will be added here once clients
            agree to share them.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={auditHref("portfolio-hero")}
              className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-deep"
            >
              {FREE_QA_AUDIT_LABEL}
            </Link>
            <Link
              href="/about"
              className="rounded-xl border border-brand/25 bg-white px-5 py-2.5 text-sm font-bold text-brand-deep hover:bg-brand-soft"
            >
              About the lab →
            </Link>
          </div>
        </div>
      </section>

      {clientCaseStudies.length > 0 ? (
        <section className="border-b border-line bg-white py-16 sm:py-20" aria-labelledby="client-cases">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="client-cases" className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep">
              Client case studies
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {clientCaseStudies.map((c) => (
                <li key={c.slug}>
                  <Link href={`/case-studies/${c.slug}`} className="block h-full rounded-2xl border border-line bg-surface p-6 transition hover:border-brand/40">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand">{c.clientType}</span>
                    <span className="mt-2 block font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">{c.headline}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted">{c.result}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                Honest examples
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                No invented results
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                These describe how we work, not results from named clients. We
                won&apos;t publish numbers we can&apos;t stand behind.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                See the real format
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                Sample bug report
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every engagement ends with bugs like the ones in our sample
                report: steps, severity, device and a screen recording.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                Lanes
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                Manual, API, mobile
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Filter by the kind of release risk. Playwright and AI sit in
                the service pages when a retainer needs them.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
              Example engagements
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              Three typical projects. Open any one for the situation, what we
              test, and what you get.
            </p>
            <div className="mt-8">
              <PortfolioBrowser />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-lg text-muted">
            Want this kind of coverage on your next release?
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={auditHref("portfolio-footer")}
              className="rounded-xl bg-brand px-6 py-3 text-center font-bold text-white hover:bg-brand-deep"
            >
              {FREE_QA_AUDIT_LABEL}
            </Link>
            <Link
              href={aiHref("portfolio-footer")}
              className="rounded-xl border border-brand/30 bg-white px-6 py-3 text-center font-bold text-brand-deep hover:bg-brand-soft"
            >
              {AI_CONSULT_LABEL}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
