"use client";

import { useEffect } from "react";

const KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "gclid",
] as const;

const STORAGE_KEY = "tsl_ads";
const FIRST_TOUCH_KEY = "tsl_first";

function cleanPart(value: string, max = 40) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9_.:-]/g, "")
    .slice(0, max);
}

/** First page + external referrer of this visit, e.g. "ref:google.com/lp:qa-services-uk". */
function captureFirstTouch() {
  try {
    if (sessionStorage.getItem(FIRST_TOUCH_KEY)) return;
    const parts: string[] = [];
    if (document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (host && host !== window.location.hostname.replace(/^www\./, "")) {
        parts.push(`ref:${cleanPart(host)}`);
      }
    }
    const path = window.location.pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "-");
    parts.push(`lp:${cleanPart(path || "home", 50)}`);
    sessionStorage.setItem(FIRST_TOUCH_KEY, parts.join("/"));
  } catch {
    // Storage blocked — the CTA source still identifies the button.
  }
}

/** Persist ad click params so /contact still attributes the lead after CTA hops. */
export function AdsUtmCapture() {
  useEffect(() => {
    captureFirstTouch();
    const params = new URLSearchParams(window.location.search);
    const parts: string[] = [];
    for (const key of KEYS) {
      const value = params.get(key)?.trim();
      if (!value) continue;
      const clean = value
        .toLowerCase()
        .replace(/[^a-z0-9_.:-]/g, "")
        .slice(0, 40);
      if (clean) parts.push(clean);
    }
    if (parts.length === 0) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, parts.join("/").slice(0, 100));
    } catch {
      // Private mode / blocked storage — ads conversion URL still works.
    }
  }, []);

  return null;
}

/** Ad params plus first touch (referrer + landing page), appended to the lead source. */
export function readAdsAttribution() {
  try {
    return [sessionStorage.getItem(STORAGE_KEY), sessionStorage.getItem(FIRST_TOUCH_KEY)]
      .filter(Boolean)
      .join("/");
  } catch {
    return "";
  }
}
