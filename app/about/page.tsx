import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { TrustSignalsLight } from "@/components/founders";
import { ReviewsCarousel } from "@/components/reviews-carousel";
import { outcomePillars } from "@/lib/home-content";
import {
  AI_CONSULT_LABEL,
  aiHref,
  auditHref,
  FREE_QA_AUDIT_LABEL,
} from "@/lib/cta";
import { futureRoadmap, SITE_LINKEDIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = withSocial({
  title: "About TestSync Lab | QA, AI & Development Team",
  description:
    "About TestSync Lab — one remote team to test, build, and run your product: QA testing, AI chatbots and development, and AI + human support and sales teams.",
  keywords: [
    "About TestSync Lab",
    "TestSync Lab QA agency",
    "remote QA agency",
    "software testing company",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About TestSync Lab | QA, AI & Development Team",
    description:
      "One remote team to test, build, and run your product — QA, AI chatbots, development, support and sales.",
    url: "/about",
  },
});


export default function AboutPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: "/about",
          name: "About TestSync Lab",
          description: String(metadata.description ?? ""),
          type: "AboutPage",
          crumbs: [{ name: "About", path: "/about" }],
        })}
      />
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand">
            Test · Build · Run
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
            About {SITE_NAME}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            {SITE_NAME} is one remote team to test, build, and run your
            product — QA testing, AI chatbots and software development, and
            AI + human support and sales teams.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/portfolio"
              className="rounded-xl border border-brand/25 bg-white px-5 py-2.5 text-sm font-bold text-brand-deep hover:bg-brand-soft"
            >
              Portfolio →
            </Link>
            <Link
              href={auditHref("about-hero")}
              className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-deep"
            >
              {FREE_QA_AUDIT_LABEL}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
              Who we are
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {SITE_NAME} ({SITE_URL.replace("https://", "")}) started as a
              software testing team — and quality is still how we work. Today
              we test software, build AI chatbots, agents, websites, and apps,
              and run AI-assisted support and sales teams. Everything we build
              is checked by our own QA team before it reaches you.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We work remotely with startups and businesses in the USA, UK,
              Europe, Canada, Australia, UAE, and Saudi Arabia — month-to-month,
              with simple plans and fixed prices.
            </p>
            <a
              href={SITE_LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex font-semibold text-brand hover:text-brand-deep"
            >
              Follow us on LinkedIn →
            </a>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
                Where we work from
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                Our team is based in Lahore, Pakistan (PKT, UTC+5) and works
                fully remote. We don&apos;t claim an office in your country that
                we don&apos;t have. We match your working calendar instead: your
                weekends, your public holidays, your release days.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
                What the time difference gets you
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                For teams in the US and Canada, our morning is your night. You
                push a build at the end of your day, we test it while you sleep,
                and you wake up to bug reports with steps, severity, and
                screenshots. Teams in the UK, Europe, and the Gulf get several
                hours of live overlap for calls and quick questions.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
              How we engage
            </h2>
            <div className="mt-6">
              <TrustSignalsLight />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
            What we do
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Three simple services. Use one, or combine them and save 10%.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {futureRoadmap.map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-line bg-white p-4"
              >
                <p className="font-bold text-brand-deep">{item.title}</p>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
                <Link
                  href={item.href}
                  className="mt-3 inline-flex text-sm font-bold text-brand hover:text-brand-deep"
                >
                  Learn more →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-line bg-white py-16 sm:py-20"
        aria-labelledby="about-outcomes-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="about-outcomes-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep"
            >
              What we optimize for
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              The same principles that make enterprise testing partners useful —
              delivered as affordable monthly retainers, with AI when the
              roadmap needs it.
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {outcomePillars.map((item, index) => (
              <li key={item.title}>
                <Reveal delayMs={index * 60}>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted">{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ReviewsCarousel />

      <section className="border-t border-line bg-surface py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-lg text-muted">
            Want to see if we&apos;re a fit? Book a free QA audit — or talk AI.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={auditHref("about-footer")}
              className="rounded-xl bg-brand px-6 py-3 text-center font-bold text-white hover:bg-brand-deep"
            >
              {FREE_QA_AUDIT_LABEL}
            </Link>
            <Link
              href={aiHref("about-footer")}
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
