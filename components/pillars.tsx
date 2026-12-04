import Link from "next/link";
import { pillars } from "@/lib/offer";

export function Pillars() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {pillars.map((pillar, index) => (
        <li key={pillar.id} className="h-full">
          <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 sm:p-7">
            <p className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                {index + 1}
              </span>
              <span className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-brand-deep">
                {pillar.verb}
              </span>
            </p>
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900">
              {pillar.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.summary}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-700">
              {pillar.points.map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="text-brand" aria-hidden="true">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-bold text-brand-deep">{pillar.fromPrice}</p>
            <Link
              href={pillar.href}
              className="mt-3 inline-flex items-center justify-center rounded-xl border border-brand/30 bg-brand-soft/50 px-5 py-3 text-sm font-bold text-brand-deep transition hover:bg-brand-soft"
            >
              {pillar.cta} →
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
