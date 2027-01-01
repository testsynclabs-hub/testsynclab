import Link from "next/link";
import { buildHref } from "@/lib/offer";
import { supportSalesHref } from "@/lib/support-sales";

const starters = [
  {
    pillar: "Run",
    name: "AI Chat Assistant",
    price: "$99",
    note: "/mo + $449 setup",
    detail: "24/7 AI answers on your website or WhatsApp.",
    href: supportSalesHref("support-bot", "home-starters"),
  },
  {
    pillar: "Test",
    name: "QA Starter",
    price: "$449",
    note: "/mo · ~15h/week",
    detail: "A real tester on your key journeys before every release.",
    href: "/contact?plan=starter&source=home-starters",
  },
  {
    pillar: "Run",
    name: "Live Chat Team",
    price: "$449",
    note: "/mo",
    detail: "AI first, then real chat agents in your business hours.",
    href: supportSalesHref("support-shared", "home-starters"),
  },
  {
    pillar: "Run",
    name: "AI Lead Generation",
    price: "$449",
    note: "/mo",
    detail: "Researched leads and personal outreach every week.",
    href: supportSalesHref("sales-outreach", "home-starters"),
  },
  {
    pillar: "Build",
    name: "Starter Engineer",
    price: "$449",
    note: "/mo · ~10h/week",
    detail: "Developer or AI engineer for fixes and small features.",
    href: buildHref("home-starters", "hire-starter"),
  },
] as const;

export function StarterPlans() {
  return (
    <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
      {starters.map((item) => (
        <li key={item.name} className="h-full w-[78%] shrink-0 snap-start sm:w-auto">
          <Link
            href={item.href}
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/10"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">
              {item.pillar}
            </span>
            <span className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-slate-900">
              {item.name}
            </span>
            <span className="mt-2 flex items-baseline gap-1">
              <span className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-brand-deep">
                {item.price}
              </span>
              <span className="text-xs text-muted">{item.note}</span>
            </span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.detail}</span>
            <span className="mt-4 text-sm font-bold text-brand group-hover:text-brand-deep">
              Start here →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
