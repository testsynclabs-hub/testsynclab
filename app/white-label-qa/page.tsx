import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { auditHref, trialHref } from "@/lib/cta";

const PATH = "/white-label-qa";
const TITLE = "White-Label QA Testing for Agencies";
const DESCRIPTION =
  "White-label QA for web, mobile and Shopify agencies. We test your client builds before handover and report bugs in your format, under your brand. Project by project, no retainer.";

export const metadata: Metadata = withSocial({
  title: { absolute: `${TITLE} | TestSync Lab` },
  description: DESCRIPTION,
  keywords: [
    "white label QA",
    "white label software testing",
    "QA for agencies",
    "outsourced QA for agencies",
    "white label app testing",
    "Shopify agency QA",
  ],
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
});

const points = [
  {
    title: "Your brand, not ours",
    detail:
      "Bug reports go out in your template, with your logo or none at all. We never contact your client unless you ask us to.",
  },
  {
    title: "Project by project",
    detail:
      "Send a build when a project is close to handover. No retainer, no minimum. Many agencies use a one-day Bug Bash ($499) per project.",
  },
  {
    title: "Real devices, real bugs",
    detail:
      "iPhones, Android phones and desktop browsers. Every bug with steps, expected vs actual, device details and a screen recording.",
  },
  {
    title: "Fits your workflow",
    detail:
      "We log bugs in your Jira, Linear, ClickUp, Trello or a shared sheet, and join your Slack channel for the project.",
  },
  {
    title: "Web, mobile and Shopify",
    detail:
      "Websites, web apps, iOS and Android apps, Shopify and WooCommerce stores, including checkout and payment flows.",
  },
];

const confidentiality = [
  "We sign your NDA (or ours) before we see a build, a brief or a client name.",
  "We never contact your client, never mention TestSync Lab to them, and never list them as our client.",
  "Reports, bug tickets and emails use your template, your terminology and your sender name if you want.",
  "We use test accounts and staging links only. No production customer data unless you agree it in writing.",
  "Access is removed when the project ends, and project files are deleted on request.",
  "The same testers stay on your projects, so fewer people see your work and they learn your standards.",
];

const pricing = [
  {
    name: "Per project",
    price: "$499",
    note: "Bug Bash, one day",
    detail:
      "A small team tests one client app or site for a full day on real devices. Every bug with steps and video within 48 hours. Larger builds get a fixed quote before we start.",
    href: "/bug-bash-testing",
    cta: "How a Bug Bash works",
  },
  {
    name: "Monthly",
    price: "from $449",
    note: "per month",
    detail:
      "A tester for your agency's projects every week: about 15 hours a week for $449, or full-time (about 40 hours a week) from $999. Month to month, cancel anytime.",
    href: "/pricing",
    cta: "See monthly plans",
  },
];

const steps = [
  "You send the build, a short brief and the flows the client cares about.",
  "We confirm scope and price, usually the same day.",
  "We test and log bugs where your team works, critical ones the same day.",
  "Your developers fix, we retest, and you hand over a clean project.",
];

const faqs = [
  {
    q: "How much does white-label QA cost?",
    a: "A one-day Bug Bash is $499 per project. For larger builds we quote a fixed price before we start. Agencies with steady work can also keep a tester monthly from $449/mo.",
  },
  {
    q: "Will our client know you tested the project?",
    a: "Only if you tell them. Reports use your template and we never contact your client directly.",
  },
  {
    q: "How quickly can you start on a project?",
    a: "Usually within 1 to 3 business days of getting the build. Tell us your handover date and we'll plan around it.",
  },
];

export default function WhiteLabelQaPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          crumbs: [{ name: "For agencies", path: PATH }],
        })}
      />

      <section className="border-b border-line bg-gradient-to-br from-brand-deep via-brand to-brand-bright py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-blue-100">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2 text-blue-200">/</span>
            <span>For agencies</span>
          </nav>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-sky-200">White-label QA</p>
          <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
            We test, you deliver under your brand
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            Most agencies don&apos;t need a full-time tester, but every project
            still needs testing before the client sees it. Send us the build, we
            find the bugs, and you hand over a clean project.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={auditHref("white-label-hero")}
              className="inline-flex justify-center rounded-full bg-white px-7 py-3.5 font-bold text-brand-deep transition hover:bg-brand-soft"
            >
              Get a free QA audit
            </Link>
            <Link
              href="/bug-bash-testing"
              className="inline-flex justify-center rounded-full border border-white/40 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              Book a Bug Bash ($499)
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20" aria-labelledby="wl-points">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="wl-points" className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            How it works for agencies
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {points.map((p) => (
              <li key={p.title} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{p.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-brand-deep py-14 text-white sm:py-20" aria-labelledby="wl-nda">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="wl-nda" className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl">
            NDA and confidentiality
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-blue-100">
            Your client relationship stays yours. This is how we keep it that way.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {confidentiality.map((c) => (
              <li key={c} className="flex gap-3 rounded-2xl border border-white/15 bg-white/5 p-5">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-sky-300" aria-hidden="true" />
                <span className="leading-relaxed text-blue-50">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white py-14 sm:py-20" aria-labelledby="wl-pricing">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="wl-pricing" className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            Simple pricing
          </h2>
          <p className="mt-3 max-w-2xl text-muted">Pay per project, or keep a tester on your agency&apos;s work every month.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {pricing.map((p) => (
              <li key={p.name} className="flex flex-col rounded-2xl border border-line bg-surface p-6">
                <p className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">{p.name}</p>
                <p className="mt-2">
                  <span className="text-3xl font-extrabold text-brand-deep">{p.price}</span>
                  <span className="ml-2 text-sm text-muted">{p.note}</span>
                </p>
                <p className="mt-3 flex-1 leading-relaxed text-slate-700">{p.detail}</p>
                <Link href={p.href} className="mt-4 text-sm font-bold text-brand hover:text-brand-deep">
                  {p.cta} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-14 sm:py-20" aria-labelledby="wl-steps">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="wl-steps" className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            From build to clean handover
          </h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s}>
                <p className="font-[family-name:var(--font-display)] text-sm font-bold text-brand">Step {i + 1}</p>
                <p className="mt-2 leading-relaxed text-slate-700">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm font-semibold">
            <Link href="/sample-bug-report" className="text-brand hover:text-brand-deep">
              See what a bug report looks like →
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-white py-14 sm:py-20" aria-labelledby="wl-faq">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 id="wl-faq" className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            FAQ
          </h2>
          <dl className="mt-8 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-slate-700">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="w-full border-t border-line bg-brand-deep py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <h2 className="max-w-xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white">
            Got a project close to handover?
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={auditHref("white-label-footer")}
              className="inline-flex justify-center rounded-lg bg-white px-6 py-3.5 font-semibold text-brand-deep transition hover:bg-brand-soft"
            >
              Get a free QA audit
            </Link>
            <Link
              href={trialHref("white-label-footer")}
              className="inline-flex justify-center rounded-lg border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Start 1-week trial ($449)
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
