import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { webPageNode } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { CapabilityExplorer } from "@/components/capability-explorer";
import {
  AuditSamplePreview,
  CaseStudiesSection,
} from "@/components/case-studies";
import { FaqCta, FaqList } from "@/components/faq-list";
import { TrustSignals } from "@/components/founders";
import { HeroHeadline } from "@/components/hero-headline";
import { HeroVisual } from "@/components/hero-visual";
import { PackageGrid } from "@/components/package-grid";
import { Reveal } from "@/components/reveal";
import { ReviewsCarousel } from "@/components/reviews-carousel";
import { StickyCta } from "@/components/sticky-cta";
import { AiServiceBanner } from "@/components/ai-service-banner";
import { SupportSalesBanner } from "@/components/support-sales-banner";
import { Pillars } from "@/components/pillars";
import { StarterPlans } from "@/components/starter-plans";
import { NeedChooser, QaPlainSpeak } from "@/components/client-guide";
import { ExpertiseSwitcher } from "@/components/expertise-switcher";
import { ServiceTiles } from "@/components/service-tiles";
import {
  auditSteps,
  coverageStats,
  engagementSteps,
  industries,
  outcomePillars,
  workflowTools,
  engagementModels,
  serviceTiles,
} from "@/lib/home-content";
import { auditHref, consultHref, FREE_QA_AUDIT_LABEL } from "@/lib/cta";
import { clientNeeds, needContactHref } from "@/lib/client-guide";
import { faqs } from "@/lib/faq";
import { SITE_EMAIL, SITE_NAME, SITE_TITLE } from "@/lib/site";
import {
  cityMarkets,
  countryMarkets,
  marketLanguageAlternates,
  outsourcedQa,
  qaAgency,
} from "@/lib/markets";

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
              We <strong className="text-white">test</strong> software,{" "}
              <strong className="text-white">build</strong> AI chatbots, agents,
              websites and apps, and <strong className="text-white">run</strong>{" "}
              AI + human support and sales teams. Every launch is checked by our
              own QA team. Simple plans, fixed prices.
            </p>
            <div className="animate-fade-up delay-300 mt-6 flex w-full max-w-md flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap">
              <Link
                href={consultHref("home-hero")}
                className="animate-cta-pulse inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-bright sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                Free consultation
              </Link>
              <Link
                href="#what-we-do"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                See all services
              </Link>
            </div>

            <div className="animate-fade-up delay-300 mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-6">
              <span className="text-xs font-semibold text-slate-200 sm:text-sm">
                QA from $449/mo · Chatbots from $99/mo · Risk-free first week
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
                href="/ai-support-sales"
                className="text-xs font-bold text-sky-200 transition hover:text-white sm:text-sm"
              >
                New: AI support & sales teams →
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
                One remote team for whatever your product needs — pick one, or
                combine them and save 10%.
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

      <section
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="need-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="need-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                What do you need help with?
              </h2>
              <p className="mt-4 text-lg text-muted">
                Shopify store, SaaS app, Cypress suite, support inbox, or sales
                pipeline — pick the closest match. Each card says what you want done and what you
                get. We reply in 24 hours.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <NeedChooser
              needs={clientNeeds.map((need) => ({
                ...need,
                href: needContactHref(need, "home-need"),
              }))}
            />
          </Reveal>
        </div>
      </section>

      <section
        id="impact"
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="impact-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="impact-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Senior help without hiring delay
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Clear offers. Fast replies. A senior team — not a bloated
                bench.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {coverageStats.map((stat, index) => (
              <li key={stat.label}>
                <Reveal delayMs={index * 80}>
                  <article className="h-full border-l-2 border-brand/30 pl-5">
                    <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-brand">
                      {stat.value}
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                      {stat.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {stat.detail}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-line bg-gradient-to-b from-background to-white py-14 sm:py-20"
        aria-labelledby="services-preview-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="services-preview-heading"
                  className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
                >
                  Our services
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">
                  QA testing below — plus AI testing, AI & software development,
                  and AI + human support and sales teams.
                </p>
              </div>
              <Link
                href="/services"
                className="text-sm font-bold text-brand hover:text-brand-deep"
              >
                All services →
              </Link>
            </div>
          </Reveal>
          <Reveal>
            <ServiceTiles tiles={serviceTiles} />
          </Reveal>
          <Reveal className="mt-12">
            <AiServiceBanner source="home-services" />
          </Reveal>
          <Reveal className="mt-6">
            <SupportSalesBanner source="home-services" />
          </Reveal>
        </div>
      </section>

      <section
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="packages-preview-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2
                id="packages-preview-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                QA monthly plans
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Part-time from $449, full-time from $999. Risk-free first
                week, month-to-month — no long contracts.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <PackageGrid />
          </Reveal>
          <p className="mt-10 text-center text-sm text-muted">
            Shipping a chatbot or RAG feature? AI testing stays separate —{" "}
            <Link
              href="/pricing#ai-testing"
              className="font-semibold text-brand hover:text-brand-deep"
            >
              see AI testing options
            </Link>{" "}
            or{" "}
            <Link
              href="/ai"
              className="font-semibold text-brand hover:text-brand-deep"
            >
              explore the AI lane
            </Link>
            .
          </p>
        </div>
      </section>

      <CaseStudiesSection />

      <section
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="engagement-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="engagement-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                How we run with your team
              </h2>
              <p className="mt-4 text-lg text-muted">
                Simple from the first call — and transparent every week.
              </p>
            </div>
          </Reveal>
          <ol className="mt-12 grid gap-8 md:grid-cols-2">
            {engagementSteps.map((item, index) => (
              <li key={item.step}>
                <Reveal delayMs={index * 70}>
                  <div className="flex gap-4">
                    <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-brand/30">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-muted">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ReviewsCarousel />

      <AuditSamplePreview source="home-audit-sample" />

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
              {FREE_QA_AUDIT_LABEL}
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="plain-speak-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="plain-speak-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Not a QA person? Start here.
              </h2>
              <p className="mt-4 text-lg text-muted">
                Tell us what you built. We translate it into a test plan and a
                package. You never have to say “SQA” out loud.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <QaPlainSpeak />
          </Reveal>
        </div>
      </section>

      <section
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="expertise-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="expertise-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Tools we use. Products we know.
              </h2>
              <p className="mt-4 text-lg text-muted">
                The stack that shows up in your repo — and the product types we
                actually test. Not a 20-industry logo wall.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-10" delayMs={80}>
            <ExpertiseSwitcher />
          </Reveal>
        </div>
      </section>

      <section
        className="border-t border-line bg-gradient-to-b from-sky-50/80 to-white py-14 sm:py-20"
        aria-labelledby="capabilities-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="capabilities-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Validation for demanding releases
              </h2>
              <p className="mt-4 text-lg text-muted">
                Explore the lanes we cover — then pick the retainer depth that
                matches your roadmap.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-12" delayMs={100}>
            <CapabilityExplorer />
          </Reveal>
        </div>
      </section>

      <section
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="models-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2
                id="models-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Three ways to work with us
              </h2>
              <p className="mt-4 text-lg text-muted">
                Monthly plans, fixed-price projects, or a dedicated team. No
                long contracts.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {engagementModels.map((model, index) => (
              <li key={model.title}>
                <Reveal delayMs={index * 70}>
                  <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                      {model.title}
                    </h3>
                    <p className="mt-3 flex-1 text-muted">{model.detail}</p>
                    <Link
                      href={model.href}
                      className="mt-5 inline-flex text-sm font-bold text-brand hover:text-brand-deep"
                    >
                      {model.cta} →
                    </Link>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-line bg-brand-deep py-14 sm:py-20"
        aria-labelledby="outcomes-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="outcomes-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Built to help you move faster
              </h2>
              <p className="mt-4 text-lg text-blue-100">
                Flexibility without overhead. Confidence without second-guessing.
                Visibility from kickoff to release.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2">
            {outcomePillars.map((item, index) => (
              <li key={item.title}>
                <Reveal delayMs={index * 70}>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-blue-100">{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-line bg-white py-14 sm:py-20"
        aria-labelledby="workflows-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="workflows-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Fits the tools you already use
              </h2>
              <p className="mt-4 text-lg text-muted">
                We plug into your issue tracker, chat, and CI — so QA doesn&apos;t
                live in a side channel.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 flex flex-wrap gap-3">
            {workflowTools.map((tool, index) => (
              <li key={tool.name}>
                <Reveal delayMs={index * 40}>
                  <div className="flex items-center gap-3 rounded-full border border-brand/15 bg-sky-50/70 px-4 py-2.5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-white">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-[family-name:var(--font-display)] text-xs font-bold text-white">
                      {tool.mark}
                    </span>
                    <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-slate-900">
                      {tool.name}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-line bg-gradient-to-b from-sky-50/60 to-background py-14 sm:py-20"
        aria-labelledby="industries-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="industries-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Built for product teams shipping weekly
              </h2>
              <p className="mt-4 text-lg text-muted">
                Same retainer model — tailored risk focus by product type.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2">
            {industries.map((item, index) => (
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

      <section
        className="border-t border-line bg-surface py-14 sm:py-20"
        aria-labelledby="markets-heading"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <h2
                id="markets-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
              >
                Remote QA for product teams shipping weekly
              </h2>
              <p className="mt-4 text-lg text-muted">
                USA-first retainers, plus UK, Canada, Australia, and Europe —
                USD pricing, English reporting, Slack/Jira, and follow-the-sun
                verification.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <li>
              <Reveal>
                <article className="h-full border-t border-brand/25 pt-5">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {qaAgency.navLabel}
                  </h3>
                  <p className="mt-2 text-muted">{qaAgency.navDescription}</p>
                  <Link
                    href={qaAgency.path}
                    className="mt-4 inline-flex text-sm font-bold text-brand hover:text-brand-deep"
                  >
                    About our QA agency →
                  </Link>
                </article>
              </Reveal>
            </li>
            {countryMarkets().map((market, index) => (
              <li key={market.path}>
                <Reveal delayMs={(index + 1) * 60}>
                  <article className="h-full border-t border-brand/25 pt-5">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                      {market.navLabel}
                    </h3>
                    <p className="mt-2 text-muted">{market.navDescription}</p>
                    <Link
                      href={market.path}
                      className="mt-4 inline-flex text-sm font-bold text-brand hover:text-brand-deep"
                    >
                      {market.eyebrow} QA services →
                    </Link>
                  </article>
                </Reveal>
              </li>
            ))}
            <li>
              <Reveal delayMs={180}>
                <article className="h-full border-t border-brand/25 pt-5">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                    {outsourcedQa.navLabel}
                  </h3>
                  <p className="mt-2 text-muted">{outsourcedQa.navDescription}</p>
                  <Link
                    href={outsourcedQa.path}
                    className="mt-4 inline-flex text-sm font-bold text-brand hover:text-brand-deep"
                  >
                    How outsourced QA works →
                  </Link>
                </article>
              </Reveal>
            </li>
          </ul>
          <Reveal>
            <div className="mt-12 rounded-2xl border border-line bg-white px-5 py-6 sm:px-8">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand">
                Top cities — USA · UK · Canada
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                {cityMarkets().map((city) => (
                  <li key={city.path}>
                    <Link
                      href={city.path}
                      className="text-brand hover:text-brand-deep"
                    >
                      {city.eyebrow} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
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
              Need QA this sprint?
            </h2>
            <p className="mt-3 text-lg text-blue-100">
              Book a free audit today. We&apos;ll tell you exactly what to test
              before your next release. Or email{" "}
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
            {FREE_QA_AUDIT_LABEL}
          </Link>
        </div>
      </section>
    </main>
  );
}
