import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { webPageNode } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { AuditSamplePreview } from "@/components/case-studies";
import { FaqCta, FaqList } from "@/components/faq-list";
import { TrustSignals } from "@/components/founders";
import { HeroHeadline } from "@/components/hero-headline";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { StickyCta } from "@/components/sticky-cta";
import { Pillars } from "@/components/pillars";
import { ReviewsCarousel } from "@/components/reviews-carousel";
import { StarterPlans } from "@/components/starter-plans";
import { auditSteps } from "@/lib/home-content";
import { auditHref, consultHref } from "@/lib/cta";
import { faqs } from "@/lib/faq";
import { SITE_EMAIL, SITE_NAME, SITE_TITLE } from "@/lib/site";
import { marketLanguageAlternates } from "@/lib/markets";

export const metadata: Metadata = withSocial({
  title: { absolute: SITE_TITLE },
  description:
    "QA testing, AI chatbots, websites & apps, and remote support and sales teams for the USA, UK, Europe, UAE & Saudi. Starter plans from $449/mo.",
  keywords: [
    "remote QA agency USA",
    "QA services UK",
    "QA services Canada",
    "outsourced QA New York",
    "QA testing London",
    "QA services Toronto",
    "Playwright testing company",
    "software testing services",
    "AI customer support outsourcing",
    "QA services UAE",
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
  mainEntity: faqs.slice(0, 6).map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <main className="flex-1 pb-24 md:pb-0">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...webPageNode({
            path: "/",
            name: SITE_TITLE,
            description: String(metadata.description ?? ""),
            withBreadcrumb: false,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <StickyCta />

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
            <p className="animate-fade-up font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-[3.4rem]">
              {SITE_NAME}
            </p>
            <HeroHeadline />
            <p className="animate-fade-up delay-200 mt-3 max-w-xl text-base leading-relaxed text-slate-300 sm:mt-4 sm:text-lg lg:text-xl">
              Senior testers check your app or website on real devices before
              your users do, with clear bug reports and video for every issue.
              Start with a one-week test for <strong className="text-white">$449</strong>,
              then keep us month to month. We also run support and sales teams
              and build AI chatbots.
            </p>
            <div className="animate-fade-up delay-300 mt-6 flex w-full max-w-md flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap">
              <Link
                href={consultHref("home-hero")}
                className="animate-cta-pulse inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-bright sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                Get a free quote in 24 hours
              </Link>
              <Link
                href="#what-we-do"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                See services &amp; prices
              </Link>
            </div>

            <div className="animate-fade-up delay-300 mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-6">
              <span className="text-xs font-semibold text-slate-200 sm:text-sm">
                QA from $449/mo · Risk-free first week · Quote in 24 hours
              </span>
              <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden />
              <Link
                href="/pricing"
                className="text-xs font-medium text-sky-300 transition hover:text-sky-200 sm:text-sm"
              >
                Fixed monthly packages →
              </Link>
              <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden />
              <Link
                href="/qa-release-check"
                className="text-xs font-medium text-sky-300 transition hover:text-sky-200 sm:text-sm"
              >
                1-week QA check, $449 fixed →
              </Link>
              <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden />
              <Link
                href="/app-launch-testing"
                className="text-xs font-bold text-sky-200 transition hover:text-white sm:text-sm"
              >
                Launching an app? Fixed-price testing →
              </Link>
            </div>
          </div>

          <div className="animate-fade-in delay-200 relative hidden min-[900px]:block lg:justify-self-end">
            <HeroVisual />
          </div>
        </div>

        <div className="relative mx-auto mt-auto w-full max-w-6xl px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14">
          <TrustSignals />
        </div>
      </section>

      <section
        id="what-we-do"
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="what-we-do-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="what-we-do-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Test. Build. Run.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Most teams start with testing. Add support, sales or AI when you
                need them, with the same team.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-12">
            <Pillars />
          </Reveal>
        </div>
      </section>

      <section
        id="starter-plans"
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="starter-plans-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="starter-plans-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Start small — every service from $449
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Pick a starter plan, try it risk-free for a week, and grow when
                it works. No long contracts.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-12">
            <StarterPlans />
          </Reveal>
          <p className="mt-8 text-center text-sm font-semibold text-muted">
            Need a specific role — support agent, CSM, collections, SDR, MIS?{" "}
            <Link href="/hire-remote-agents" className="text-brand hover:text-brand-deep">
              Hire remote agents by role →
            </Link>
          </p>
        </div>
      </section>

      <AuditSamplePreview source="home-audit-sample" />

      <ReviewsCarousel />

      <section
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="audit-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="audit-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Free QA audit in 3 steps
              </h2>
              <p className="mt-4 text-lg text-muted">
                Low-friction path from first message to first test cycle.
              </p>
            </div>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {auditSteps.map((item, index) => (
              <li key={item.step}>
                <Reveal delayMs={index * 80}>
                  <p className="font-[family-name:var(--font-display)] text-sm font-bold text-brand">
                    Step {item.step}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted">{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal className="mt-10">
            <Link
              href={auditHref("home-audit-steps")}
              className="inline-flex rounded-xl bg-brand px-6 py-3.5 font-bold text-white transition hover:bg-brand-deep"
            >
              Get a free quote in 24 hours
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="faq-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                FAQ
              </h2>
              <Link
                href="/faq"
                className="text-sm font-bold text-brand hover:text-brand-deep"
              >
                View all FAQs →
              </Link>
            </div>
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqList showCategories={false} limit={6} />
            <FaqCta />
          </div>
        </div>
      </section>

      <section className="w-full border-t border-line bg-brand-deep py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Launching soon? Get your free quote.
            </h2>
            <p className="mt-3 text-lg text-blue-100">
              Tell us what you&apos;re building and when it goes live. We reply
              within 24 hours with a fixed price and a test plan. Or email{" "}
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {SITE_EMAIL}
              </a>
              .
            </p>
          </div>
          <Link
            href={auditHref("home-footer")}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-brand-deep transition duration-200 hover:bg-brand-soft"
          >
            Get a free quote in 24 hours
          </Link>
        </div>
      </section>
    </main>
  );
}
