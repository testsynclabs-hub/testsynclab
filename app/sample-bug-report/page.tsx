import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";

const PATH = "/sample-bug-report";
const TITLE = "Sample QA Bug Report — What You Get in a 1-Week Release Check";
const DESCRIPTION =
  "See exactly what a TestSync Lab bug report looks like: severity, device, steps to reproduce, expected vs actual, and evidence. Plus how the 1-week $449 pilot runs, day by day.";

export const metadata: Metadata = withSocial({
  title: { absolute: `${TITLE} | TestSync Lab` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
});

const RELEASE_CHECK_HREF = "/contact?plan=release-check&source=sample-report";

type Severity = "Critical" | "Major" | "Minor";

const severityStyle: Record<Severity, string> = {
  Critical: "bg-red-100 text-red-800 border-red-200",
  Major: "bg-amber-100 text-amber-900 border-amber-200",
  Minor: "bg-slate-100 text-slate-700 border-slate-200",
};

const summary = [
  { label: "Journeys tested", value: "5" },
  { label: "Devices", value: "iPhone 14 · Pixel 7 · Chrome · Safari" },
  { label: "Issues logged", value: "11" },
  { label: "Critical / Major / Minor", value: "2 / 4 / 5" },
];

const bugs: {
  id: string;
  title: string;
  severity: Severity;
  area: string;
  device: string;
  steps: string[];
  expected: string;
  actual: string;
  evidence: string;
}[] = [
  {
    id: "BUG-01",
    title: "Back button after payment creates a duplicate order",
    severity: "Critical",
    area: "Checkout",
    device: "Chrome 131 · Android 14 (Pixel 7)",
    steps: [
      "Add any product to the cart and go to checkout.",
      "Pay with test card 4242 4242 4242 4242.",
      "On the order confirmation page, press the browser back button.",
      "Tap “Place order” again when the payment page reloads.",
    ],
    expected: "The app recognises the order is already paid and shows the existing confirmation.",
    actual: "A second order is created and the test card is charged twice.",
    evidence: "Screen recording (0:38) + both order IDs from the admin panel",
  },
  {
    id: "BUG-02",
    title: "Password-reset link works twice and logs the user into the wrong session",
    severity: "Critical",
    area: "Account",
    device: "Safari 18 · iOS 18 (iPhone 14)",
    steps: [
      "Request a password reset for an existing account.",
      "Open the email link and set a new password.",
      "Open the same email link again.",
    ],
    expected: "Second visit shows “This link has expired”.",
    actual: "The reset form opens again and accepts another new password.",
    evidence: "Screen recording (0:52)",
  },
  {
    id: "BUG-03",
    title: "Coupon code with a trailing space is rejected as invalid",
    severity: "Major",
    area: "Checkout",
    device: "All devices",
    steps: [
      "Copy the code “WELCOME10 ” from the welcome email (it includes a trailing space).",
      "Paste it into the coupon field and tap Apply.",
    ],
    expected: "Whitespace is trimmed and 10% is applied.",
    actual: "“Invalid code” error. Customers who paste from email cannot use the discount.",
    evidence: "Screenshot + screen recording (0:14)",
  },
  {
    id: "BUG-04",
    title: "Mobile keyboard hides the Pay button on the card form",
    severity: "Major",
    area: "Checkout",
    device: "Safari 18 · iOS 18 (iPhone SE size viewport)",
    steps: ["Open checkout on a small iPhone.", "Tap the CVC field to open the keyboard."],
    expected: "Page scrolls so the Pay button stays visible.",
    actual: "Pay button is behind the keyboard; the user must close the keyboard to find it.",
    evidence: "Screenshot",
  },
  {
    id: "BUG-05",
    title: "Sign-up rejects valid emails that contain a “+”",
    severity: "Minor",
    area: "Sign-up",
    device: "All devices",
    steps: ["Open sign-up.", "Enter name+shop@example.com and a valid password.", "Submit."],
    expected: "Account is created.",
    actual: "“Please enter a valid email” error.",
    evidence: "Screenshot",
  },
];

const pilotSteps = [
  {
    day: "Before day 1",
    title: "15-minute kick-off call",
    detail:
      "You share a staging or production link, test accounts, and your release date. We agree the 5 journeys that matter most and sign an NDA.",
  },
  {
    day: "Day 1",
    title: "Journeys mapped",
    detail: "We write a short test plan for each journey and send it to you to confirm. No surprises later.",
  },
  {
    day: "Days 2–4",
    title: "Testing on real devices",
    detail:
      "iPhone, Android, and desktop browsers. Edge cases included: slow networks, back buttons, coupons, time zones, form validation. Critical bugs are sent to you the same day.",
  },
  {
    day: "Day 5",
    title: "Report + 20-minute walkthrough",
    detail:
      "Every issue logged in your Jira, Linear, or a shared sheet, in the format below. We walk your team through the top risks.",
  },
  {
    day: "After",
    title: "You decide",
    detail:
      "Pay $449 if the report was useful. If you want us on every release, monthly QA starts at $999. If not, we remove our access and that is it.",
  },
];

export default function SampleBugReportPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          crumbs: [
            { name: "1-Week QA Release Check", path: "/qa-release-check" },
            { name: "Sample bug report", path: PATH },
          ],
        })}
      />

      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-brand">
            <Link href="/" className="hover:text-brand-deep">
              Home
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <Link href="/qa-release-check" className="hover:text-brand-deep">
              1-Week QA Release Check
            </Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="text-slate-700">Sample bug report</span>
          </nav>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-brand">Sample report</p>
          <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
            This is what you get after a 1-week release check
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Below is a shortened sample report for a demo online store, plus how the $449 pilot runs day by
            day. The app and bugs are illustrative; real reports follow exactly this format.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={RELEASE_CHECK_HREF}
              className="inline-flex rounded-xl bg-brand px-6 py-3.5 font-bold text-white hover:bg-brand-deep"
            >
              Book a release check — $449
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex rounded-xl border border-brand/30 bg-white px-6 py-3.5 font-bold text-brand-deep hover:bg-brand-soft"
            >
              How the pilot works
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20" aria-labelledby="report-heading">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
              Release check report · Demo Store web app · v2.4 staging
            </p>
            <h2
              id="report-heading"
              className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-brand-deep sm:text-3xl"
            >
              Summary
            </h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {summary.map((item) => (
                <div key={item.label} className="rounded-xl border border-line bg-white p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{item.label}</dt>
                  <dd className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-slate-700">
              <strong>Release recommendation:</strong> fix BUG-01 and BUG-02 before release. Both affect
              money or account security. The four major issues can ship with a hotfix planned within a week.
            </p>
          </div>

          <h2 className="mt-12 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-brand-deep sm:text-3xl">
            Issues (5 of 11 shown)
          </h2>
          <ul className="mt-6 space-y-6">
            {bugs.map((bug) => (
              <li key={bug.id}>
                <article className="rounded-2xl border border-line bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-muted">{bug.id}</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${severityStyle[bug.severity]}`}
                    >
                      {bug.severity}
                    </span>
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {bug.area}
                    </span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                    {bug.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{bug.device}</p>
                  <div className="mt-4 grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-bold text-slate-900">Steps to reproduce</p>
                      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-700">
                        {bug.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div className="space-y-3 text-sm">
                      <p>
                        <span className="font-bold text-slate-900">Expected: </span>
                        <span className="text-slate-700">{bug.expected}</span>
                      </p>
                      <p>
                        <span className="font-bold text-slate-900">Actual: </span>
                        <span className="text-slate-700">{bug.actual}</span>
                      </p>
                      <p>
                        <span className="font-bold text-slate-900">Evidence: </span>
                        <span className="text-slate-700">{bug.evidence}</span>
                      </p>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-24 border-t border-line bg-surface py-16 sm:py-20"
        aria-labelledby="pilot-heading"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2
            id="pilot-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-brand-deep sm:text-4xl"
          >
            How the 1-week pilot works
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            $449 fixed. One app or website, 5 key journeys. Pay only if the report is useful.
          </p>
          <ol className="mt-10 space-y-4">
            {pilotSteps.map((step) => (
              <li
                key={step.day}
                className="grid gap-2 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <span className="text-sm font-bold uppercase tracking-wide text-brand">{step.day}</span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">
            We only test what a real user can do. No security scans, load tests, or real orders on a live
            store unless you agree in writing.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-brand-deep py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <p className="max-w-xl text-lg text-blue-100">
            Shipping something soon? Tell us the date. We reply within one business day with a start slot.
          </p>
          <Link
            href={RELEASE_CHECK_HREF}
            className="rounded-xl bg-white px-6 py-3 font-bold text-brand-deep transition hover:bg-brand-soft"
          >
            Book a release check
          </Link>
        </div>
      </section>
    </main>
  );
}
