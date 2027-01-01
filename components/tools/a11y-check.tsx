"use client";

import Link from "next/link";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { checkAccessibility, type A11yCheckResult, type A11yFinding } from "@/lib/actions/a11y-check";

type Ok = Extract<A11yCheckResult, { ok: true }>;

const statusStyle: Record<A11yFinding["status"], { dot: string; label: string }> = {
  fail: { dot: "bg-red-600", label: "Fail" },
  warn: { dot: "bg-amber-500", label: "Check" },
  info: { dot: "bg-slate-400", label: "Info" },
  pass: { dot: "bg-emerald-600", label: "Pass" },
};

const sevStyle: Record<A11yFinding["severity"], string> = {
  critical: "bg-red-100 text-red-900",
  serious: "bg-orange-100 text-orange-900",
  moderate: "bg-blue-100 text-blue-900",
  minor: "bg-slate-100 text-slate-800",
};

function reportText(r: Ok) {
  const lines = [
    `Accessibility quick-check: ${r.finalUrl}`,
    `Score: ${r.score}/100 (${r.grade}) — automated check of one page, WCAG 2.2 AA`,
    "",
  ];
  for (const f of r.findings.filter((x) => x.status === "fail" || x.status === "warn")) {
    lines.push(`[${f.status === "fail" ? "FAIL" : "CHECK"} · ${f.severity}] ${f.title} (WCAG ${f.wcag})`);
    lines.push(`  ${f.detail}`);
    if (f.examples.length) lines.push(`  Examples: ${f.examples.join("; ")}`);
    lines.push(`  Fix: ${f.fix}`);
    lines.push("");
  }
  lines.push("Checked with the free TestSync Lab accessibility checker (testsynclab.com/tools/accessibility-checker).");
  return lines.join("\n");
}

export function A11yCheckTool() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<A11yCheckResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [pending, start] = useTransition();
  const headingRef = useRef<HTMLHeadingElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);
    start(async () => {
      const r = await checkAccessibility(url);
      setResult(r);
      requestAnimationFrame(() => headingRef.current?.focus());
    });
  };

  const ok = result && result.ok ? result : null;
  const fails = ok ? ok.findings.filter((f) => f.status === "fail") : [];
  const warns = ok ? ok.findings.filter((f) => f.status === "warn") : [];
  const passes = ok ? ok.findings.filter((f) => f.status === "pass") : [];
  const ringColor = ok ? (ok.score >= 85 ? "text-emerald-600" : ok.score >= 60 ? "text-amber-500" : "text-red-600") : "";

  const copy = async () => {
    if (!ok) return;
    try {
      await navigator.clipboard.writeText(reportText(ok));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="a11y-url" className="sr-only">Website address to check</label>
        <input
          id="a11y-url"
          type="text"
          inputMode="url"
          autoComplete="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="yourstore.com"
          className="min-h-12 flex-1 rounded-xl border border-line bg-white px-4 text-base focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
        />
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 rounded-xl bg-brand px-6 font-bold text-white hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
        >
          {pending ? "Checking…" : "Check accessibility"}
        </button>
      </form>
      <p className="mt-2 text-xs text-muted">Free, no sign-up. Checks one page against common WCAG 2.2 AA failures.</p>

      <div aria-live="polite">
        {result && !result.ok && (
          <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">{result.error}</p>
        )}
      </div>

      {ok && (
        <section className="mt-8" aria-labelledby="a11y-result-heading">
          <div className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-5 sm:flex-row sm:items-center">
            <div className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-8 border-current ${ringColor}`}>
              <span className="text-3xl font-extrabold leading-none text-slate-900">{ok.score}</span>
              <span className="text-xs font-semibold text-slate-600">/ 100</span>
            </div>
            <div className="min-w-0 flex-1">
              <h2 ref={headingRef} tabIndex={-1} id="a11y-result-heading" className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-brand-deep focus:outline-none">
                {ok.grade}: {fails.length} failed, {warns.length} to check, {passes.length} passed
              </h2>
              <p className="mt-1 break-all text-sm text-muted">{ok.finalUrl}</p>
              <button type="button" onClick={copy} className="mt-3 rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-brand-deep hover:bg-brand-soft">
                {copied ? "Copied. Paste it to your developer" : "Copy results for your developer"}
              </button>
            </div>
          </div>

          {ok.overlay && (
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>This site uses {ok.overlay}.</strong> Accessibility widgets can&apos;t fix problems in the page code, like the ones below. Legal complaints have been filed against sites that relied on them.
            </p>
          )}
          {ok.looksClientRendered && (
            <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              This page builds most of its content with JavaScript, so some elements may not have been visible to this check. A manual review covers what the browser actually shows.
            </p>
          )}

          <h3 className="mt-8 text-lg font-bold text-slate-900">Findings</h3>
          <ul className="mt-3 space-y-3">
            {[...fails, ...warns].map((f) => (
              <li key={f.id} className="rounded-2xl border border-line bg-white p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${statusStyle[f.status].dot}`} aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-700">{statusStyle[f.status].label}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${sevStyle[f.severity]}`}>{f.severity}</span>
                  <span className="text-xs text-muted">WCAG {f.wcag}</span>
                </div>
                <p className="mt-2 font-semibold text-slate-900">{f.title}{typeof f.count === "number" && f.count > 0 ? ` (${f.count})` : ""}</p>
                <p className="mt-1 text-sm text-slate-700">{f.detail}</p>
                {f.examples.length > 0 && (
                  <ul className="mt-2 space-y-1" aria-label="Examples">
                    {f.examples.map((ex) => (
                      <li key={ex} className="break-all rounded bg-slate-50 px-2 py-1 font-mono text-xs text-slate-800">{ex}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 text-sm"><span className="font-semibold text-emerald-800">How to fix: </span><span className="text-slate-700">{f.fix}</span></p>
              </li>
            ))}
          </ul>

          {passes.length > 0 && (
            <details className="mt-4 rounded-2xl border border-line bg-white p-4">
              <summary className="cursor-pointer font-semibold text-slate-900">{passes.length} checks passed</summary>
              <ul className="mt-2 space-y-1 text-sm text-slate-700">
                {passes.map((f) => (
                  <li key={f.id}>✓ {f.title} <span className="text-xs text-muted">({f.wcag})</span></li>
                ))}
              </ul>
            </details>
          )}

          <div className="mt-8 rounded-2xl bg-brand-deep p-6 text-white">
            <h3 className="text-xl font-bold">Automated checks find only part of the problem</h3>
            <p className="mt-2 text-blue-100">
              Tools like this one catch roughly a third of accessibility issues. The rest need a person: can you reach &ldquo;Add to bag&rdquo; with a keyboard, does the screen reader announce errors at checkout, is focus trapped in pop-ups, can you read text over images?
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact?plan=audit&source=tool-a11y-check" className="inline-flex justify-center rounded-xl bg-white px-5 py-3 font-bold text-brand-deep hover:bg-brand-soft">
                Get a free manual review
              </Link>
              <Link href="/accessibility-testing-services" className="inline-flex justify-center rounded-xl border border-white/60 px-5 py-3 font-bold text-white hover:bg-white/10">
                Full audit and fixes, from $699
              </Link>
            </div>
            <p className="mt-3 text-sm text-blue-100">A tester checks your homepage and one key journey with a screen reader and keyboard, and sends you the findings within 2 business days.</p>
          </div>
        </section>
      )}
    </div>
  );
}
