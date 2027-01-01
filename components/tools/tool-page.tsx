import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { pageGraph } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { tools, type ToolInfo } from "@/lib/tools";

export function toolMetadata(tool: ToolInfo): Metadata {
  return withSocial({
    title: { absolute: `${tool.title} | TestSync Lab` },
    description: tool.description,
    alternates: { canonical: tool.path },
    openGraph: { title: tool.title, description: tool.description, url: tool.path },
  }, { eyebrow: "Free tool" });
}

export function ToolPage({ tool, children }: { tool: ToolInfo; children: ReactNode }) {
  const others = tools.filter((t) => t.slug !== tool.slug);
  return (
    <main className="flex-1">
      <JsonLd
        data={pageGraph({
          path: tool.path,
          name: tool.title,
          description: tool.description,
          crumbs: [
            { name: "Free tools", path: "/tools" },
            { name: tool.name, path: tool.path },
          ],
          extra: [
            {
              "@type": "WebApplication",
              name: tool.name,
              url: `${SITE_URL}${tool.path}`,
              applicationCategory: "BusinessApplication",
              operatingSystem: "Any",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            },
            {
              "@type": "FAQPage",
              mainEntity: tool.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
            },
          ],
        })}
      />
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-sm font-semibold text-brand">
            <Link href="/" className="hover:text-brand-deep">Home</Link>
            <span className="mx-2 text-slate-400">/</span>
            <Link href="/tools" className="hover:text-brand-deep">Free tools</Link>
            <span className="mx-2 text-slate-400">/</span>
            <span className="text-slate-700">{tool.name}</span>
          </nav>
          <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">{tool.h1}</h1>
          <p className="mt-3 max-w-2xl text-lg text-muted">{tool.intro}</p>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
      </section>

      <section className="border-t border-line bg-white py-14">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-brand-deep sm:text-3xl">Questions</h2>
          <ul className="mt-6 space-y-3">
            {tool.faqs.map((f) => (
              <li key={f.question}>
                <details className="rounded-2xl border border-line bg-white open:border-brand/30">
                  <summary className="cursor-pointer list-none px-5 py-4 font-bold text-slate-900 [&::-webkit-details-marker]:hidden">{f.question}</summary>
                  <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">{f.answer}</p>
                </details>
              </li>
            ))}
          </ul>
          <h2 className="mt-12 font-[family-name:var(--font-display)] text-xl font-extrabold text-brand-deep">More free tools</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {others.map((t) => (
              <li key={t.slug}>
                <Link href={t.path} className="block h-full rounded-xl border border-line p-4 font-bold text-slate-900 hover:border-brand/40 hover:bg-sky-50">{t.name} →</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
