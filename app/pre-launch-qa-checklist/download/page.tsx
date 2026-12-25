import Link from "next/link";
import type { Metadata } from "next";
import { ThanksLeadTracker } from "@/components/thanks-lead-tracker";
import { BookCallButton } from "@/components/book-call-button";
import { CHECKLIST_PDF, prelaunchChecklist } from "@/lib/prelaunch-checklist";

export const metadata: Metadata = {
  title: "Your pre-launch QA checklist",
  robots: { index: false, follow: false },
  alternates: { canonical: "/pre-launch-qa-checklist" },
};

export default function ChecklistDownloadPage() {
  return (
    <main className="flex-1">
      <ThanksLeadTracker plan="checklist" source="checklist-page" />
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-14">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep">
            Here&apos;s your checklist
          </h1>
          <p className="mt-3 text-lg text-slate-700">Download the PDF to print it, or use the list below.</p>
          <a
            href={CHECKLIST_PDF}
            download
            className="mt-6 inline-flex rounded-xl bg-brand px-6 py-3.5 font-bold text-white hover:bg-brand-deep"
          >
            Download PDF
          </a>
        </div>
      </section>
      <section className="bg-white py-12">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          {prelaunchChecklist.map((g) => (
            <div key={g.group} className="mb-8">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-brand-deep">{g.group}</h2>
              <ul className="mt-3 space-y-2">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-3 text-slate-700">
                    <span className="mt-1 h-4 w-4 shrink-0 rounded border border-slate-300" aria-hidden="true" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
            <p className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">Want us to run it for you?</p>
            <p className="mt-1 text-slate-700">A free QA audit tells you which of these are most likely to fail on your product.</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link href="/free-qa-audit?source=checklist-download" className="inline-flex justify-center rounded-xl bg-brand px-6 py-3 font-bold text-white hover:bg-brand-deep">
                Get a free QA audit
              </Link>
              <div className="sm:w-64">
                <BookCallButton source="checklist-download" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
