"use client";

import Link from "next/link";
import { useMemo, useState, type ChangeEvent } from "react";

type Fmt = "markdown" | "jira" | "plain";
const SEVERITIES = ["Critical", "Major", "Minor", "Trivial"] as const;

const empty = {
  title: "",
  severity: "Major" as (typeof SEVERITIES)[number],
  device: "",
  browser: "",
  version: "",
  url: "",
  steps: "",
  expected: "",
  actual: "",
  frequency: "Every time",
  evidence: "",
  notes: "",
};

const sample = {
  title: "Back button after payment creates a duplicate order",
  severity: "Critical" as const,
  device: "Pixel 8, Android 14",
  browser: "Chrome 131",
  version: "v2.4 (staging)",
  url: "https://staging.example.com/checkout",
  steps: "Add any product to the cart\nGo to checkout and pay with test card 4242 4242 4242 4242\nOn the confirmation page, press the browser back button\nTap “Place order” again",
  expected: "The app shows the existing order. No second charge.",
  actual: "A second order is created and the card is charged twice.",
  frequency: "Every time",
  evidence: "https://example.com/recording.mp4",
  notes: "Also happens on desktop Chrome.",
};

function lines(s: string) {
  return s.split("\n").map((l) => l.replace(/^\s*(\d+[.)]|[-*•])\s*/, "").trim()).filter(Boolean);
}

