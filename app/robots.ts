import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Pages that should never be crawled (thank-you + opt-out). Applied to every bot group. */
const PRIVATE_PATHS = ["/contact/thanks", "/unsubscribe"];

/**
 * Search + AI answer engines we explicitly welcome. A bot that matches its own
 * group ignores the "*" group, so each group repeats the same disallow list.
 */
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "LinkedInBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: AI_AND_SEARCH_BOTS,
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
