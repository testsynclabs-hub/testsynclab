import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import { AiServiceBanner } from "@/components/ai-service-banner";
import { Pillars } from "@/components/pillars";
import { SupportSalesBanner } from "@/components/support-sales-banner";
import { CapabilityExplorer } from "@/components/capability-explorer";
import { Reveal } from "@/components/reveal";
import { capabilityAreas } from "@/lib/home-content";
import { auditHref, FREE_QA_AUDIT_LABEL } from "@/lib/cta";
import { services } from "@/lib/site";

export const metadata: Metadata = withSocial({
  title: "Services: QA, AI Chatbots & Support Teams",
  description:
    "QA and software testing (manual, API, Playwright, performance), AI chatbots and app development, plus AI + human support and sales teams. Plans from $449.",
  keywords: [
    "software testing services",
    "QA services",
    "manual testing services",
    "API testing services",
    "Playwright automation services",
    "performance testing services",
    "AI chatbot development",
    "customer support outsourcing",
    "AI/ML engineer hiring",
  ],
  alternates: { canonical: "/services" },
});

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: "/services",
          name: "TestSync Lab services",
          description: String(metadata.description ?? ""),
          type: "CollectionPage",
          crumbs: [{ name: "Services", path: "/services" }],
        })}
      />
      <section className="relative overflow-hidden border-b border-line py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-sky-50 to-blue-100" />
          <div className="absolute -right-16 top-10 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand">
            Test · Build · Run
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
            Our services — QA testing, AI & development, support & sales
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Software testing & QA services (manual, API, Playwright, and
            performance), AI chatbots and app development, and AI + human
            support and sales teams. Every service has a $449 starter plan.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            <Link href="/services/manual-testing" className="text-brand hover:text-brand-deep">
              Manual testing →
            </Link>
            <Link href="/services/api-testing" className="text-brand hover:text-brand-deep">
              API testing →
            </Link>
            <Link
              href="/services/playwright-automation"
              className="text-brand hover:text-brand-deep"
            >
              Playwright automation →
            </Link>
            <Link
              href="/services/performance-testing"
              className="text-brand hover:text-brand-deep"
            >
              Performance testing →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-14 sm:py-16" aria-labelledby="pillars-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2
            id="pillars-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
          >
            Everything we do
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            Pick one or combine them — bundles get 10% off. Software testing
            details are below.
          </p>
          <div className="mt-10">
            <Pillars />
          </div>
        </div>
      </section>

      <section
        className="border-b border-line bg-white py-16 sm:py-20"
        aria-labelledby="explore-heading"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2
              id="explore-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
            >
              Explore what we validate
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted">
              Interactive overview of the lanes behind every monthly package —
              pick depth, not noise.
            </p>
          </Reveal>
          <Reveal className="mt-10" delayMs={80}>
            <CapabilityExplorer />
          </Reveal>
        </div>
      </section>

      <section className="bg-gradient-to-b from-background to-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep">
              Core service lanes
            </h2>
            <p className="mt-3 max-w-2xl text-muted">
              The four retainable foundations — plus release and accessibility
              depth when your package includes them.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-10">
            {services.map((service, index) => (
              <Reveal key={service.slug} delayMs={index * 50}>
                <article
                  id={service.slug}
                  className="scroll-mt-28 border-t border-brand/20 pt-8"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {service.summary}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-slate-700">
                    {service.details}
                  </p>
                  <Link
                    href={
                      service.slug === "automation"
                        ? "/services/playwright-automation"
                        : service.slug === "performance"
                          ? "/services/performance-testing"
                          : `/services/${service.slug}`
                    }
                    className="mt-4 inline-flex text-sm font-bold text-brand hover:text-brand-deep"
                  >
                    Open {service.title} page →
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep">
              Also available inside retainers
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {capabilityAreas
              .filter(
                (area) =>
                  area.id === "release" || area.id === "accessibility",
              )
              .map((area, index) => (
                <li key={area.id}>
                  <Reveal delayMs={index * 60}>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-muted">{area.summary}</p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {area.points.map((point) => (
                        <li key={point}>• {point}</li>
                      ))}
                    </ul>
                  </Reveal>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <AiServiceBanner source="services-ai" />
          <div className="mt-6">
            <SupportSalesBanner source="services-support-sales" />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-brand-deep py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <p className="max-w-xl text-lg text-blue-100">
            Not sure which services you need? Start with a free QA audit — we
            map risk to the right package.
          </p>
          <Link
            href={auditHref("services-footer")}
            className="rounded-xl bg-white px-6 py-3 font-bold text-brand-deep transition hover:bg-brand-soft"
          >
            {FREE_QA_AUDIT_LABEL}
          </Link>
        </div>
      </section>
    </main>
  );
}
