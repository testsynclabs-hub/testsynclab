"use server";

import nodemailer from "nodemailer";
import { leadAlertText, sendWhatsAppAlert } from "@/lib/whatsapp-alert";
import type { ContactState } from "@/lib/contact-state";
import {
  clampText,
  clientKey,
  safeFirstName,
  singleLine,
  escapeHtml,
  isValidEmail,
  rateLimit,
  sanitizePlan,
  sanitizeSource,
} from "@/lib/security";
import { assertTrustedOrigin } from "@/lib/request-guards";
import { leadMailTargets, smtpPassword } from "@/lib/lead-inbox";
import { SITE_NAME } from "@/lib/site";
import { sanitizeHeardFrom, sanitizeNeed, sanitizeTool } from "@/lib/client-guide";

function asString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

type LeadFields = {
  name: string;
  email: string;
  company: string;
  website: string;
  role: string;
  releaseDate: string;
  plan: string;
  source: string;
  need: string;
  tool: string;
  heardFrom: string;
  message: string;
};

function leadText(fields: LeadFields) {
  return [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Company: ${fields.company || "—"}`,
    `Website: ${fields.website || "—"}`,
    `Role: ${fields.role || "—"}`,
    `Start by: ${fields.releaseDate || "—"}`,
    `Plan: ${fields.plan}`,
    `Need: ${fields.need || "—"}`,
    `Tool: ${fields.tool || "—"}`,
    `Source: ${fields.source || "direct"}`,
    `Heard about us: ${fields.heardFrom || "—"}`,
    "",
    fields.message,
  ].join("\n");
}

function leadHtml(fields: LeadFields) {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:8px 12px;color:#64748b;font:600 13px/1.4 ui-sans-serif,system-ui">${label}</td><td style="padding:8px 12px;color:#0f172a;font:400 13px/1.4 ui-sans-serif,system-ui">${escapeHtml(value)}</td></tr>`;

  return `<!doctype html><html><body style="margin:0;background:#f8fafc;padding:24px">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #e2e8f0;border-radius:16px">
    <tr><td style="padding:20px 24px;border-bottom:1px solid #e2e8f0">
      <div style="font:800 18px/1.2 ui-sans-serif,system-ui;color:#1e3a8a">${escapeHtml(SITE_NAME)} website lead</div>
      <div style="margin-top:6px;font:500 13px/1.4 ui-sans-serif,system-ui;color:#64748b">New form submission</div>
    </td></tr>
    <tr><td style="padding:8px 12px">
      <table width="100%" cellpadding="0" cellspacing="0">
        ${row("Name", fields.name)}
        ${row("Email", fields.email)}
        ${row("Company", fields.company || "—")}
        ${row("Website", fields.website || "—")}
        ${row("Role", fields.role || "—")}
        ${row("Start by", fields.releaseDate || "—")}
        ${row("Plan", fields.plan)}
        ${row("Need", fields.need || "—")}
        ${row("Tool", fields.tool || "—")}
        ${row("Source", fields.source || "direct")}
        ${row("Heard about us", fields.heardFrom || "—")}
      </table>
    </td></tr>
    <tr><td style="padding:16px 24px 24px">
      <div style="font:600 13px/1.4 ui-sans-serif,system-ui;color:#64748b;margin-bottom:8px">Message</div>
      <div style="white-space:pre-wrap;font:400 14px/1.6 ui-sans-serif,system-ui;color:#0f172a">${escapeHtml(fields.message)}</div>
    </td></tr>
  </table>
  </body></html>`;
}

async function sendViaSmtp(options: {
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}) {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = smtpPassword();
  if (!host || !user || !pass) return false;

  const { all } = leadMailTargets();
  const preferredPort = Number(process.env.SMTP_PORT || "465");
  const attempts = [
    { port: preferredPort, secure: preferredPort === 465 },
    { port: 587, secure: false },
    { port: 465, secure: true },
  ].filter(
    (attempt, index, list) =>
      list.findIndex((item) => item.port === attempt.port) === index,
  );

  let lastError: unknown;
  for (const attempt of attempts) {
    try {
      const requireTLS =
        process.env.SMTP_REQUIRE_TLS === "true" ||
        (process.env.SMTP_REQUIRE_TLS !== "false" && !attempt.secure);

      const transporter = nodemailer.createTransport({
        host,
        port: attempt.port,
        secure: attempt.secure,
        requireTLS,
        auth: { user, pass },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
      });

      await transporter.sendMail({
        from: `"${SITE_NAME} Website" <${user}>`,
        to: all,
        replyTo: options.replyTo,
        subject: options.subject,
        text: options.text,
        html: options.html,
      });
      return true;
    } catch (error) {
      lastError = error;
    }
  }

  console.error("SMTP delivery failed", lastError);
  return false;
}

async function sendViaResend(options: {
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}) {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) return false;

  const from =
    process.env.RESEND_FROM?.trim() ||
    `${SITE_NAME} Website <onboarding@resend.dev>`;

  const { all } = leadMailTargets();

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: all,
      reply_to: options.replyTo,
      subject: options.subject,
      text: options.text,
      html: options.html,
    }),
  });

  if (!response.ok) {
    console.error("Resend error", response.status, await response.text());
    return false;
  }

  return true;
}

