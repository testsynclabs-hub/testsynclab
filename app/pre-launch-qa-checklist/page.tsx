import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { QuickLeadForm } from "@/components/quick-lead-form";
import { prelaunchChecklist } from "@/lib/prelaunch-checklist";

const PATH = "/pre-launch-qa-checklist";
const TITLE = "Pre-Launch QA Checklist (Free PDF): 47 Checks Before You Ship";
const DESCRIPTION =
  "Free pre-launch QA checklist for web apps, mobile apps and online stores: login, payments, devices, forms, accessibility and launch day. Download the PDF.";

export const metadata: Metadata = withSocial({
  title: { absolute: `${TITLE} | TestSync Lab` },
  description: DESCRIPTION,
  keywords: ["pre launch QA checklist", "app launch checklist", "website launch testing checklist", "QA checklist pdf", "pre release testing checklist"],
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
});

const total = prelaunchChecklist.reduce((n, g) => n + g.items.length, 0);

export default function ChecklistLandingPage() {
  return (
    <main className="flex-1">
      <JsonLd data={pageGraph({ path: PATH, name: TITLE, description: DESCRIPTION, crumbs: [{ name: "Pre-launch QA checklist", path: PATH }] })} />
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand">Free download</p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
              Pre-launch QA checklist
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">
              The {total} checks our testers run before a web app, mobile app
              or online store goes live. Print it, tick it off, and catch the
              embarrassing bugs before your users do.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {prelaunchChecklist.map((g) => (
                <li key={g.group} className="rounded-xl border border-line bg-white px-4 py-3">
                  <span className="font-semibold text-slate-900">{g.group}</span>
                  <span className="ml-2 text-sm text-muted">{g.items.length} checks</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-xl shadow-brand/10 sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">Get the PDF</h2>
            <p className="mt-1 text-sm text-muted">
              Enter your email and the download opens straight away. We may
              send you one follow-up email; reply &quot;unsubscribe&quot; anytime.
            </p>
            <div className="mt-6">
              <QuickLeadForm
                plan="checklist"
                source="checklist-page"
                full={false}
                defaultMessage="Downloaded the pre-launch QA checklist."
                redirectTo="/pre-launch-qa-checklist/download"
                submitLabel="Download the checklist"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-12">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <p className="text-lg text-slate-700">
            Rather have someone else run it?{" "}
            <Link href="/free-qa-audit?source=checklist-page" className="font-semibold text-brand hover:text-brand-deep">
              Get a free QA audit →
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
