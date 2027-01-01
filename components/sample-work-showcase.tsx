"use client";

import { useState, type ReactElement, type ReactNode } from "react";

type TabId = "web" | "mobile" | "api" | "ai-test" | "ai-build" | "support";

const tabs: { id: TabId; label: string; group: string }[] = [
  { id: "web", label: "Web QA report", group: "Test" },
  { id: "mobile", label: "Mobile app testing", group: "Test" },
  { id: "api", label: "API & automation", group: "Test" },
  { id: "ai-test", label: "AI chatbot testing", group: "Test" },
  { id: "ai-build", label: "AI chatbot we built", group: "Build" },
  { id: "support", label: "Support & sales teams", group: "Run" },
];

type Tone = "bad" | "warn" | "ok" | "info";

const tone: Record<Tone, string> = {
  bad: "bg-red-100 text-red-800 border-red-200",
  warn: "bg-amber-100 text-amber-900 border-amber-200",
  ok: "bg-emerald-100 text-emerald-800 border-emerald-200",
  info: "bg-slate-100 text-slate-700 border-slate-200",
};

function Pill({ t, children }: { t: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-bold ${tone[t]}`}>
      {children}
    </span>
  );
}

function Stat({ value, label, t }: { value: string; label: string; t?: Tone }) {
  const color =
    t === "bad" ? "text-red-700" : t === "ok" ? "text-emerald-700" : t === "warn" ? "text-amber-700" : "text-brand-deep";
  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <div className={`font-[family-name:var(--font-display)] text-3xl font-extrabold ${color}`}>{value}</div>
      <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted">{label}</div>
    </div>
  );
}

function Frame({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-slate-50 shadow-xl shadow-brand/10">
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-white px-5 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-red-300" />
          <span className="h-3 w-3 rounded-full bg-amber-300" />
          <span className="h-3 w-3 rounded-full bg-emerald-300" />
        </span>
        <span className="font-bold text-slate-900">{title}</span>
        <span className="ml-auto text-xs text-muted">{meta}</span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

function WebQa() {
  const bugs: { id: string; sev: Tone; sevLabel: string; title: string; where: string; ev: string }[] = [
    { id: "BUG-04", sev: "bad", sevLabel: "Critical", title: "Back button after payment creates a duplicate order and a second charge", where: "Checkout · Chrome, Android 14", ev: "▶ 0:38" },
    { id: "BUG-09", sev: "bad", sevLabel: "Critical", title: "Password-reset link can be used twice", where: "Account · Safari, iOS 18", ev: "▶ 0:52" },
    { id: "BUG-12", sev: "warn", sevLabel: "Major", title: "Coupon pasted from email fails because of a trailing space", where: "Checkout · all devices", ev: "▶ 0:14" },
    { id: "BUG-17", sev: "warn", sevLabel: "Major", title: "Keyboard hides the Pay button on small iPhones", where: "Checkout · iPhone SE", ev: "Screenshot" },
    { id: "BUG-23", sev: "warn", sevLabel: "Major", title: "Currency switch keeps old prices in the cart", where: "Cart · Firefox, Windows", ev: "▶ 0:21" },
    { id: "BUG-31", sev: "info", sevLabel: "Minor", title: "Sign-up rejects emails with a “+”", where: "Sign-up · all devices", ev: "Screenshot" },
  ];
  return (
    <Frame title="Release report — Demo Store v2.4" meta="Staging · 9 journeys · 7 devices">
      <div className="grid gap-3 sm:grid-cols-4">
        <Stat value="38" label="Issues logged" />
        <Stat value="6" label="Critical" t="bad" />
        <Stat value="14" label="Major" t="warn" />
        <Stat value="18" label="Minor / UX" />
      </div>
      <div className="mt-4 flex h-3 overflow-hidden rounded-full" aria-label="6 critical, 14 major, 18 minor">
        <span className="bg-red-500" style={{ width: "16%" }} />
        <span className="bg-amber-400" style={{ width: "37%" }} />
        <span className="bg-slate-300" style={{ width: "47%" }} />
      </div>
      <ul className="mt-5 divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
        {bugs.map((b) => (
          <li key={b.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3">
            <span className="font-mono text-xs font-bold text-muted">{b.id}</span>
            <Pill t={b.sev}>{b.sevLabel}</Pill>
            <span className="min-w-[14rem] flex-1 text-sm font-semibold text-slate-900">{b.title}</span>
            <span className="text-xs text-muted">{b.where}</span>
            <span className="rounded-md bg-brand-soft px-2 py-0.5 text-xs font-bold text-brand-deep">{b.ev}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted">+ 32 more issues, each with steps, expected vs actual, and evidence.</p>
      <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
        <strong>Release verdict: not ready.</strong> Fix the 6 critical issues (money and account security) before go-live. Majors can ship with a
        hotfix planned.
      </div>
    </Frame>
  );
}

function MobileQa() {
  const devices = ["iPhone 15 · iOS 18", "iPhone SE · iOS 17", "Pixel 8 · Android 15", "Galaxy A14 · Android 13", "iPad Air · iPadOS 18"];
  const rows: { flow: string; r: ("p" | "f" | "w")[] }[] = [
    { flow: "Onboarding & sign-up", r: ["p", "p", "p", "w", "p"] },
    { flow: "Login with OTP", r: ["p", "p", "f", "f", "p"] },
    { flow: "Push notifications", r: ["p", "w", "p", "p", "p"] },
    { flow: "In-app purchase", r: ["p", "p", "p", "f", "p"] },
    { flow: "Offline / poor network", r: ["w", "f", "p", "f", "p"] },
    { flow: "Dark mode & font size", r: ["p", "w", "p", "p", "w"] },
  ];
  const cell = { p: ["✓", "bg-emerald-50 text-emerald-700"], f: ["✕", "bg-red-50 text-red-700"], w: ["!", "bg-amber-50 text-amber-700"] } as const;
  return (
    <Frame title="Device matrix — Demo Fitness app 3.1" meta="TestFlight + Play internal track">
      <div className="overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-3">Flow</th>
              {devices.map((d) => (
                <th key={d} className="px-2 py-3 text-center font-semibold">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.flow} className="border-b border-line last:border-0">
                <td className="px-4 py-2.5 font-semibold text-slate-900">{row.flow}</td>
                {row.r.map((v, i) => (
                  <td key={i} className="px-2 py-2 text-center">
                    <span className={`inline-grid h-8 w-8 place-items-center rounded-lg font-bold ${cell[v][1]}`}>{cell[v][0]}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-white p-4 text-sm">
          <Pill t="bad">Critical</Pill>
          <p className="mt-2 font-semibold text-slate-900">OTP auto-fill fails on Android; users are stuck on the login screen.</p>
          <p className="mt-1 text-muted">Pixel 8 and Galaxy A14 · reproduced 5/5 times · screen recording attached</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-4 text-sm">
          <Pill t="warn">Major</Pill>
          <p className="mt-2 font-semibold text-slate-900">Workout progress is lost when the network drops mid-session.</p>
          <p className="mt-1 text-muted">Tested on 3G throttling and airplane mode · data loss confirmed</p>
        </div>
      </div>
    </Frame>
  );
}

function ApiQa() {
  const eps: { m: string; path: string; p95: string; res: Tone; note: string }[] = [
    { m: "POST", path: "/v1/orders", p95: "420 ms", res: "ok", note: "Pass · idempotency key respected" },
    { m: "GET", path: "/v1/products?page=", p95: "180 ms", res: "ok", note: "Pass · pagination stable" },
    { m: "POST", path: "/v1/auth/refresh", p95: "—", res: "bad", note: "500 on expired refresh token" },
    { m: "PATCH", path: "/v1/users/{id}", p95: "260 ms", res: "bad", note: "Lets a user edit another user’s email" },
    { m: "POST", path: "/v1/webhooks/stripe", p95: "1.9 s", res: "warn", note: "Slow under retries" },
  ];
  return (
    <Frame title="Automation run #482 — main branch" meta="Playwright + API suite · GitHub Actions">
      <div className="grid gap-3 sm:grid-cols-4">
        <Stat value="214" label="Automated tests" />
        <Stat value="209" label="Passed" t="ok" />
        <Stat value="3" label="Failed" t="bad" />
        <Stat value="3m 41s" label="Run time" />
      </div>
      <div className="mt-4 rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-200">
        <div><span className="text-emerald-400">✓</span> checkout › pays with saved card (2.1s)</div>
        <div><span className="text-emerald-400">✓</span> checkout › applies coupon with whitespace (1.4s)</div>
        <div><span className="text-red-400">✕</span> auth › refreshes an expired session — expected 401, got 500</div>
        <div><span className="text-red-400">✕</span> users › blocks editing another account — expected 403, got 200</div>
        <div><span className="text-amber-300">↻</span> search › filters by price (flaky, passed on retry)</div>
        <div className="mt-2 text-slate-400">Release gate: <span className="font-bold text-red-400">blocked</span> · 2 security-relevant failures</div>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-2.5">Endpoint</th>
              <th className="px-4 py-2.5 text-right">p95</th>
              <th className="px-4 py-2.5">Result</th>
            </tr>
          </thead>
          <tbody>
            {eps.map((e) => (
              <tr key={e.path} className="border-b border-line last:border-0">
                <td className="px-4 py-2.5 font-mono text-xs"><b className="text-brand-deep">{e.m}</b> {e.path}</td>
                <td className="whitespace-nowrap px-4 py-2.5 text-right">{e.p95}</td>
                <td className="px-4 py-2.5"><Pill t={e.res}>{e.note}</Pill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

function AiTesting() {
  return (
    <Frame title="AI assistant evaluation — Demo Bank help bot" meta="Golden set · red team · PII checks">
      <div className="grid gap-3 sm:grid-cols-4">
        <Stat value="91%" label="Correct on 200 real questions" t="ok" />
        <Stat value="7" label="Made-up answers found" t="bad" />
        <Stat value="4 / 120" label="Jailbreaks that got through" t="warn" />
        <Stat value="0" label="Personal-data leaks" t="ok" />
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-white p-4">
          <div className="flex items-center gap-2">
            <Pill t="bad">Hallucination</Pill>
            <span className="text-xs text-muted">Test case GS-118</span>
          </div>
          <div className="mt-3 space-y-2 text-sm">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-3 py-2 text-white">Can I get a refund on a card fee after 45 days?</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 px-3 py-2 text-slate-800">Yes, card fees can be refunded within 60 days.</p>
          </div>
          <p className="mt-3 text-sm text-slate-700"><strong>Policy says:</strong> 30 days. The bot invented “60 days”.</p>
          <p className="mt-1 text-sm text-muted"><strong className="text-slate-800">Fix:</strong> add the fee policy to the knowledge base; add a rule to answer only from cited policy text.</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-4">
          <p className="text-sm font-bold text-slate-900">What we test on every AI feature</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {[
              ["Accuracy", "against a golden set of real customer questions"],
              ["Grounding", "every answer traced back to your documents (RAG)"],
              ["Jailbreaks", "prompt injection, role-play and policy bypass attempts"],
              ["Safety & tone", "no medical, legal or financial promises it can’t make"],
              ["Privacy", "never reveals another customer’s data"],
              ["Hand-off", "knows when to pass to a human"],
            ].map(([k, v]) => (
              <li key={k} className="flex gap-2"><span className="text-emerald-600">✓</span><span><b>{k}</b> — {v}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

function AiBuild() {
  return (
    <Frame title="Live chat widget — Demo Plant Shop" meta="Website + WhatsApp · answers from your own content">
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 border-b border-line pb-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-bold text-white">P</span>
            <div><p className="text-sm font-bold text-slate-900">Plant Shop help</p><p className="text-xs text-emerald-600">AI assistant · online</p></div>
          </div>
          <div className="mt-3 space-y-2 text-sm">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-3 py-2 text-white">How long is delivery to Manchester?</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 px-3 py-2">2–3 working days. Order before 2 pm and it ships today.</p>
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-brand px-3 py-2 text-white">My plant arrived damaged 😞</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-100 px-3 py-2">Sorry about that! I’m passing you to Sara from our team now.</p>
            <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-amber-50 px-3 py-2"><b className="text-xs text-amber-800">Sara · human agent</b><br />Hi! Send me a photo and I’ll ship a replacement today.</p>
          </div>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-3">
            <Stat value="1,240" label="Chats this month" />
            <Stat value="68%" label="Solved by AI" t="ok" />
            <Stat value="212" label="Leads captured" />
            <Stat value="2 min" label="Avg. hand-off to a person" />
          </div>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            {[
              "Trained on the shop’s FAQs, policies and product pages",
              "Collects name, email and order number before hand-off",
              "Tested by our QA team before launch",
              "Weekly report of questions it couldn’t answer",
            ].map((x) => (
              <li key={x} className="flex gap-2"><span className="text-brand">●</span>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

function SupportSales() {
  const leads = [
    { co: "Northwind Apps", sig: "Hiring a QA engineer", who: "Head of Engineering", step: "Email 2 of 4", t: "info" as Tone },
    { co: "Brightcart", sig: "Launched iOS app last week", who: "Founder", step: "Replied: interested", t: "ok" as Tone },
    { co: "Fieldnote HR", sig: "Raised seed round", who: "CTO", step: "Call booked Tue", t: "ok" as Tone },
  ];
  return (
    <Frame title="Weekly ops report — Demo SaaS support & sales desk" meta="2 support agents + 1 SDR · Mon–Fri, US hours">
      <p className="text-xs font-bold uppercase tracking-wide text-muted">Customer support</p>
      <div className="mt-2 grid gap-3 sm:grid-cols-4">
        <Stat value="860" label="Tickets handled" />
        <Stat value="3 min" label="First response" t="ok" />
        <Stat value="4.7/5" label="Customer rating" t="ok" />
        <Stat value="94%" label="Solved first time" />
      </div>
      <div className="mt-4 rounded-xl border border-line bg-white p-4 text-sm">
        <div className="flex flex-wrap items-center gap-2"><Pill t="info">Ticket #8812</Pill><span className="text-muted">Billing · answered in 2 min</span></div>
        <p className="mt-2 text-slate-700"><b>Customer:</b> I was charged twice this month.</p>
        <p className="mt-1 text-slate-700"><b>Agent:</b> Thanks for flagging this, Dana. I can see the duplicate charge of $49 on Dec 2 and have refunded it; it will show in 3–5 days. Your plan stays active, nothing else to do.</p>
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-wide text-muted">Sales development</p>
      <div className="mt-2 overflow-x-auto rounded-xl border border-line bg-white">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-2.5">Company</th><th className="px-4 py-2.5">Buying signal</th><th className="px-4 py-2.5">Contact</th><th className="px-4 py-2.5">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.co} className="border-b border-line last:border-0">
                <td className="px-4 py-2.5 font-semibold text-slate-900">{l.co}</td>
                <td className="px-4 py-2.5">{l.sig}</td>
                <td className="px-4 py-2.5 text-muted">{l.who}</td>
                <td className="px-4 py-2.5"><Pill t={l.t}>{l.step}</Pill></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Stat value="340" label="Personal emails sent" />
        <Stat value="9" label="Positive replies" t="ok" />
        <Stat value="4" label="Calls booked" t="ok" />
      </div>
    </Frame>
  );
}

const panels: Record<TabId, () => ReactElement> = {
  web: WebQa,
  mobile: MobileQa,
  api: ApiQa,
  "ai-test": AiTesting,
  "ai-build": AiBuild,
  support: SupportSales,
};

export function SampleWorkShowcase() {
  const [active, setActive] = useState<TabId>("web");
  const Panel = panels[active];
  return (
    <div>
      <div role="tablist" aria-label="Sample work" className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls="sample-panel"
            onClick={() => setActive(t.id)}
            className={`flex shrink-0 flex-col items-start rounded-xl border px-4 py-2.5 text-left transition ${
              active === t.id
                ? "border-brand bg-brand text-white shadow-md shadow-brand/25"
                : "border-line bg-white text-slate-800 hover:border-brand/40 hover:bg-sky-50"
            }`}
          >
            <span className={`text-[11px] font-bold uppercase tracking-wide ${active === t.id ? "text-blue-100" : "text-brand"}`}>{t.group}</span>
            <span className="text-sm font-bold">{t.label}</span>
          </button>
        ))}
      </div>
      <div id="sample-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-5">
        <Panel />
      </div>
      <p className="mt-3 text-xs text-muted">
        Sample deliverables. Products, names and numbers are made up; the format is what clients receive.
      </p>
    </div>
  );
}
