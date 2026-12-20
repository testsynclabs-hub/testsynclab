import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { QuickLeadForm } from "@/components/quick-lead-form";
import { BookCallButton } from "@/components/book-call-button";
import { trialHref } from "@/lib/cta";
import { SITE_EMAIL } from "@/lib/site";
import { sanitizeSource } from "@/lib/security";

const PATH = "/free-qa-audit";
const TITLE = "Free QA Audit: Risk Map, Test Plan & Sample Bugs in 24h";
const DESCRIPTION =
  "Get a free QA audit of your web app, mobile app or Shopify store: the journeys most likely to break, a coverage plan, and sample bug reports. Reply within 24 hours.";

export const metadata: Metadata = withSocial({
  title: { absolute: `${TITLE} | TestSync Lab` },
  description: DESCRIPTION,
  keywords: ["free QA audit", "free software testing audit", "free website QA check", "free app testing", "QA assessment"],
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
});

const gets = [
  {
    title: "Risk map",
    detail:
      "The journeys most likely to break or cost you money, ranked: sign-up, login, checkout, payments, and whatever your users depend on most.",
  },
  {
    title: "Coverage plan",
    detail:
      "What we'd test first and why: which devices and browsers, what to check by hand, and what's worth automating later.",
  },
  {
    title: "Sample bug reports",
    detail:
      "If we spot real issues while looking, you get a few written up in our full format: steps, severity, device and a screen recording.",
  },
];

const faqs = [
  {
    q: "Is the audit really free?",
    a: "Yes. There's no charge and no contract. If you want us to keep testing afterwards, the 1-week QA trial is $449 and monthly plans start at $449/mo.",
  },
  {
    q: "What do you need from me?",
    a: "A link to your site, app or staging build, and a sentence on what worries you. Test accounts help if login is involved. We sign an NDA if you need one.",
  },
  {
    q: "How long does it take?",
    a: "We reply within 24 hours on business days. The written audit usually follows within 2 business days.",
  },
];

export default async function FreeQaAuditPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string }>;
}) {
  const params = await searchParams;
  const raw = typeof params.source === "string" ? params.source : "";
  const source = raw ? sanitizeSource(raw) : "free-qa-audit-page";
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({ path: PATH, name: TITLE, description: DESCRIPTION, crumbs: [{ name: "Free QA audit", path: PATH }] })}
      />

      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
              <Link href="/" className="hover:text-brand">Home</Link>
              <span className="mx-2">/</span>
              <span>Free QA audit</span>
            </nav>
            <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
              Free QA audit
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">
              Send us your website, app or Shopify store. A senior tester looks
              at it and tells you where it&apos;s most likely to break, what
              we&apos;d test first, and what it would cost.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              We reply within 24 hours on business days
            </p>
            <ul className="mt-8 space-y-5">
              {gets.map((g) => (
                <li key={g.title} className="rounded-2xl border border-line bg-white p-5">
                  <p className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">{g.title}</p>
                  <p className="mt-1 leading-relaxed text-slate-700">{g.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-semibold">
              <Link href="/sample-bug-report" className="text-brand hover:text-brand-deep">
                See what our bug reports look like →
              </Link>
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-xl shadow-brand/10 sm:p-8">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900">Request your audit</h2>
            <p className="mt-1 text-sm text-muted">Four fields. No sales call needed.</p>
            <div className="mt-6">
              <QuickLeadForm
                plan="audit"
                source={source}
                redirectTo={`/contact/thanks?plan=audit&source=${encodeURIComponent(source)}`}
                submitLabel="Get my free QA audit"
              />
            </div>
            <div className="mt-5 space-y-3">
              <BookCallButton source="free-qa-audit-page" label="Or book a 15-minute call" />
              <p className="text-center text-xs text-muted">
                Prefer email? <a href={`mailto:${SITE_EMAIL}`} className="font-semibold text-brand">{SITE_EMAIL}</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20" aria-labelledby="audit-faq">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 id="audit-faq" className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep">
            Questions
          </h2>
          <dl className="mt-8 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-slate-700">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-muted">
            Already know you want testing?{" "}
            <Link href={trialHref("free-qa-audit-page")} className="font-semibold text-brand hover:text-brand-deep">
              Start the 1-week QA trial ($449) →
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
