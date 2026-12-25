import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ORG_ID, SITE_NAME, SITE_URL } from "@/lib/site";
import { allRoles, ROLES_PATH, roleFaqs, roleGroups, roleHref } from "@/lib/roles";

export const metadata: Metadata = withSocial({
  title: { absolute: "Hire Remote Support & Sales Agents | From $449/mo" },
  description:
    "Hire trained remote support agents, SDRs, appointment setters and VAs by role. From $449/mo, month-to-month. Get a quote within 24 hours.",
  keywords: [
    ...allRoles.map((role) => role.searchName),
    "hire remote agents",
    "outsourced staff Pakistan",
    "BPO services USA UK",
  ],
  alternates: { canonical: ROLES_PATH },
  openGraph: {
    title: `Hire Remote Agents by Role | ${SITE_NAME}`,
    description:
      "Support, CSM, collections, SDR, marketing, MIS, QA, and developers — part-time from $449/mo.",
    url: `${SITE_URL}${ROLES_PATH}`,
  },
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Remote agents by role",
      provider: { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL },
      url: `${SITE_URL}${ROLES_PATH}`,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Remote roles",
        itemListElement: allRoles.map((role) => ({
          "@type": "Offer",
          name: role.title,
          description: role.summary,
          price: role.fullTime.replace(/[^0-9]/g, ""),
          priceCurrency: "USD",
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: roleFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function HireRemoteAgentsPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: "/hire-remote-agents",
          name: "Hire remote agents",
          description: String(metadata.description ?? ""),
          type: "WebPage",
          crumbs: [{ name: "Hire remote agents", path: "/hire-remote-agents" }],
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-line bg-[#07111f] py-16 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_12%_18%,rgba(37,99,235,0.38),transparent_55%)]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-sky-300">Hire by role</p>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
            Hire trained remote agents — support, CSM, collections, sales, MIS
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            Pick the role you need. We provide a trained agent who works in your tools and your
            business hours, with AI tools to work faster and a weekly report you can read in two minutes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#roles"
              className="inline-flex rounded-full bg-brand px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-bright"
            >
              See roles & prices
            </Link>
            <Link
              href={roleHref("custom-team", "roles-hero")}
              className="inline-flex rounded-full border border-white/25 bg-white/5 px-6 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              Build a custom team
            </Link>
          </div>
          <p className="mt-6 text-sm font-semibold text-slate-300">
            Every role part-time from $449/mo · Full-time from $899/mo · Risk-free first week · Month-to-month
          </p>
        </div>
      </section>

      <section id="roles" className="scroll-mt-24 bg-surface py-16 sm:py-20" aria-labelledby="roles-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2
            id="roles-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
          >
            Roles & prices
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            Part-time (~15–20 hours a week) starts at $449/month for every role. Full-time
            (~40 hours a week) prices are below.
          </p>
          {roleGroups.map((group) => (
            <div key={group.id} className="mt-12">
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-slate-900">
                {group.title}
              </h3>
              <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.roles.map((role) => (
                  <li key={role.id} id={role.id} className="h-full scroll-mt-24">
                    <Reveal className="h-full">
                      <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10">
                        <h4 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                          {role.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{role.summary}</p>
                        <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span>
                            <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-brand-deep">
                              $449
                            </span>
                            <span className="text-xs text-muted"> /mo part-time</span>
                          </span>
                          <span>
                            <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-brand-deep">
                              {role.fullTime}
                            </span>
                            <span className="text-xs text-muted"> /mo full-time</span>
                          </span>
                        </p>
                        <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-700">
                          {role.tasks.map((task) => (
                            <li key={task} className="flex gap-2">
                              <span className="text-brand" aria-hidden="true">✓</span>
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 text-xs text-muted">Tools: {role.tools}</p>
                        {role.note ? (
                          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
                            {role.note}
                          </p>
                        ) : null}
                        <Link
                          href={roleHref(role.id)}
                          className="mt-5 inline-flex items-center justify-center rounded-xl border border-brand/30 bg-white px-4 py-3 text-sm font-bold text-brand-deep transition hover:bg-brand-soft"
                        >
                          Hire a {role.title.split(" (")[0]}
                        </Link>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white py-16 sm:py-20" aria-labelledby="roles-faq-heading">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2
            id="roles-faq-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
          >
            Questions
          </h2>
          <ul className="mt-8 space-y-4">
            {roleFaqs.map((item) => (
              <li key={item.question}>
                <details className="rounded-2xl border border-line bg-white open:border-brand/30">
                  <summary className="cursor-pointer list-none px-5 py-4 font-[family-name:var(--font-display)] text-base font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                    {item.question}
                  </summary>
                  <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">{item.answer}</p>
                </details>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            Prefer AI + human packages?{" "}
            <Link href="/ai-support-sales" className="font-semibold text-brand hover:text-brand-deep">
              See support & sales plans →
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-brand-deep py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <p className="max-w-xl text-lg text-blue-100">
            Tell us which role you need and your working hours. We reply within 24 hours with a plan
            and a start date.
          </p>
          <Link
            href={roleHref("custom-team", "roles-footer")}
            className="rounded-xl bg-white px-6 py-3 font-bold text-brand-deep transition hover:bg-brand-soft"
          >
            Hire a remote agent
          </Link>
        </div>
      </section>
    </main>
  );
}
