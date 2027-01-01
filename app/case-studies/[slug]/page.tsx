import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDY_TEMPLATE, clientCaseStudies, getClientCaseStudy } from "@/lib/client-case-studies";
import { auditHref, trialHref } from "@/lib/cta";

export function generateStaticParams() {
  return [CASE_STUDY_TEMPLATE, ...clientCaseStudies].map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getClientCaseStudy(slug);
  if (!item) return {};
  const isTemplate = slug === CASE_STUDY_TEMPLATE.slug;
  return {
    title: isTemplate ? "Case study template" : `${item.headline} | Case study`,
    description: item.problem.slice(0, 155),
    alternates: { canonical: `/case-studies/${slug}` },
    robots: isTemplate ? { index: false, follow: false } : undefined,
  };
}

const severities = [
  ["critical", "Critical", "bg-red-600"],
  ["high", "High", "bg-orange-500"],
  ["medium", "Medium", "bg-amber-400"],
  ["low", "Low", "bg-slate-400"],
] as const;

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getClientCaseStudy(slug);
  if (!item) notFound();
  const isTemplate = slug === CASE_STUDY_TEMPLATE.slug;
  const total = item.bugs ? item.bugs.critical + item.bugs.high + item.bugs.medium + item.bugs.low : 0;

  return (
    <main className="flex-1">
      {isTemplate ? (
        <div className="bg-amber-100 px-5 py-3 text-center text-sm font-bold text-amber-900">
          Template preview: not public. Fill it in lib/client-case-studies.ts with real details only.
        </div>
      ) : null}
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/portfolio" className="hover:text-brand">Case studies</Link>
          </nav>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-brand">{item.clientType}</p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
            {item.headline}
          </h1>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl space-y-12 px-5 sm:px-8">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">The problem</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-700">{item.problem}</p>
          </div>

          {item.tested.length > 0 ? (
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">What we tested</h2>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-lg text-slate-700">
                {item.tested.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {item.bugs ? (
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
                Bugs found{isTemplate ? "" : `: ${total}`}
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {severities.map(([key, label, dot]) => (
                  <li key={key} className="rounded-2xl border border-line bg-surface p-5 text-center">
                    <span className={`mx-auto block h-2.5 w-2.5 rounded-full ${dot}`} aria-hidden="true" />
                    <span className="mt-2 block text-3xl font-extrabold text-brand-deep">
                      {isTemplate ? "[#]" : item.bugs![key]}
                    </span>
                    <span className="text-sm font-semibold text-muted">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {item.result ? (
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">Result</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-700">{item.result}</p>
            </div>
          ) : null}

          {item.quote ? (
            <figure className="rounded-2xl border-l-4 border-brand bg-surface p-6">
              <blockquote className="text-xl leading-relaxed text-slate-800">&ldquo;{item.quote.text}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-bold text-slate-900">{item.quote.name}</span>
                <span className="text-muted">, {item.quote.role}</span>
              </figcaption>
            </figure>
          ) : null}

          {item.services.length > 0 ? (
            <p className="text-sm text-muted">
              Services:{" "}
              {item.services.map((s, i) => (
                <span key={s.href + s.label}>
                  {i > 0 ? ", " : ""}
                  <Link href={s.href} className="font-semibold text-brand hover:text-brand-deep">{s.label}</Link>
                </span>
              ))}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-semibold text-slate-900">Want the same for your product?</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={auditHref(`case-study-${slug}`)} className="inline-flex justify-center rounded-xl bg-brand px-5 py-3 font-bold text-white hover:bg-brand-deep">
                Get a free QA audit
              </Link>
              <Link href={trialHref(`case-study-${slug}`)} className="inline-flex justify-center rounded-xl border border-brand/30 px-5 py-3 font-bold text-brand-deep hover:bg-brand-soft">
                Start 1-week trial ($449)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
