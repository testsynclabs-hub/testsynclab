"use client";

import Link from "next/link";
import { useState } from "react";

const plans = [
  { id: "starter", name: "Starter", price: 449, hours: 15, extra: "Manual testing, bug reports with recordings" },
  { id: "basic", name: "Basic", price: 999, hours: 40, extra: "Full-time manual testing" },
  { id: "growth", name: "Growth", price: 1899, hours: 40, extra: "+ API testing & automation" },
  { id: "scale", name: "Scale", price: 2799, hours: 40, extra: "+ performance & release gates" },
] as const;

const money = (n: number) => "$" + Math.round(n).toLocaleString();

function Num({ id, label, hint, value, onChange, prefix, suffix }: {
  id: string; label: string; hint: string; value: number; onChange: (n: number) => void; prefix?: string; suffix?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold text-slate-900">{label}</label>
      <div className="mt-1 flex items-center rounded-xl border border-line bg-white focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/30">
        {prefix && <span className="pl-3 text-muted">{prefix}</span>}
        <input id={id} type="number" inputMode="decimal" min={0} value={value} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} className="min-h-12 w-full rounded-xl bg-transparent px-3 text-base focus:outline-none" />
        {suffix && <span className="pr-3 text-sm text-muted">{suffix}</span>}
      </div>
      <p className="mt-1 text-xs text-muted">{hint}</p>
    </div>
  );
}

export function QaCostTool() {
  const [salary, setSalary] = useState(70000);
  const [overhead, setOverhead] = useState(25);
  const [hire, setHire] = useState(8);
  const [need, setNeed] = useState(15);

  const inHouseYear = salary * (1 + overhead / 100);
  const inHouseMonth = inHouseYear / 12;
  const pick = need <= 15 ? plans[0] : need <= 40 ? plans[1] : plans[2];
  const pickYear = pick.price * 12;
  const saving = inHouseYear - pickYear;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="space-y-5 rounded-2xl border border-line bg-white p-6">
        <Num id="sal" label="Salary for one QA engineer" hint="Use the salary you'd actually pay in your city." value={salary} onChange={setSalary} prefix="$" suffix="/year" />
        <Num id="ovh" label="Extra cost on top of salary" hint="Taxes, benefits, laptop, tools, office. Often 20–35%." value={overhead} onChange={setOverhead} suffix="%" />
        <Num id="hire" label="Weeks to hire and onboard" hint="Job ad, interviews, notice period, ramp-up." value={hire} onChange={setHire} suffix="weeks" />
        <Num id="need" label="Testing hours you need per week" hint="A small app with one release a week often needs 10–20 hours." value={need} onChange={setNeed} suffix="h/week" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">In-house QA</p>
            <p className="mt-1 text-3xl font-extrabold text-slate-900">{money(inHouseMonth)}<span className="text-base text-muted">/mo</span></p>
            <p className="mt-1 text-sm text-muted">{money(inHouseYear)}/year · starts in ~{hire} weeks</p>
          </div>
          <div className="rounded-2xl bg-brand-deep p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-200">TestSync {pick.name}</p>
            <p className="mt-1 text-3xl font-extrabold">{money(pick.price)}<span className="text-base text-blue-200">/mo</span></p>
            <p className="mt-1 text-sm text-blue-100">{money(pickYear)}/year · starts this week</p>
          </div>
        </div>
        <p className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 font-semibold text-emerald-900">
          {saving > 0
            ? <>For {need} hours a week, {pick.name} costs about <b>{money(saving)} less per year</b> than hiring, with no recruiting time.</>
            : <>At {need} hours a week, hiring in-house may cost about the same. A full-time hire can make sense once QA is a permanent, full-time need.</>}
        </p>
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
                <th className="px-4 py-3">Plan</th><th className="px-4 py-3 text-right">Price</th><th className="px-4 py-3 text-right">Hours/week</th><th className="px-4 py-3">Includes</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.id} className={`border-b border-line last:border-0 ${p.id === pick.id ? "bg-brand-soft/60" : ""}`}>
                  <td className="px-4 py-3 font-bold text-slate-900">{p.name}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-bold">{money(p.price)}/mo</td>
                  <td className="px-4 py-3 text-right">~{p.hours}</td>
                  <td className="px-4 py-3 text-muted">{p.extra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link href={`/contact?plan=${pick.id}&source=tool-qa-cost`} className="inline-flex justify-center rounded-xl bg-brand px-6 py-3.5 font-bold text-white hover:bg-brand-deep">
          Start with a free QA audit
        </Link>
        <p className="text-xs text-muted">Month-to-month, first week risk-free. Estimates use only the numbers you entered.</p>
      </div>
    </div>
  );
}
