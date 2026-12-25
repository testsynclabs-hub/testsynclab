import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { webPageNode } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { ContactForm } from "@/components/contact-form";
import { TrustSignals } from "@/components/founders";
import { HeroHeadline } from "@/components/hero-headline";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { StickyCta } from "@/components/sticky-cta";
import { BookCallButton } from "@/components/book-call-button";
import { auditHref, trialHref } from "@/lib/cta";
import {
  homeAudiences,
  homeCaseStudies,
  homeFaqs,
  homeQaServices,
  homeSteps,
  homeTestimonials,
  SHOW_HOME_PROOF,
  TRIAL_HREF,
  TRIAL_LABEL,
} from "@/lib/home-qa";
import { packages } from "@/lib/packages";
import { SITE_EMAIL } from "@/lib/site";
import { marketLanguageAlternates } from "@/lib/markets";

const HOME_TITLE = "QA Testing for SaaS & Shopify Stores | TestSync Lab";
const HOME_DESCRIPTION =
  "Senior manual and automated QA testing for SaaS teams, Shopify stores and agencies. Free QA audit, 1-week trial for $449, then month to month.";

export const metadata: Metadata = withSocial({
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  keywords: [
    "QA testing services",
    "software testing company",
    "QA testing for SaaS",
    "Shopify testing",
    "ecommerce testing services",
    "outsourced QA",
    "white label QA",
    "Playwright testing company",
    "mobile app testing",
    "QA services USA",
  ],
  alternates: {
    canonical: "/",
    languages: { ...marketLanguageAlternates },
  },
  openGraph: {
    locale: "en_US",
    alternateLocale: ["en_GB", "en_CA", "en_AU"],
  },
}, { image: "/opengraph-image" });

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const qaPlans = packages.filter((p) =>
  ["starter", "basic", "growth", "scale"].includes(p.id),
);

const h2 =
  "font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl";

