# TestSync Lab — ASAP Client Acquisition Playbook

Website SEO compounds in 30–90 days. **First clients still come from outbound.** Run both.

## Offer (say this everywhere)
**Purple cow (the work):** You close with a build. We start verification on our morning. You wake up to engineer-ready bugs — steps, severity, evidence.
Free QA audit in 24h → recommend Basic ($999) / Growth ($1,899) / Scale ($2,799).
Full playbook: `outreach/purple-cow-marketing.md` · posts: `outreach/linkedin-posts-purple-cow-work.txt`.
Serve **worldwide**. Push hardest where deals close faster: **US and Canadian**
founders, CTOs, VP Eng, Head of Product. Do not refuse good leads from UK, EU,
or elsewhere — just prioritize outbound lists toward US/CA first.

## Today (Day 1) — do in order
1. Finish LinkedIn invites (you + partner = up to 100).
2. Both partners post personally (not only company page) tagging TestSync Lab.
3. Message 20 warm contacts (ex-colleagues, managers, founders):

```
Hey [Name] — we launched TestSync Lab. Simple pitch: you close with a build, we verify on our morning, you wake up to engineer-ready bugs. Monthly QA from $999. Free audit this week if useful: https://www.testsynclab.com/contact
```

4. Comment thoughtfully on 10 posts from startup founders / CTOs / eng managers (US/CA morning).
5. Email 10 leads manually if you have addresses — same free-audit offer.

## This week
- Post on company page 4x (problem → proof → offer → case-style tip).
- Share the US or Canada landing page, not only the homepage:
  - https://www.testsynclab.com/qa-services-usa
  - https://www.testsynclab.com/qa-services-canada
  - https://www.testsynclab.com/outsourced-qa
- Publish 1 blog already on site to LinkedIn as a document/carousel summary.
- Ask every connection for 1 intro (referrals convert fastest).

## AI testing (client magnet)
US/CA SaaS teams ship chatbots and copilots fast. Offer **AI testing** (golden
sets, hallucination/jailbreak checks, RAG faithfulness) beside QA retainers.
Build/sprint is optional secondary — do not lead with “we also develop AI.”
Outbound angle: “We QA the AI feature you already shipped.”
1. [Google Search Console](https://search.google.com/search-console) → add **both** `https://www.testsynclab.com` (primary) and `https://testsynclab.com` → verify → set **www as preferred** → submit `https://www.testsynclab.com/sitemap.xml`.
2. Use **URL Inspection** on the homepage and click **Request indexing** (fixes “No information is available for this page” after deploy).
3. [Bing Webmaster Tools](https://www.bing.com/webmasters) → Import from Google or add site → submit the same sitemap.
4. Do **not** create a Google Business Profile with a fake US/Canada street address. That is a trust and policy risk. Remote + honest timezone copy ranks cleaner than a fake NAP.
3. After the site is live with the new pages, request indexing on `/`, `/qa-services-usa`, `/qa-services-canada`, `/outsourced-qa`, `/pricing`, `/contact`.

## What closes deals faster than SEO
1. Referrals
2. Warm LinkedIn DMs (personal profiles, not the company page)
3. Free audit call + reply in under 24h
4. Clear pricing page
5. Indexed geo pages (helps inbound after week 4–8)

## Website conversion / SEO shipped
- Homepage and meta aimed at US + Canada buyers
- Dedicated landings: US, Canada, Outsourced QA (unique copy + FAQ schema)
- USD packages, follow-the-sun positioning (no fake local office)
- Free audit 3-step + sticky mobile CTA
- Sitemap includes the new money pages

## Technical SEO pass (Dec 2026)
- Every page now ships its own Open Graph + Twitter card (title, description, URL, site name) and a
  title-specific share image from `/og?title=…` — LinkedIn/WhatsApp/X previews no longer show the
  homepage title or a blank image. Helper: `withSocial()` in `lib/seo.ts` (wrap any new page's metadata).
- hreflang is one reciprocal cluster (home + US/CA/UK/AU/DE pages). City pages no longer emit
  broken hreflang; root layout no longer leaks `canonical: "/"`.
- JSON-LD: one Organization/WebSite graph (`#organization`, `#website` ids); WebPage + BreadcrumbList on
  every indexable page; BlogPosting graph with breadcrumb, word count, reading time; Blog index as
  CollectionPage. New pages: use `pageGraph()` from `lib/structured-data.ts` with `<JsonLd />`.
- Sitemap: real blog dates, blog cover images, blog index lastmod = newest post.
- robots.txt: explicit allow for Google, Bing, OpenAI, Anthropic, Perplexity, Apple, DuckDuckGo, LinkedIn.
- IndexNow: key file in `public/`, `npm run indexnow` (or `npm run indexnow -- /pricing /blog`), and a
  GitHub Action that pings Bing/Yandex ~4 min after every content push to `main`.
- 7 blog posts still use the shared fallback cover (their share cards use a generated title image):
  ai-chatbot-cost-2026, ai-chatbot-vs-live-chat-agents-shopify, ai-lead-generation-vs-outsourced-sdr,
  hire-ai-engineer-vs-agency, outsourced-customer-support-chat-email-phone-cost,
  outsourcing-to-pakistan-for-uae-saudi-businesses, why-ai-chatbots-need-qa-testing.
  Add `public/images/blog/{slug}.jpg` (1280×720) + an entry in `lib/blog-covers.ts` for each.
