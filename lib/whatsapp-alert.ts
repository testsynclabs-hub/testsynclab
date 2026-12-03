/**
 * WhatsApp lead alerts via CallMeBot (free, alerts to our own numbers only).
 * Env: WHATSAPP_ALERTS="923001234567:APIKEY,923121234567:APIKEY2"
 * Best-effort: never blocks or fails the form.
 * Keeps personal data out of the alert text (no name, email or message) —
 * the full lead is in Gmail.
 */
type Target = { phone: string; apikey: string };

function targets(): Target[] {
  const raw = process.env.WHATSAPP_ALERTS?.trim();
  if (!raw) return [];
  return raw
    .split(",")
    .map((pair) => {
      const [phone, apikey] = pair.split(":").map((s) => s?.trim() ?? "");
      return { phone: phone.replace(/[^0-9]/g, ""), apikey };
    })
    .filter((t) => t.phone && t.apikey);
}

export async function sendWhatsAppAlert(text: string): Promise<void> {
  const list = targets();
  if (!list.length) return;
  const body = text.slice(0, 600);
  await Promise.allSettled(
    list.map(async ({ phone, apikey }) => {
      const url =
        "https://api.callmebot.com/whatsapp.php?" +
        new URLSearchParams({ phone, text: body, apikey }).toString();
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6000);
      try {
        const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
        if (!res.ok) console.error("WhatsApp alert failed", phone.slice(-4), res.status);
      } catch (error) {
        console.error("WhatsApp alert error", phone.slice(-4), error);
      } finally {
        clearTimeout(timer);
      }
    }),
  );
}

export function leadAlertText(fields: {
  plan: string;
  need?: string;
  source?: string;
  company?: string;
}): string {
  const lines = [
    "🔔 New TestSync Lab lead",
    `Plan: ${fields.plan}`,
    fields.need ? `Need: ${fields.need}` : "",
    fields.company
      ? `Company: ${fields.company.replace(/https?:\/\/\S+|www\.\S+/gi, "[link]").replace(/[\r\n]+/g, " ").slice(0, 80)}`
      : "",
    fields.source ? `Source: ${fields.source}` : "",
    "Full details in Gmail — reply fast!",
  ];
  return lines.filter(Boolean).join("\n");
}
