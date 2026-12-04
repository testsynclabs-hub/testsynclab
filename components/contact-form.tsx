"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import {
  AI_CONSULT_LABEL,
  isAiInquiry,
  planDisplayName,
} from "@/lib/cta";
import { submitContact } from "@/lib/actions/contact";
import type { ContactState } from "@/lib/contact-state";
import {
  contactThanksAbsoluteUrl,
  navigateFormSubmit,
} from "@/lib/formsubmit-navigate";
import { sendLeadFromBrowser } from "@/lib/send-lead-client";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";
import { readAdsAttribution } from "@/components/ads-utm";
import { explainNeed, productNeedOptions, toolOptions } from "@/lib/client-guide";
import { WantGet } from "@/components/client-guide";

function asString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

const initialContactState: ContactState = { status: "idle" };

type ContactFormProps = {
  plan?: string;
  source?: string;
  need?: string;
  tool?: string;
};

const inputClassName =
  "w-full rounded-xl border border-line bg-slate-50/80 px-4 py-3 text-slate-900 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/20";

function thanksUrl(plan: string, source: string) {
  const params = new URLSearchParams({
    plan: plan || "audit",
    source: source || "direct",
  });
  return `/contact/thanks?${params.toString()}`;
}

export function ContactForm({
  plan = "audit",
  source = "",
  need = "not-sure",
  tool = "not-sure",
}: ContactFormProps) {
  const aiMode = isAiInquiry(plan);
  const [selectedNeed, setSelectedNeed] = useState(need);
  const needHint = explainNeed(selectedNeed);
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    async (prev, formData) => {
      const fields = {
        name: asString(formData.get("name")),
        email: asString(formData.get("email")),
        company: asString(formData.get("company")),
        website: asString(formData.get("website")),
        role: asString(formData.get("role")),
        releaseDate: asString(formData.get("releaseDate")),
        plan: asString(formData.get("plan")) || plan,
        source: asString(formData.get("source")) || source,
        need: asString(formData.get("need")) || need,
        tool: asString(formData.get("tool")) || tool,
        message: asString(formData.get("message")),
      };
      const ads = readAdsAttribution();
      if (ads) {
        fields.source = `${fields.source || "direct"}/${ads}`.slice(0, 160);
        formData.set("source", fields.source);
      }

      const href = thanksUrl(fields.plan, fields.source);

      // Prefer server SMTP / Resend / Brevo so inbox mail has no FormSubmit “Sponsor” ad.
      const result = await submitContact(prev, formData);
      if (result.status === "success") {
        // Do not navigate inside the action — mobile browsers often ignore
        // location.assign during useActionState transitions and leave users
        // stuck on “Sending you to confirmation…”.
        return { ...result, redirectTo: href };
      }

      // Fallback only if server mail is not configured / fails — never when the
      // server rejected the request (validation, rate limit, foreign origin).
      if (result.status !== "delivery") {
        return result;
      }
      try {
        if (await sendLeadFromBrowser(fields)) {
          return { status: "success", redirectTo: href };
        }
      } catch {
        // AJAX FormSubmit is often CORS-blocked — try classic POST next.
      }

      // Classic FormSubmit POST bypasses fetch CORS. Visitor leaves briefly,
      // then returns via `_next` to /contact/thanks (Ads conversion page).
      try {
        navigateFormSubmit({
          fields: {
            name: fields.name,
            email: fields.email,
            _replyto: fields.email,
            _subject: `New lead (${fields.plan}): ${fields.name}${
              fields.company ? ` @ ${fields.company}` : ""
            }`,
            company: fields.company || "—",
            website: fields.website || "—",
            role: fields.role || "—",
            release_date: fields.releaseDate || "—",
            plan: fields.plan,
            source: fields.source || "direct",
            need: fields.need || "—",
            tool: fields.tool || "—",
            message: fields.message,
            from_name: SITE_NAME,
            _cc: SITE_EMAIL,
          },
          nextUrl: contactThanksAbsoluteUrl(fields.plan, fields.source),
          endpoint: "id",
        });
        return { status: "success" };
      } catch {
        // Fall through to server error message.
      }

      return result;
    },
    initialContactState,
  );

  const redirectTo =
    state.status === "success"
      ? state.redirectTo || thanksUrl(plan, source || "direct")
      : null;

  useEffect(() => {
    if (!redirectTo) return;
    const timer = window.setTimeout(() => {
      window.location.replace(redirectTo);
    }, 50);
    return () => window.clearTimeout(timer);
  }, [redirectTo]);

  if (state.status === "success" && redirectTo) {
    return (
      <div
        className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-8 text-center shadow-sm"
        role="status"
        aria-live="polite"
      >
        <p className="text-sm font-medium text-emerald-900">
          Request received — opening confirmation…
        </p>
        <Link
          href={redirectTo}
          className="mt-5 inline-flex items-center justify-center rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 hover:bg-brand-deep"
        >
          Continue to confirmation
        </Link>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="relative rounded-2xl border border-line bg-white p-6 shadow-xl shadow-brand/10 sm:p-8"
    >
      <input type="hidden" name="plan" value={plan} />
      <input type="hidden" name="source" value={source} />
      {/* Spam trap. Name/label deliberately match nothing browsers autofill
          (mobile autofill filled the old "company_website" trap and dropped real leads). */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="tsl_trap_field">Leave this field empty</label>
        <input
          id="tsl_trap_field"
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
        <p
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          role="alert"
        >
          Please complete name, a valid work email, and a short message before
          submitting.
        </p>
      ) : null}
      {state.status === "rate_limited" ? (
        <p
          className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-950"
          role="alert"
        >
          {state.message ||
            "Too many submissions from this network. Please try again later."}
        </p>
      ) : null}
      {state.status === "delivery" ? (
        <p
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          role="alert"
        >
          {state.message || "We could not send that just now."} Email us
          directly at{" "}
          <a className="font-semibold underline" href={`mailto:${SITE_EMAIL}`}>
            {SITE_EMAIL}
          </a>{" "}
          and we&apos;ll pick it up.
        </p>
      ) : null}

      {plan !== "general" && plan !== "audit" ? (
        <p className="mb-5 rounded-xl border border-brand/20 bg-brand-soft/50 px-4 py-3 text-sm font-medium text-brand-deep">
          Selected: <span className="font-bold">{planDisplayName(plan)}</span>
        </p>
      ) : null}

      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Alex Morgan"
              className={inputClassName}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="alex@company.com"
              className={inputClassName}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="company"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Acme Inc."
              className={inputClassName}
            />
          </div>
          <div>
            <label
              htmlFor="website"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Website or staging URL
            </label>
            <input
              id="website"
              name="website"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="https://app.yourproduct.com"
              className={inputClassName}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="role"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Your role
            </label>
            <input
              id="role"
              name="role"
              type="text"
              autoComplete="organization-title"
              placeholder="Founder, PM, Eng lead…"
              className={inputClassName}
            />
          </div>
          <div>
            <label
              htmlFor="releaseDate"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              When do you need to start?
            </label>
            <input
              id="releaseDate"
              name="releaseDate"
              type="text"
              placeholder="e.g. next week, Jan 10, or ASAP"
              className={inputClassName}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="need"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              What do you need help with?
            </label>
            <select
              id="need"
              name="need"
              value={selectedNeed}
              onChange={(event) => setSelectedNeed(event.target.value)}
              className={inputClassName}
            >
              {productNeedOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="tool"
              className="mb-1.5 block text-sm font-semibold text-slate-700"
            >
              Tool or platform
            </label>
            <select
              id="tool"
              name="tool"
              defaultValue={tool}
              className={inputClassName}
            >
              {toolOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!aiMode ? (
          <WantGet
            className="rounded-xl border border-brand/15 bg-brand-soft/40 px-4 py-3"
            want={needHint.plain}
            get={needHint.fit}
          />
        ) : null}

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            {aiMode
              ? "What AI surface should we test?"
              : "In your own words"}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder={
              aiMode
                ? "Chatbot / RAG / agent, stack, and failure modes that worry you..."
                : "e.g. test our app before launch, build a WhatsApp chatbot, 2 support agents for our Shopify store, or a CSM for US hours — say it in your own words."
            }
            className={`${inputClassName} resize-y`}
          />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex w-full items-center justify-center rounded-xl bg-brand px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-deep hover:shadow-2xl hover:shadow-brand/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-70"
        >
          {pending
            ? "Submitting…"
            : aiMode
              ? AI_CONSULT_LABEL
              : `Talk to an expert`}
        </button>
        <p className="text-center text-xs text-muted">
          Stays on this page. Goes to {SITE_EMAIL}. No commitment. Response
          within 24 hours on business days.
        </p>
      </div>
    </form>
  );
}
