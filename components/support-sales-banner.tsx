import Link from "next/link";
import {
  SUPPORT_SALES_PATH,
  supportSalesHref,
  supportSalesOffer,
  supportSalesPlans,
} from "@/lib/support-sales";

type SupportSalesBannerProps = {
  source: string;
};

export function SupportSalesBanner({ source }: SupportSalesBannerProps) {
  return (
    <aside className="overflow-hidden rounded-2xl border border-brand/20 bg-white p-7 shadow-sm sm:p-9">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
        {supportSalesOffer.eyebrow}
      </p>
      <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-brand-deep sm:text-3xl">
        AI customer support & sales teams
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        AI answers the repetitive questions and does the research. Trained
        people own refunds, complaints, and real buyers. QA-tested before your
        customers ever see it.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {supportSalesPlans
          .filter((plan) =>
            ["support-bot", "support-shared", "support-desk", "sales-outreach"].includes(plan.id),
          )
          .map((plan) => (
          <li
            key={plan.id}
            className="rounded-xl border border-line bg-surface px-4 py-3"
          >
            <p className="text-sm font-bold text-slate-900">{plan.name}</p>
            <p className="mt-1 text-sm text-brand-deep">
              <span className="font-extrabold">{plan.priceLabel}</span>{" "}
              {plan.priceNote}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href={SUPPORT_SALES_PATH}
          className="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-deep"
        >
          See support & sales plans
        </Link>
        <Link
          href={supportSalesHref("support-sales-custom", source)}
          className="inline-flex items-center justify-center rounded-xl border border-brand/30 bg-white px-5 py-3 text-sm font-bold text-brand-deep hover:bg-brand-soft"
        >
          Book a free 20-min call
        </Link>
      </div>
    </aside>
  );
}
