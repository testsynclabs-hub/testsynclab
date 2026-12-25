"use client";

import { trackCtaClick } from "@/lib/analytics";
import { BOOKING_URL } from "@/lib/site";

/** Renders nothing until NEXT_PUBLIC_BOOKING_URL is set in Vercel. */
export function BookCallButton({
  source,
  className = "",
  label = "Book a 15-minute call",
}: {
  source: string;
  className?: string;
  label?: string;
}) {
  if (!BOOKING_URL) return null;
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCtaClick({ source, label: "book_call" })}
      className={
        className ||
        "inline-flex w-full items-center justify-center rounded-xl border border-brand/30 bg-white px-6 py-3.5 font-bold text-brand-deep transition hover:bg-brand-soft"
      }
    >
      {label}
    </a>
  );
}
