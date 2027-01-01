"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { submitContact } from "@/lib/actions/contact";
import type { ContactState } from "@/lib/contact-state";
import { sendLeadFromBrowser } from "@/lib/send-lead-client";
import { readAdsAttribution } from "@/components/ads-utm";
import { SITE_EMAIL } from "@/lib/site";

function asString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

const initial: ContactState = { status: "idle" };

const inputClass =
  "w-full rounded-xl border border-line bg-slate-50/80 px-4 py-3 text-slate-900 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20";

type QuickLeadFormProps = {
  plan: string;
  source: string;
  /** Where to send the visitor after a successful submit. */
  redirectTo: string;
  submitLabel: string;
  /** Show the website + "what to test" fields (audit). Off = name + email only (checklist). */
  full?: boolean;
  /** Message used when the form has no message field. */
  defaultMessage?: string;
};

export function QuickLeadForm({
  plan,
  source,
  redirectTo,
  submitLabel,
  full = true,
  defaultMessage = "",
}: QuickLeadFormProps) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    async (prev, formData) => {
      if (!full) formData.set("message", defaultMessage);
      const fields = {
        name: asString(formData.get("name")),
        email: asString(formData.get("email")),
        company: "",
        website: asString(formData.get("website")),
        role: "",
        releaseDate: "",
        plan,
        source: asString(formData.get("source")) || source,
        message: asString(formData.get("message")) || defaultMessage,
      };
      const ads = readAdsAttribution();
      if (ads) {
        fields.source = `${fields.source || "direct"}/${ads}`.slice(0, 160);
        formData.set("source", fields.source);
      }
      const result = await submitContact(prev, formData);
      if (result.status === "success") return { ...result, redirectTo };
      if (result.status !== "delivery") return result;
      try {
        if (await sendLeadFromBrowser(fields)) return { status: "success", redirectTo };
      } catch {
        // fall through
      }
      return result;
    },
    initial,
  );

  const done = state.status === "success" ? state.redirectTo || redirectTo : null;

  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => window.location.replace(done), 50);
    return () => window.clearTimeout(t);
  }, [done]);

  if (done) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-8 text-center" role="status" aria-live="polite">
        <p className="text-sm font-medium text-emerald-900">Got it. Opening the next page…</p>
        <Link
          href={done}
          className="mt-4 inline-flex rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-deep"
        >
          Continue
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="relative space-y-4">
      <input type="hidden" name="plan" value={plan} />
      <input type="hidden" name="source" value={source} />
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`trap-${source}`}>Leave this field empty</label>
        <input
          id={`trap-${source}`}
          name="tsl_trap_field"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
          data-1p-ignore
          data-lpignore="true"
          defaultValue=""
        />
      </div>

      {state.status === "validation" ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">
          Please add your name and a valid email{full ? ", and tell us what to test" : ""}.
        </p>
      ) : null}
      {state.status === "rate_limited" ? (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950" role="alert">
          {state.message || "Too many submissions from this network. Please try again later."}
        </p>
      ) : null}
      {state.status === "delivery" ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">
          We couldn&apos;t send that just now. Email us at{" "}
          <a className="font-semibold underline" href={`mailto:${SITE_EMAIL}`}>
            {SITE_EMAIL}
          </a>
          .
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`name-${source}`} className="mb-1.5 block text-sm font-semibold text-slate-800">
            Name
          </label>
          <input id={`name-${source}`} name="name" required autoComplete="name" className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor={`email-${source}`} className="mb-1.5 block text-sm font-semibold text-slate-800">
            Work email
          </label>
          <input
            id={`email-${source}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="you@company.com"
          />
        </div>
      </div>

      {full ? (
        <>
          <div>
            <label htmlFor={`website-${source}`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              Website or app link
            </label>
            <input
              id={`website-${source}`}
              name="website"
              autoComplete="url"
              className={inputClass}
              placeholder="https://yourproduct.com or App Store link"
            />
          </div>
          <div>
            <label htmlFor={`message-${source}`} className="mb-1.5 block text-sm font-semibold text-slate-800">
              What do you want tested?
            </label>
            <textarea
              id={`message-${source}`}
              name="message"
              required
              rows={4}
              className={`${inputClass} resize-y`}
              placeholder="e.g. checkout on mobile before our sale, sign-up and payments before launch, our AI chatbot"
            />
          </div>
        </>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-xl bg-brand px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-deep disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}
