import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { SampleWorkShowcase } from "@/components/sample-work-showcase";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";

const PATH = "/sample-bug-report";
const TITLE = "Sample Work — QA Reports, AI Testing, Chatbots & Support Ops";
const DESCRIPTION =
  "See what TestSync Lab delivers: web and mobile QA reports, API automation runs, AI chatbot evaluations, chatbots we build, and weekly support and sales reports.";

export const metadata: Metadata = withSocial({
  title: { absolute: `${TITLE} | TestSync Lab` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
});

const CTA_HREF = "/contact?plan=audit&source=sample-work";

const services = ["Web QA", "Mobile apps", "API & automation", "AI testing", "AI chatbots", "Support teams", "Sales teams"];

const steps = [
  { title: "Short kick-off call", detail: "You show us the product and what worries you most. We sign an NDA and agree what to cover." },
  { title: "Plan you can read", detail: "A one-page plan of journeys, devices, AI scenarios or support workflows, sent to you before we start." },
  { title: "Work with daily updates", detail: "Critical issues reach you the same day in Slack, Jira or WhatsApp. No waiting for a final report." },
  { title: "Report and walkthrough", detail: "Everything in the format above, plus a call to go through the biggest risks and what to fix first." },
];

export default function SampleWorkPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          crumbs: [{ name: "Sample work", path: PATH }],
        })}
      />

      <section className="relative overflow-hidden border-b border-line bg-gradient-to-br from-brand-deep via-brand to-brand-bright py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-blue-100">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2 text-blue-200">/</span>
            <span>Sample work</span>
          </nav>
          <h1 className="mt-6 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
            See exactly what you get from us
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            Real formats from our QA, AI and support work: bug reports with recordings, device matrices, automation runs, AI
            evaluations, chatbots, and weekly team reports. Click through each one below.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Services shown">
            {services.map((s) => (
              <li key={s} className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm font-semibold">{s}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={CTA_HREF} className="inline-flex rounded-xl bg-white px-6 py-3.5 font-bold text-brand-deep hover:bg-brand-soft">
              Get a free sample on your product
            </Link>
            <Link href="#work" className="inline-flex rounded-xl border border-white/40 px-6 py-3.5 font-bold text-white hover:bg-white/10">
              Browse the samples
            </Link>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 bg-surface py-14 sm:py-16" aria-label="Sample deliverables">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SampleWorkShowcase />
        </div>
      </section>

      <section className="border-t border-line bg-slate-50 py-16 sm:py-20" aria-labelledby="how-heading">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="how-heading" className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl">
            How we work with you
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-white p-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft font-bold text-brand-deep">{i + 1}</span>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">
            We only test what a real user can do, with your permission. No security scans, load tests, or real orders on a live
            store unless you agree in writing.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-brand-deep py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <p className="max-w-xl text-lg text-blue-100">
            Want to see this on your own app, chatbot or support desk? Send us a link. We reply within one business day.
          </p>
          <Link href={CTA_HREF} className="rounded-xl bg-white px-6 py-3 font-bold text-brand-deep transition hover:bg-brand-soft">
            Get a free sample
          </Link>
        </div>
      </section>
    </main>
  );
}
