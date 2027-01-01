import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { auditHref } from "@/lib/cta";
import { moreServices } from "@/lib/site";

const PATH = "/more-services";
const TITLE = "More Services: AI Chatbots, Websites, Support & Remote Engineers";
const DESCRIPTION =
  "Besides QA testing, TestSync Lab builds AI chatbots, websites and MVPs, runs AI + human support and sales teams, and provides remote engineers and agents.";

export const metadata: Metadata = withSocial({
  title: { absolute: `${TITLE} | TestSync Lab` },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
});

export default function MoreServicesPage() {
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
          crumbs: [{ name: "More services", path: PATH }],
        })}
      />

      <section className="border-b border-line bg-gradient-to-br from-brand-deep via-brand to-brand-bright py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-blue-100">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2 text-blue-200">/</span>
            <span>More services</span>
          </nav>
          <h1 className="mt-6 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight sm:text-5xl">
            More than testing
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-blue-100">
            QA is what we&apos;re known for. Besides testing, we also help teams
            build and run their products, with the same team and the same
            month-to-month terms. Everything we build is tested by our own QA
            team before it goes live.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-20" aria-label="Other services">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ul className="grid gap-5 sm:grid-cols-2">
            {moreServices.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md hover:shadow-brand/10"
                >
                  <span className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900 group-hover:text-brand">
                    {item.title}
                  </span>
                  <span className="mt-3 flex-1 leading-relaxed text-slate-700">{item.summary}</span>
                  <span className="mt-4 text-sm font-bold text-brand">Learn more →</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-semibold text-slate-900">
              Looking for testing?{" "}
              <Link href="/services" className="text-brand hover:text-brand-deep">
                See our QA services →
              </Link>
            </p>
            <Link
              href={auditHref("more-services")}
              className="inline-flex justify-center rounded-xl bg-brand px-6 py-3 font-bold text-white transition hover:bg-brand-deep"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