async function sendViaBrevo(options: {
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}) {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) return false;

  const { all, to } = leadMailTargets();
  const fromEmail =
    process.env.BREVO_FROM?.trim() ||
    process.env.SMTP_USER?.trim() ||
    to;

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "api-key": apiKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      sender: { name: `${SITE_NAME} Website`, email: fromEmail },
      to: all.map((email) => ({ email, name: SITE_NAME })),
      replyTo: { email: options.replyTo },
      subject: options.subject,
      textContent: options.text,
      htmlContent: options.html,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    console.error("Brevo error", response.status, body);
    return false;
  }

  return true;
}

/** Short, plan-aware "we got it" email to the person who filled the form. Best-effort; OFF unless LEAD_AUTO_REPLY=true (personal replies preferred). */
function confirmationCopy(fields: LeadFields) {
  const first = safeFirstName(fields.name);
  const plan = fields.plan;
  let next =
    "A TestSync Lab specialist will reply within 24 hours on business days with a short plan, the right package, and a price.";
  let link = "https://www.testsynclab.com/pricing";
  if (plan.startsWith("support") || plan.startsWith("sales")) {
    next =
      "We will reply within 24 hours on business days with what to automate with AI, what needs a person, and the plan that fits — from $99/month.";
    link = "https://www.testsynclab.com/ai-support-sales";
  } else if (plan.startsWith("build") || plan.startsWith("hire")) {
    next =
      "We will reply within 24 hours on business days with a simple plan, a fixed price, and a delivery date for what you want built.";
    link = "https://www.testsynclab.com/ai-development";
  } else if (plan === "audit") {
    next =
      "We will reply within 24 hours on business days with your free QA audit: the riskiest journeys in your product and what we would test first.";
  }
  const text = [
    `Hi ${first},`,
    "",
    `Thanks for contacting ${SITE_NAME} — we have received your request.`,
    "",
    next,
    "",
    "If you have a link, staging URL, or document that would help, simply reply to this email and attach it.",
    "",
    `In the meantime, our plans and prices are here: ${link}`,
    "",
    "Best regards,",
    `${SITE_NAME}`,
    "QA testing · AI chatbots & development · Support & sales teams",
    "info@testsynclab.com · https://www.testsynclab.com",
    "",
    "You are receiving this one-time message because this email address was entered on our contact form.",
  ].join("\n");
  const html = text
    .split("\n")
    .map((line) => (line ? `<p style="margin:0 0 10px;font:14px/1.6 ui-sans-serif,system-ui,sans-serif;color:#0f172a">${escapeHtml(line)}</p>` : ""))
    .join("");
  return { subject: `We received your request — ${SITE_NAME}`, text, html };
}

