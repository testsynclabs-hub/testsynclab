import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbNode } from "@/lib/structured-data";
import { withSocial } from "@/lib/seo";
import { FaqCta, FaqList } from "@/components/faq-list";
import { faqs } from "@/lib/faq";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = withSocial({
  title: "FAQ: Pricing, Services & How We Work",
  description:
    "Answers about TestSync Lab pricing, retainers, free QA audits, AI testing for chatbots and LLM products, and how remote collaboration works.",
  alternates: { canonical: "/faq" },
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
  url: `${SITE_URL}/faq`,
  name: `${SITE_NAME} FAQ`,
};

export default function FaqPage() {
  return (
    <main className="flex-1">
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbNode([{ name: "FAQ", path: "/faq" }]) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="border-b border-line bg-gradient-to-br from-white via-sky-50 to-blue-100 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-brand-deep sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Straight answers on pricing, process, coverage, AI sprints, and how
            to start a free QA audit with TestSync Lab.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8 lg:max-w-[70%]">
          <FaqList />
          <FaqCta />
        </div>
      </section>
    </main>
  );
}
