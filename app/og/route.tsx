import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Per-page share image (Open Graph / Twitter / LinkedIn).
 * Usage: /og?title=Playwright%20Testing%20Company&eyebrow=Automation
 * Built by `ogImageUrl()` in lib/seo.ts — every page gets its own headline card.
 */
const size = { width: 1200, height: 630 };

/**
 * Strict allow-list: letters, digits, spaces and plain punctuation only.
 * No markup-significant characters (< > & " ' ` = { } \\) ever reach the
 * image renderer, so request input cannot inject SVG/HTML into Satori output.
 */
const UNSAFE = /[^A-Za-z0-9 .,:;!?()$%+#@/|·–—-]/g;

function clean(value: string | null, max: number, fallback: string): string {
  const text = (value ?? "")
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .replace(UNSAFE, "")
    .trim();
  if (!text) return fallback;
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clean(
    searchParams.get("title"),
    110,
    "One remote team to test, build & grow your product",
  );
  const eyebrow = clean(searchParams.get("eyebrow"), 60, "QA · AI · Remote teams");
  const host = SITE_URL.replace(/^https?:\/\//, "");
  const titleSize = title.length > 70 ? 50 : title.length > 45 ? 58 : 66;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(135deg, #eff6ff 0%, #ffffff 45%, #dbeafe 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              color: "#1d4ed8",
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            {SITE_NAME}
          </div>
          <div
            style={{
              display: "flex",
              color: "#1e40af",
              background: "#dbeafe",
              borderRadius: 999,
              padding: "10px 22px",
              fontSize: 22,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              color: "#0f172a",
              fontSize: titleSize,
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", color: "#475569", fontSize: 28, maxWidth: 980 }}>
            Senior remote QA, AI testing & development · Plans from $449/mo ·
            Free QA audit in 24h
          </div>
        </div>
        <div style={{ display: "flex", color: "#1e40af", fontSize: 22, fontWeight: 600 }}>
          {host}
        </div>
      </div>
    ),
    {
      ...size,
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400",
      },
    },
  );
}