async function sendConfirmation(fields: LeadFields) {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = smtpPassword();
  if (!host || !user || !pass || process.env.LEAD_AUTO_REPLY !== "true") return;
  const { subject, text, html } = confirmationCopy(fields);
  const port = Number(process.env.SMTP_PORT || "465");
  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    });
    await transporter.sendMail({
      from: `"${SITE_NAME}" <${user}>`,
      to: fields.email,
      replyTo: leadMailTargets().to,
      subject,
      text,
      html,
    });
  } catch (error) {
    console.error("Lead confirmation email failed", error);
  }
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  if (!(await assertTrustedOrigin())) {
    // Not "delivery": the browser must not retry through another channel.
    return {
      status: "rate_limited",
      message: "This form can only be submitted from testsynclab.com.",
    };
  }

  // Spam trap filled: still deliver (tagged) so an autofilled real lead is never lost.
  const suspected = Boolean(asString(formData.get("tsl_trap_field")));

  const limited = rateLimit(await clientKey("contact"), 8, 60 * 60 * 1000);
  if (!limited.ok) {
    return {
      status: "rate_limited",
      message: "Too many submissions from this network. Please try again later.",
    };
  }

  const name = singleLine(asString(formData.get("name")), 120);
  const email = clampText(asString(formData.get("email")), 254);
  const company = singleLine(asString(formData.get("company")), 160);
  const website = singleLine(asString(formData.get("website")), 300);
  const role = singleLine(asString(formData.get("role")), 120);
  const releaseDate = singleLine(asString(formData.get("releaseDate")), 80);
  const message = clampText(asString(formData.get("message")), 5000);
  const plan = sanitizePlan(asString(formData.get("plan")) || "audit");
  const source = sanitizeSource(asString(formData.get("source")));
  const need = sanitizeNeed(asString(formData.get("need")));
  const tool = sanitizeTool(asString(formData.get("tool")));
  const heardFrom = sanitizeHeardFrom(asString(formData.get("heardFrom")));

  if (!name || !email || !message || !isValidEmail(email)) {
    return { status: "validation" };
  }

  const fields: LeadFields = {
    name,
    email,
    company,
    website,
    role,
    releaseDate,
    plan,
    source,
    need,
    tool,
    heardFrom,
    message,
  };
  const subject = `${suspected ? "[Possible spam] " : ""}New lead (${plan}): ${name}${company ? ` @ ${company}` : ""}`;
  const text = leadText(fields);
  const html = leadHtml(fields);

  const smtpReady = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      smtpPassword(),
  );
  const resendReady = Boolean(process.env.RESEND_API_KEY?.trim());
  const brevoReady = Boolean(process.env.BREVO_API_KEY?.trim());

  if (!smtpReady && !resendReady && !brevoReady) {
    console.error(
      "Lead mail skipped: no SMTP_HOST/SMTP_USER/SMTP_PASS, RESEND_API_KEY, or BREVO_API_KEY on this deploy",
    );
  }

  // WhatsApp alert runs alongside email delivery (best-effort, never blocks success).
  const leadAlert = sendWhatsAppAlert(
    leadAlertText({ plan, need, source: heardFrom ? `${source} (heard: ${heardFrom})` : source, company }),
  ).catch(() => undefined);

  const attempts = [
    { name: "smtp", send: sendViaSmtp },
    { name: "resend", send: sendViaResend },
    { name: "brevo", send: sendViaBrevo },
  ] as const;

  for (const attempt of attempts) {
    try {
      if (await attempt.send({ replyTo: email, subject, text, html })) {
        console.info("Lead emailed via", attempt.name, {
          plan,
          email,
          to: leadMailTargets().all,
        });
        if (!suspected) await sendConfirmation(fields);
        await leadAlert;
        return { status: "success" };
      }
    } catch (error) {
      console.error(`Lead email attempt failed (${attempt.name})`, error);
    }
  }

  await leadAlert;
  console.error("Lead NOT emailed", {
    name,
    email,
    company,
    website,
    role,
    releaseDate,
    plan,
    source,
    need,
    tool,
    smtpReady,
    resendReady,
    brevoReady,
  });
  return {
    status: "delivery",
    message:
      "We could not deliver that email just now. Please write us directly and we will pick it up.",
  };
}