export default function HomePage() {
  const showProof =
    SHOW_HOME_PROOF && (homeCaseStudies.length > 0 || homeTestimonials.length > 0);

  return (
    <main className="flex-1 pb-24 md:pb-0">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...webPageNode({
            path: "/",
            name: HOME_TITLE,
            description: HOME_DESCRIPTION,
            withBreadcrumb: false,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <StickyCta />

      {/* 1. Hero */}
      <section
        className="relative flex min-h-[calc(100svh-4.5rem-5.25rem)] flex-col overflow-hidden bg-[#07111f] text-white md:min-h-[calc(100svh-4.5rem)]"
        aria-labelledby="hero-heading"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_12%_18%,rgba(37,99,235,0.38),transparent_55%),radial-gradient(ellipse_70%_50%_at_88%_12%,rgba(14,165,233,0.22),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(2,6,23,0.95),transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(148,163,184,0.28)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.28)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl flex-1 content-start items-center gap-6 px-5 pb-6 pt-10 sm:gap-8 sm:px-8 sm:pb-8 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:content-center lg:pt-16">
          <div className="max-w-2xl">
            <p className="animate-fade-up text-sm font-bold uppercase tracking-[0.16em] text-sky-300">
              QA testing company
            </p>
            <HeroHeadline />
            <p className="animate-fade-up delay-200 mt-3 max-w-xl text-base leading-relaxed text-slate-300 sm:mt-4 sm:text-lg lg:text-xl">
              Senior testers catch the bugs, broken checkouts and release
              blockers before your users do. Every bug comes with steps and
              video.
            </p>
            <div className="animate-fade-up delay-300 mt-6 flex w-full max-w-md flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap">
              <Link
                href={auditHref("home-hero")}
                className="animate-cta-pulse inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-bright sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                Get a free QA audit
              </Link>
              <Link
                href={trialHref("home-hero")}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                {TRIAL_LABEL}
              </Link>
            </div>
            <p className="animate-fade-up delay-300 mt-5 text-xs font-semibold text-slate-200 sm:mt-6 sm:text-sm">
              Real devices · Bug reports with video · Month to month ·{" "}
              <Link href={TRIAL_HREF} className="font-medium text-sky-300 hover:text-sky-200">
                How the trial works →
              </Link>
            </p>
          </div>

          <div className="animate-fade-in delay-200 relative hidden min-[900px]:block lg:justify-self-end">
            <HeroVisual />
          </div>
        </div>

        <div className="relative mx-auto mt-auto w-full max-w-6xl px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14">
          <TrustSignals />
        </div>
      </section>

      {/* 2. Who it's for */}
      <section
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="audience-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 id="audience-heading" className={h2}>
                Who we test for
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Teams that ship often and can&apos;t afford bugs reaching
                customers.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {homeAudiences.map((item, i) => (
              <li key={item.title}>
                <Reveal delayMs={i * 80} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 leading-relaxed text-slate-700">{item.detail}</p>
                    <Link
                      href={item.href}
                      className="mt-4 text-sm font-bold text-brand hover:text-brand-deep"
                    >
                      {item.linkLabel} →
                    </Link>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. QA services */}
      <section
        id="qa-services"
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="qa-services-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 id="qa-services-heading" className={h2}>
                QA services
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Manual and automated testing for web, mobile, e-commerce and AI
                products.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeQaServices.map((item, i) => (
              <li key={item.title}>
                <Reveal delayMs={i * 60} className="h-full">
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md hover:shadow-brand/10"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900 group-hover:text-brand">
                        {item.title}
                      </span>
                      {"price" in item ? (
                        <span className="shrink-0 text-lg font-bold text-brand-deep">{item.price}</span>
                      ) : null}
                    </span>
                    <span className="mt-2 leading-relaxed text-slate-700">{item.detail}</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm font-semibold">
            <Link href="/services" className="text-brand hover:text-brand-deep">
              See all QA services →
            </Link>
          </p>
        </div>
      </section>

      {/* 4. How it works */}
      <section
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="how-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2 id="how-heading" className={h2}>
                How it works
              </h2>
              <p className="mt-4 text-lg text-muted">
                From first message to tested release, without a long contract.
              </p>
            </div>
          </Reveal>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {homeSteps.map((item, index) => (
              <li key={item.title}>
                <Reveal delayMs={index * 80}>
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-brand">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted">{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href={auditHref("home-steps")}
              className="inline-flex justify-center rounded-xl bg-brand px-6 py-3.5 font-bold text-white transition hover:bg-brand-deep"
            >
              Get a free QA audit
            </Link>
            <Link
              href={trialHref("home-steps")}
              className="inline-flex justify-center rounded-xl border border-brand/30 px-6 py-3.5 font-bold text-brand-deep transition hover:bg-brand-soft"
            >
              {TRIAL_LABEL}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 5. Pricing preview (QA only) */}
      <section
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="pricing-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 id="pricing-heading" className={h2}>
                QA plans, month to month
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Start with a $449 trial week, then pick a plan. Cancel any month.
              </p>
            </div>
          </Reveal>
          <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
            {qaPlans.map((plan) => (
              <li
                key={plan.id}
                className="w-[78%] shrink-0 snap-start sm:w-auto"
              >
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6">
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                    {plan.name}
                  </p>
                  <p className="mt-2">
                    <span className="text-3xl font-extrabold text-brand-deep">{plan.priceLabel}</span>
                    <span className="text-sm text-muted"> /mo</span>
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{plan.youGet}</p>
                  <Link
                    href={plan.ctaHref.replace("pricing-card", "home-pricing")}
                    className="mt-5 inline-flex justify-center rounded-lg border border-brand/30 px-4 py-2.5 text-sm font-bold text-brand-deep transition hover:bg-brand-soft"
                  >
                    Choose {plan.name}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm font-semibold">
            <Link href="/pricing" className="text-brand hover:text-brand-deep">
              See full pricing and what each plan includes →
            </Link>
          </p>
        </div>
      </section>

      {/* 6. Case studies & testimonials: hidden until real ones exist (lib/home-qa.ts) */}
      {showProof ? (
        <section
          className="border-t border-line bg-white py-14 sm:py-20"
          aria-labelledby="proof-heading"
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <h2 id="proof-heading" className={h2}>
              What clients say
            </h2>
            {homeCaseStudies.length > 0 ? (
              <ul className="mt-10 grid gap-5 md:grid-cols-3">
                {homeCaseStudies.map((c) => (
                  <li key={c.client + c.work} className="rounded-2xl border border-line bg-surface p-6">
                    <p className="text-sm font-bold uppercase tracking-wide text-brand">{c.client}</p>
                    <p className="mt-2 font-semibold text-slate-900">{c.work}</p>
                    <p className="mt-2 text-slate-700">{c.result}</p>
                    {c.href ? (
                      <Link href={c.href} className="mt-3 inline-block text-sm font-bold text-brand">
                        Read more →
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
            {homeTestimonials.length > 0 ? (
              <ul className="mt-10 grid gap-5 lg:grid-cols-3">
                {homeTestimonials.map((t) => (
                  <li
                    key={t.name}
                    className="flex flex-col rounded-2xl border border-line bg-surface p-6 sm:p-7"
                  >
                    <blockquote className="flex-1 text-base leading-relaxed text-slate-800">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <p className="mt-5 border-t border-line pt-4 text-sm font-bold text-slate-900">
                      {t.name}
                    </p>
                    {t.context ? <p className="text-sm text-muted">{t.context}</p> : null}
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
            ) : null}
          </div>
        </section>
      ) : null}

      {/* 7. White-label QA for agencies */}
      <section
        className="border-t border-line bg-brand-deep py-14 text-white sm:py-20"
        aria-labelledby="agency-heading"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">For agencies</p>
            <h2
              id="agency-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              We test, you deliver under your brand
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-100">
              Send us a client build before handover. We test it on real
              devices and send a bug list in your format, under your name.
              Project by project, no retainer, and we never contact your client.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="/white-label-qa"
              className="inline-flex justify-center rounded-xl bg-white px-6 py-3.5 font-bold text-brand-deep transition hover:bg-brand-soft"
            >
              How white-label QA works
            </Link>
            <Link
              href={auditHref("home-agency")}
              className="inline-flex justify-center rounded-xl border border-white/30 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              Talk about your next project
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="faq-heading" className={h2}>
                FAQ
              </h2>
              <Link href="/faq" className="text-sm font-bold text-brand hover:text-brand-deep">
                View all FAQs →
              </Link>
            </div>
          </Reveal>
          <ul className="mt-10 space-y-4">
            {homeFaqs.map((item) => (
              <li key={item.question}>
                <details className="group rounded-2xl border border-line bg-white open:border-brand/30 open:shadow-md open:shadow-brand/10">
                  <summary className="cursor-pointer list-none px-5 py-4 font-[family-name:var(--font-display)] text-base font-bold text-slate-900 sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-4">
                      <span>{item.question}</span>
                      <span className="text-brand transition group-open:rotate-45" aria-hidden="true">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="px-5 pb-5 leading-relaxed text-slate-700 sm:px-6">{item.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Final CTA: free QA audit form */}
      <section
        id="free-qa-audit"
        className="w-full border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="audit-form-heading"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 id="audit-form-heading" className={h2}>
              Get your free QA audit
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Tell us what you&apos;re building and when it ships. We reply
              within 24 hours with the main risks, what we&apos;d test first and
              a fixed price.
            </p>
            <p className="mt-4 text-muted">
              Prefer email? Write to{" "}
              <a href={`mailto:${SITE_EMAIL}`} className="font-semibold text-brand hover:text-brand-deep">
                {SITE_EMAIL}
              </a>
              .
            </p>
            <p className="mt-6 text-sm font-semibold">
              <Link href="/sample-bug-report" className="text-brand hover:text-brand-deep">
                See a sample bug report →
              </Link>
            </p>
            <div className="mt-6 max-w-xs">
              <BookCallButton source="home-form" label="Or book a 15-minute call" />
            </div>
          </div>
          <div>
            <ContactForm plan="audit" source="home-form" />
          </div>
        </div>
      </section>
    </main>
  );
}
