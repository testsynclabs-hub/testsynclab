"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { checkWebsite, type SiteCheckResult } from "@/lib/actions/site-check";

type Row = { label: string; value: string; good: boolean | null; tip?: string };

function rows(r: Extract<SiteCheckResult, { ok: true }>): Row[] {
  const broken = r.links.filter((l) => !l.ok).length;
  return [
    { label: "Page loads", value: `HTTP ${r.status}`, good: r.status < 400 },
    { label: "Secure (HTTPS)", value: r.https ? "Yes" : "No", good: r.https, tip: "Browsers mark non-HTTPS pages as “Not secure”." },
    {
      label: "Server response",
      value: `${(r.responseMs / 1000).toFixed(1)} s`,
      good: r.responseMs < 1500 ? true : r.responseMs < 3000 ? null : false,
      tip: "Time to download the page HTML from our server. Under 1.5 s is good.",
    },
    { label: "Page size (HTML)", value: `${r.htmlKb} KB`, good: r.htmlKb < 500 ? true : r.htmlKb < 1500 ? null : false },
    { label: "Mobile-ready (viewport tag)", value: r.hasViewport ? "Yes" : "Missing", good: r.hasViewport, tip: "Without it, phones show a zoomed-out desktop page." },
    { label: "Page title", value: r.title || "Missing", good: !!r.title && r.title.length <= 65 ? true : r.title ? null : false },
    { label: "Meta description", value: r.description ? `${r.description.length} characters` : "Missing", good: !!r.description },
    { label: "Main heading (H1)", value: r.h1Count === 1 ? "1" : `${r.h1Count}`, good: r.h1Count === 1 ? true : r.h1Count === 0 ? false : null, tip: "One H1 per page is best for SEO and screen readers." },
    {
      label: "Images without alt text",
      value: `${r.imagesMissingAlt} of ${r.imagesTotal}`,
      good: r.imagesMissingAlt === 0 ? true : r.imagesMissingAlt <= 3 ? null : false,
    },
    { label: "Broken links (first 25 checked)", value: `${broken}`, good: broken === 0 },
  ];
}

const dot = (g: boolean | null) => (g === true ? "bg-emerald-500" : g === false ? "bg-red-500" : "bg-amber-400");

export function WebsiteCheckTool() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<SiteCheckResult | null>(null);
  const [pending, start] = useTransition();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    start(async () => setResult(await checkWebsite(url)));
  };

  const ok = result && result.ok ? result : null;
  const list = ok ? rows(ok) : [];
  const issues = list.filter((r) => r.good === false).length;

  return (
    <div>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="site-url" className="sr-only">Website address</label>
        <input
          id="site-url"
          type="text"
          inputMode="url"
          autoComplete="url"
          required
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="yourwebsite.com"
          className="min-h-12 flex-1 rounded-xl border border-line bg-white px-4 text-base focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
        />
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 rounded-xl bg-brand px-6 font-bold text-white hover:bg-brand-deep disabled:opacity-60"
        >
          {pending ? "Checking… (up to 30 s)" : "Check my website"}
        </button>
      </form>

      {result && !result.ok && (
        <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800">{result.error}</p>
      )}

      {ok && (
        <div className="mt-8" aria-live="polite">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-brand-deep">
              {issues === 0 ? "No major issues on this page" : `${issues} issue${issues > 1 ? "s" : ""} found on this page`}
            </h2>
            <span className="break-all text-sm text-muted">{ok.finalUrl}</span>
          </div>
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {list.map((r) => (
              <li key={r.label} className="flex flex-wrap items-start gap-x-3 gap-y-1 px-4 py-3">
                <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${dot(r.good)}`} aria-hidden="true" />
                <span className="min-w-[12rem] flex-1">
                  <span className="font-semibold text-slate-900">{r.label}</span>
                  {r.tip && r.good !== true && <span className="block text-xs text-muted">{r.tip}</span>}
                </span>
                <span className="max-w-full break-words text-sm font-bold text-slate-700 sm:max-w-[50%] sm:text-right">{r.value}</span>
              </li>
            ))}
          </ul>

          {ok.links.some((l) => !l.ok) && (
            <div className="mt-6">
              <h3 className="font-bold text-slate-900">Links that failed</h3>
              <ul className="mt-2 space-y-1 text-sm">
                {ok.links.filter((l) => !l.ok).map((l) => (
                  <li key={l.url} className="flex flex-wrap gap-2">
                    <span className="rounded bg-red-100 px-2 font-mono text-xs font-bold text-red-800">{l.status ?? l.note}</span>
                    <span className="break-all text-slate-700">{l.url}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-3 text-xs text-muted">
            Checked {ok.links.length} of {ok.linksFound} links on this one page. Some sites block automated checks, so a failed link can work in a browser.
          </p>

          <div className="mt-8 rounded-2xl bg-brand-deep p-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="text-lg font-bold">This checked one page from a server. Your users click through every flow on real phones.</p>
              <p className="mt-1 text-blue-100">Get a free QA audit: real devices, checkout and forms, with screen recordings.</p>
            </div>
            <Link href="/contact?plan=audit&source=tool-website-check" className="mt-4 inline-flex shrink-0 rounded-xl bg-white px-5 py-3 font-bold text-brand-deep hover:bg-brand-soft sm:mt-0">
              Get the full QA report
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
