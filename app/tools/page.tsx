import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { tools } from "@/lib/tools";

const DESCRIPTION =
  "Free tools from TestSync Lab: website checker, AI chatbot ROI calculator, bug report generator and QA cost calculator. No sign-up.";

export const metadata: Metadata = withSocial({
  title: { absolute: "Free QA, Website & AI Chatbot Tools | TestSync Lab" },
  description: DESCRIPTION,
  alternates: { canonical: "/tools" },
});

export default function ToolsIndex() {
  return (
    <main className="flex-1">
      <JsonLd data={pageGraph({ path: "/tools", name: "Free tools", description: DESCRIPTION, type: "CollectionPage", crumbs: [{ name: "Free tools", path: "/tools" }] })} />
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">Free tools</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">Quick, free tools for founders, developers and support teams. No sign-up.</p>
        </div>
      </section>
      <section className="py-12">
        <ul className="mx-auto grid max-w-6xl gap-5 px-5 sm:grid-cols-2 sm:px-8">
          {tools.map((t) => (
            <li key={t.slug}>
              <Link href={t.path} className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg">
                <span className="font-[family-name:var(--font-display)] text-xl font-extrabold text-brand-deep">{t.name}</span>
                <span className="mt-2 flex-1 text-muted">{t.intro}</span>
                <span className="mt-4 font-bold text-brand">Open tool →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
