"use client";

import Link from "next/link";
import { useState } from "react";

const BOT_MONTHLY = 99;
const BOT_SETUP = 449;

function Field({ id, label, hint, value, onChange, min, max, step, suffix }: {
  id: string; label: string; hint: string; value: number; onChange: (n: number) => void; min: number; max: number; step: number; suffix?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm font-bold text-slate-900">
        <span>{label}</span>
        <span className="whitespace-nowrap text-brand-deep">{value.toLocaleString()}{suffix}</span>
      </label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[var(--brand)]" />
      <p className="mt-1 text-xs text-muted">{hint}</p>
    </div>
  );
}

const money = (n: number) => "$" + Math.round(n).toLocaleString();

export function ChatbotSavingsTool() {
  const [messages, setMessages] = useState(1200);
  const [repeat, setRepeat] = useState(60);
  const [resolve, setResolve] = useState(60);
  const [minutes, setMinutes] = useState(5);
  const [hourly, setHourly] = useState(18);

  const handled = messages * (repeat / 100) * (resolve / 100);
  const hours = (handled * minutes) / 60;
  const saved = hours * hourly;
  const net = saved - BOT_MONTHLY;
  const payback = net > 0 ? BOT_SETUP / net : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="space-y-6 rounded-2xl border border-line bg-white p-6">
        <Field id="msgs" label="Support messages per month" hint="Emails, chats and DMs together." value={messages} onChange={setMessages} min={100} max={20000} step={100} />
        <Field id="rep" label="Share that are repeat questions" hint="Delivery, returns, order status, opening hours…" value={repeat} onChange={setRepeat} min={10} max={90} step={5} suffix="%" />
        <Field id="res" label="Of those, solved by the AI alone" hint="Your assumption. Many well-trained bots land between 40% and 70%." value={resolve} onChange={setResolve} min={10} max={90} step={5} suffix="%" />
        <Field id="min" label="Minutes a person spends per reply" hint="Reading, looking up the order, writing back." value={minutes} onChange={setMinutes} min={1} max={20} step={1} suffix=" min" />
        <Field id="cost" label="Cost of one support hour" hint="Salary plus overhead, in USD." value={hourly} onChange={setHourly} min={3} max={60} step={1} suffix=" $/h" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-2xl bg-brand-deep p-6 text-white">
          <p className="text-sm font-bold uppercase tracking-wide text-blue-200">Estimated time saved</p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-5xl font-extrabold">{Math.round(hours).toLocaleString()} hours/month</p>
          <p className="mt-2 text-blue-100">≈ {Math.round(handled).toLocaleString()} conversations answered without a person</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">Support cost saved</p>
            <p className="mt-1 text-3xl font-extrabold text-emerald-700">{money(saved)}<span className="text-base text-muted">/mo</span></p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-muted">After chatbot cost</p>
            <p className={`mt-1 text-3xl font-extrabold ${net > 0 ? "text-emerald-700" : "text-red-700"}`}>{money(net)}<span className="text-base text-muted">/mo</span></p>
          </div>
        </div>
        <p className="rounded-2xl border border-line bg-white p-5 text-sm text-slate-700">
          Our AI Chat Assistant is <b>${BOT_SETUP} setup + ${BOT_MONTHLY}/month</b>, trained on your own content and tested by our QA team before launch.{" "}
          {payback !== null
            ? <>At these numbers the setup pays for itself in about <b>{payback < 1 ? "less than a month" : `${Math.ceil(payback)} month${Math.ceil(payback) > 1 ? "s" : ""}`}</b>.</>
            : <>At these numbers a chatbot may not pay off yet. A part-time live chat agent could fit better.</>}
        </p>
        <Link href="/contact?plan=support-bot&source=tool-chatbot-calculator" className="inline-flex justify-center rounded-xl bg-brand px-6 py-3.5 font-bold text-white hover:bg-brand-deep">
          See a chatbot demo on your content
        </Link>
        <p className="text-xs text-muted">Estimates only, based on the numbers you entered. Real results depend on your questions and how well the bot is trained.</p>
      </div>
    </div>
  );
}