function build(f: typeof empty, fmt: Fmt) {
  const env = [f.device && `Device/OS: ${f.device}`, f.browser && `Browser: ${f.browser}`, f.version && `App version: ${f.version}`, f.url && `URL: ${f.url}`].filter(Boolean) as string[];
  const steps = lines(f.steps);
  if (fmt === "jira") {
    return [
      `h2. ${f.title || "Untitled bug"}`,
      `*Severity:* ${f.severity}    *Frequency:* ${f.frequency}`,
      env.length ? `h3. Environment\n${env.map((e) => `* ${e}`).join("\n")}` : "",
      `h3. Steps to reproduce\n${steps.map((s) => `# ${s}`).join("\n")}`,
      `h3. Expected result\n${f.expected}`,
      `h3. Actual result\n${f.actual}`,
      f.evidence ? `h3. Evidence\n${f.evidence}` : "",
      f.notes ? `h3. Notes\n${f.notes}` : "",
    ].filter(Boolean).join("\n\n");
  }
  if (fmt === "plain") {
    return [
      `BUG: ${f.title || "Untitled bug"}`,
      `Severity: ${f.severity} | Frequency: ${f.frequency}`,
      env.length ? `ENVIRONMENT\n${env.join("\n")}` : "",
      `STEPS TO REPRODUCE\n${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
      `EXPECTED\n${f.expected}`,
      `ACTUAL\n${f.actual}`,
      f.evidence ? `EVIDENCE\n${f.evidence}` : "",
      f.notes ? `NOTES\n${f.notes}` : "",
    ].filter(Boolean).join("\n\n");
  }
  return [
    `## ${f.title || "Untitled bug"}`,
    `**Severity:** ${f.severity} · **Frequency:** ${f.frequency}`,
    env.length ? `### Environment\n${env.map((e) => `- ${e}`).join("\n")}` : "",
    `### Steps to reproduce\n${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
    `### Expected result\n${f.expected}`,
    `### Actual result\n${f.actual}`,
    f.evidence ? `### Evidence\n${f.evidence}` : "",
    f.notes ? `### Notes\n${f.notes}` : "",
  ].filter(Boolean).join("\n\n");
}

function hints(f: typeof empty) {
  const h: string[] = [];
  if (f.title && f.title.trim().split(/\s+/).length < 4) h.push("Make the title say what breaks and where, e.g. “Coupon fails when pasted with a trailing space”.");
  if (/\b(broken|doesn'?t work|not working|issue|bug)\b/i.test(f.title) && f.title.split(" ").length < 6) h.push("Words like “broken” or “not working” don't tell a developer what happened.");
  if (lines(f.steps).length < 2) h.push("Add at least 2 numbered steps so anyone can reproduce it.");
  if (!f.expected.trim() || !f.actual.trim()) h.push("Fill in both expected and actual results.");
  if (!f.device.trim() && !f.browser.trim()) h.push("Add the device or browser. Many bugs only happen on one.");
  if (!f.evidence.trim()) h.push("A screenshot or screen recording link saves a lot of back-and-forth.");
  return h;
}

const input = "min-h-11 w-full rounded-xl border border-line bg-white px-3 py-2 text-base focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export function BugReportTool() {
  const [f, setF] = useState(empty);
  const [fmt, setFmt] = useState<Fmt>("markdown");
  const [copied, setCopied] = useState(false);
  const out = useMemo(() => build(f, fmt), [f, fmt]);
  const tips = hints(f);
  const set = (k: keyof typeof empty) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(out);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4 rounded-2xl border border-line bg-white p-6">
        <div className="flex flex-wrap justify-between gap-2">
          <button type="button" onClick={() => setF(sample)} className="text-sm font-bold text-brand hover:text-brand-deep">Fill with an example</button>
          <button type="button" onClick={() => setF(empty)} className="text-sm font-bold text-muted hover:text-slate-900">Clear</button>
        </div>
        <div><label htmlFor="b-title" className="text-sm font-bold">Title</label><input id="b-title" className={input} value={f.title} onChange={set("title")} placeholder="What breaks, and where" /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="b-sev" className="text-sm font-bold">Severity</label>
            <select id="b-sev" className={input} value={f.severity} onChange={set("severity")}>{SEVERITIES.map((s) => <option key={s}>{s}</option>)}</select></div>
          <div><label htmlFor="b-freq" className="text-sm font-bold">How often</label>
            <select id="b-freq" className={input} value={f.frequency} onChange={set("frequency")}>{["Every time", "Sometimes", "Once"].map((s) => <option key={s}>{s}</option>)}</select></div>
          <div><label htmlFor="b-dev" className="text-sm font-bold">Device / OS</label><input id="b-dev" className={input} value={f.device} onChange={set("device")} placeholder="iPhone 15, iOS 18" /></div>
          <div><label htmlFor="b-br" className="text-sm font-bold">Browser</label><input id="b-br" className={input} value={f.browser} onChange={set("browser")} placeholder="Safari 18" /></div>
          <div><label htmlFor="b-ver" className="text-sm font-bold">App version</label><input id="b-ver" className={input} value={f.version} onChange={set("version")} placeholder="v2.4" /></div>
          <div><label htmlFor="b-url" className="text-sm font-bold">Page URL</label><input id="b-url" className={input} value={f.url} onChange={set("url")} placeholder="https://…" /></div>
        </div>
        <div><label htmlFor="b-steps" className="text-sm font-bold">Steps to reproduce <span className="font-normal text-muted">(one per line)</span></label><textarea id="b-steps" rows={4} className={input} value={f.steps} onChange={set("steps")} /></div>
        <div><label htmlFor="b-exp" className="text-sm font-bold">Expected result</label><textarea id="b-exp" rows={2} className={input} value={f.expected} onChange={set("expected")} /></div>
        <div><label htmlFor="b-act" className="text-sm font-bold">Actual result</label><textarea id="b-act" rows={2} className={input} value={f.actual} onChange={set("actual")} /></div>
        <div><label htmlFor="b-ev" className="text-sm font-bold">Screenshot / recording link</label><input id="b-ev" className={input} value={f.evidence} onChange={set("evidence")} /></div>
        <div><label htmlFor="b-notes" className="text-sm font-bold">Notes</label><textarea id="b-notes" rows={2} className={input} value={f.notes} onChange={set("notes")} /></div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Output format">
          {(["markdown", "jira", "plain"] as Fmt[]).map((k) => (
            <button key={k} type="button" role="tab" aria-selected={fmt === k} onClick={() => setFmt(k)}
              className={`min-h-10 rounded-lg border px-4 text-sm font-bold ${fmt === k ? "border-brand bg-brand text-white" : "border-line bg-white text-slate-700"}`}>
              {k === "markdown" ? "GitHub / Linear" : k === "jira" ? "Jira" : "Plain text"}
            </button>
          ))}
          <button type="button" onClick={copy} className="ml-auto min-h-10 rounded-lg bg-brand-deep px-4 text-sm font-bold text-white">{copied ? "Copied" : "Copy"}</button>
        </div>
        <pre className="min-h-[18rem] overflow-x-auto whitespace-pre-wrap rounded-2xl bg-slate-900 p-5 text-sm leading-relaxed text-slate-100">{out}</pre>
        {tips.length > 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <p className="font-bold text-amber-900">Make it easier to fix</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-900">{tips.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        )}
        <div className="rounded-2xl bg-brand-deep p-5 text-white">
          <p className="font-bold">Want reports like this on every release?</p>
          <p className="mt-1 text-sm text-blue-100">Our testers write them for you, with recordings, on real devices. QA plans start at $449/month.</p>
          <Link href="/contact?plan=audit&source=tool-bug-report" className="mt-3 inline-flex rounded-xl bg-white px-5 py-2.5 font-bold text-brand-deep hover:bg-brand-soft">Get a free QA audit</Link>
        </div>
      </div>
    </div>
  );
}
