export type MarketFaq = {
  question: string;
  answer: string;
};

export type MarketPage = {
  slug: string;
  path: string;
  navLabel: string;
  navDescription: string;
  eyebrow: string;
  h1: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string;
  highlights: { title: string; detail: string }[];
  pains: { title: string; detail: string }[];
  faqs: MarketFaq[];
  countryName: string;
  ogLocale: string;
  hreflang: string;
  /** Country hubs show on the homepage grid; city pages are SEO satellites. */
  tier?: "country" | "city";
};

export const markets: MarketPage[] = [
  {
    slug: "usa",
    path: "/qa-services-usa",
    navLabel: "QA for US teams",
    navDescription: "Remote retainers with follow-the-sun coverage for US product teams.",
    tier: "country",
    eyebrow: "United States",
    h1: "Remote QA services for US product teams",
    title: "QA Services for US Startups | Remote Retainers from $449",
    description:
      "Hire a remote software QA partner for US startups and SaaS teams. Monthly retainers from $449 for manual testing, API checks, and Playwright automation — USD pricing, Slack/Jira, 24h audit.",
    keywords: [
      "QA services USA",
      "outsourced QA United States",
      "hire QA testers US startup",
      "remote QA team USA",
      "software testing company for US startups",
      "Playwright testing services USA",
    ],
    intro:
      "US product teams do not need a six-week hiring cycle to stop shipping bugs. TestSync Lab is a remote QA lab: senior testers, USD monthly retainers, and a follow-the-sun cadence so an evening deploy in New York or San Francisco can be verified before your next standup.",
    highlights: [
      {
        title: "USD retainers, not hourly drift",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799. Finance can budget quality like any other vendor — no surprise test-hour invoices after a busy sprint.",
      },
      {
        title: "Follow-the-sun on your release",
        detail:
          "You close the day with a build. We start verification on our morning and drop reproducible bugs in Slack or Jira before your next working block.",
      },
      {
        title: "Fits US engineering tools",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI — we work in the same channels your team already uses. No extra portal to log into.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "Common in seed and Series A SaaS. A retainer replaces heroics with a named cycle so launches are not gated on whoever is awake.",
      },
      {
        title: "In-house hire is too slow or too expensive",
        detail:
          "A Bay Area or NYC QA salary plus recruiting is a quarter of runway. A remote pod covers the same critical paths this month.",
      },
      {
        title: "Automation exists but is flaky",
        detail:
          "We stabilize Playwright or Selenium on high-value paths instead of rewriting everything. Growth and Scale packages include that start.",
      },
    ],
    faqs: [
      {
        question: "Do you work with US companies if the team is remote?",
        answer:
          "Yes. Most of our QA retainers are built for US product and engineering teams. We invoice in USD, report in English, and use Slack/Jira. We do not pretend to sit in a US office — coverage is remote and follow-the-sun.",
      },
      {
        question: "What time of day will you test for an EST or PST team?",
        answer:
          "We structure handoffs so US evening deploys are verified on our next working morning. Critical bugs are written up with repro steps the same cycle. Live overlap for standups can be arranged; most clients prefer async notes they can read at 9am local.",
      },
      {
        question: "Is $999 enough coverage for a US SaaS release train?",
        answer:
          "Basic is manual exploratory and regression for early products. If you ship weekly with APIs and CI, Growth ($1,899) or Scale ($2,799) is the usual fit. Start with a free QA audit and we will say which package matches the risk — or if you need Enterprise.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "canada",
    path: "/qa-services-canada",
    navLabel: "QA for Canadian teams",
    navDescription: "Remote QA retainers for Canadian SaaS — USD pricing, ET-friendly handoffs.",
    tier: "country",
    eyebrow: "Canada",
    h1: "Remote QA services for Canadian product teams",
    title: "QA Services for Canadian Startups | Remote Testing from $449",
    description:
      "Hire a remote software QA partner for Canadian startups and SaaS teams. Monthly retainers from $449 USD for manual, API, and Playwright testing — Slack/Jira cadence and a free audit in 24 hours.",
    keywords: [
      "QA services Canada",
      "outsourced QA Canada",
      "hire QA testers Toronto",
      "software testing company Canada",
      "remote QA for Canadian startups",
      "Playwright testing Canada",
    ],
    intro:
      "Canadian SaaS teams in Toronto, Vancouver, Montreal, and Waterloo face the same release pressure as US peers — with smaller hiring pools. TestSync Lab gives you senior QA on a monthly retainer, invoiced in USD, without standing up a local test department first.",
    highlights: [
      {
        title: "Clear USD packages",
        detail:
          "Same public pricing as our US retainers: $449 / $999 / $1,899 / $2,799. No hidden FX games on the quote — you see the number before you start.",
      },
      {
        title: "ET and PT handoffs",
        detail:
          "Your day ends with a candidate build. Our morning is verification: bugs, severity, and evidence in Slack or Jira when your team is back online.",
      },
      {
        title: "Privacy-minded access",
        detail:
          "Least-privilege staging access, no unnecessary production data, confidentiality confirmed before kickoff — the bar Canadian B2B buyers actually ask for.",
      },
    ],
    pains: [
      {
        title: "QA talent is scarce outside the biggest cities",
        detail:
          "Waiting on a Toronto or Vancouver full-time hire delays the next launch. A remote retainer starts in days, not hiring cycles.",
      },
      {
        title: "You need US-quality process, not a body shop",
        detail:
          "We write bugs engineers can fix: repro, severity, environment, evidence. Weekly summaries, not a black-box offshore dump.",
      },
      {
        title: "Compliance questions before you share staging",
        detail:
          "We confirm access, data handling, and NDA/terms up front. Share a staging URL in the audit form — that is enough to start the conversation.",
      },
    ],
    faqs: [
      {
        question: "Can Canadian companies pay in USD?",
        answer:
          "Yes. Public retainers are priced in USD. If your finance team needs a custom invoice format, say so on the audit form and we will confirm before kickoff.",
      },
      {
        question: "Do you overlap with Eastern Time standups?",
        answer:
          "Most Canadian clients use async Slack plus a weekly cadence. Short live overlap can be scheduled. The default model is follow-the-sun: you ship in your afternoon, we verify on our morning.",
      },
      {
        question: "Is this only for Toronto SaaS, or also earlier-stage teams?",
        answer:
          "Both. Basic ($999) fits early products that still need exploratory coverage. Growth and Scale fit teams with APIs, CI, and a weekly release train anywhere in Canada.",
      },
    ],
    countryName: "Canada",
    ogLocale: "en_CA",
    hreflang: "en-CA",
  },
  {
    slug: "uk",
    path: "/qa-services-uk",
    navLabel: "QA for UK teams",
    navDescription: "Remote QA retainers for UK SaaS — USD pricing, UK-hour overlap.",
    tier: "country",
    eyebrow: "United Kingdom",
    h1: "Remote QA services for UK product teams",
    title: "QA Services UK | Remote Testing Retainers from $449",
    description:
      "Hire a remote software QA partner for UK startups and SaaS teams. Monthly retainers from $449 USD for manual, API, and Playwright testing — Slack/Jira cadence and a free audit in 24 hours.",
    keywords: [
      "QA services UK",
      "outsourced QA United Kingdom",
      "hire QA testers London",
      "software testing company UK",
      "remote QA for UK startups",
      "Playwright testing UK",
    ],
    intro:
      "UK product teams in London, Manchester, Edinburgh, and remote-first companies hit the same release pressure as US peers — with a tighter hiring market. TestSync Lab gives you senior QA on a monthly USD retainer, with afternoon overlap into UK working hours and a follow-the-sun cycle on evening deploys.",
    highlights: [
      {
        title: "UK-hour overlap, not a black box",
        detail:
          "Pakistan afternoon lines up with UK morning/midday for standups or Slack. Evening UK deploys are verified on our next working morning with reproducible bugs.",
      },
      {
        title: "Clear USD packages",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799. Finance can budget quality like any other vendor. Say if you need a UK-style invoice format before kickoff.",
      },
      {
        title: "GDPR-minded access",
        detail:
          "Least-privilege staging, no unnecessary production data, NDA/terms before kickoff. Share a staging URL on the audit form — that is enough to start.",
      },
    ],
    pains: [
      {
        title: "London QA hires are slow and expensive",
        detail:
          "A full-time UK tester plus recruiting is months of runway. A remote retainer covers critical paths this month, then you decide whether to hire.",
      },
      {
        title: "You need engineer-ready bugs, not a ticket dump",
        detail:
          "We write severity, steps, environment, and evidence in Slack or Jira — the bar UK B2B buyers actually ask for.",
      },
      {
        title: "Agencies that only sell junior hours",
        detail:
          "Busy sprints should not explode the invoice. A retainer reserves senior capacity so coverage does not stop when the release gets hard.",
      },
    ],
    faqs: [
      {
        question: "Do you work with UK companies if the team is remote?",
        answer:
          "Yes. Most retainers are built for English-speaking product teams. We invoice in USD, report in English, and use Slack/Jira. Coverage is remote — we do not pretend to sit in a UK office.",
      },
      {
        question: "What overlap do you have with UK hours?",
        answer:
          "UK morning and midday overlap our afternoon for live questions. Default delivery is still follow-the-sun: you ship in your afternoon, we verify on our morning and drop bugs before your next working block.",
      },
      {
        question: "Is $999 enough for a UK SaaS release train?",
        answer:
          "Basic is manual exploratory and regression for early products. Weekly shippers with APIs and CI usually fit Growth ($1,899) or Scale ($2,799). A free QA audit will say which — or if you need Enterprise.",
      },
    ],
    countryName: "United Kingdom",
    ogLocale: "en_GB",
    hreflang: "en-GB",
  },
  {
    slug: "australia",
    path: "/qa-services-australia",
    navLabel: "QA for Australian teams",
    navDescription: "Remote QA retainers for AU SaaS — USD pricing, AEST-friendly handoffs.",
    tier: "country",
    eyebrow: "Australia",
    h1: "Remote QA services for Australian product teams",
    title: "QA Services Australia | Remote Testing from $449",
    description:
      "Hire a remote software QA partner for Australian startups and SaaS teams. Monthly retainers from $449 USD for manual, API, and Playwright testing — Slack/Jira cadence and a free audit in 24 hours.",
    keywords: [
      "QA services Australia",
      "outsourced QA Australia",
      "hire QA testers Sydney",
      "software testing company Australia",
      "remote QA for Australian startups",
      "Playwright testing Melbourne",
    ],
    intro:
      "Australian SaaS teams in Sydney, Melbourne, Brisbane, and Perth face US-style release pressure with a smaller local QA pool. TestSync Lab is a remote QA lab: senior testers, USD monthly retainers, and a cadence that catches overnight deploys before your next standup.",
    highlights: [
      {
        title: "AEST-friendly verification",
        detail:
          "You close the AU day with a build. We start verification on our morning and drop engineer-ready bugs in Slack or Jira for your next working block.",
      },
      {
        title: "USD retainers, no hourly drift",
        detail:
          "Same public pricing: $449 / $999 / $1,899 / $2,799. No surprise test-hour invoices after a busy sprint. Ask if finance needs a custom invoice format.",
      },
      {
        title: "Fits AU engineering tools",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI — we work in the channels you already use. No extra portal to log into.",
      },
    ],
    pains: [
      {
        title: "QA talent is scarce outside the biggest cities",
        detail:
          "Waiting on a Sydney or Melbourne full-time hire delays the next launch. A remote retainer starts in days, not hiring cycles.",
      },
      {
        title: "Long shipping of bugs across timezones",
        detail:
          "Vague offshore dumps waste your morning. We write repro, severity, and evidence so engineers can fix on the first pass.",
      },
      {
        title: "You still do Friday QA yourselves",
        detail:
          "Common in early AU SaaS. A retainer replaces heroics with a named cycle so launches are not gated on whoever is awake.",
      },
    ],
    faqs: [
      {
        question: "Can Australian companies pay in USD?",
        answer:
          "Yes. Public retainers are priced in USD. If your finance team needs a custom invoice format, say so on the audit form and we will confirm before kickoff.",
      },
      {
        question: "How do you handle the Australia timezone gap?",
        answer:
          "Most AU clients use async Slack plus a weekly cadence. The default model is follow-the-sun: you ship at the end of your day, we verify on our morning. Short live overlap can be scheduled when needed.",
      },
      {
        question: "Is this only for Sydney SaaS?",
        answer:
          "No. Basic ($999) fits early products anywhere in Australia. Growth and Scale fit teams with APIs, CI, and a weekly release train in any AU city.",
      },
    ],
    countryName: "Australia",
    ogLocale: "en_AU",
    hreflang: "en-AU",
  },
  {
    slug: "europe",
    path: "/qa-services-europe",
    navLabel: "QA for European teams",
    navDescription: "Remote QA retainers for EU SaaS — USD pricing, CET overlap.",
    tier: "country",
    eyebrow: "Europe",
    h1: "Remote QA services for European product teams",
    title: "QA Services Europe | Remote Testing Retainers from $449 | TestSync Lab",
    description:
      "Hire a remote software QA partner for European startups and SaaS teams. Monthly retainers from $449 USD for manual, API, and Playwright testing — Slack/Jira, CET-friendly overlap, free audit in 24 hours.",
    keywords: [
      "QA services Europe",
      "outsourced QA Europe",
      "hire QA testers EU",
      "software testing company Europe",
      "remote QA for European startups",
      "Playwright testing Europe",
      "QA outsourcing EU",
    ],
    intro:
      "European SaaS teams in Berlin, Amsterdam, Paris, Stockholm, Lisbon, and remote-first EU companies ship on US-style cadences with tighter hiring pools. TestSync Lab is a remote QA lab: senior testers, USD monthly retainers, English reporting, and afternoon overlap into Central European time — plus follow-the-sun verification on evening deploys.",
    highlights: [
      {
        title: "CET-friendly overlap",
        detail:
          "Pakistan afternoon lines up with EU morning/midday for Slack or short live questions. Evening EU deploys are verified on our next working morning with reproducible bugs.",
      },
      {
        title: "USD retainers EU finance can budget",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799. Clear packages beat open-ended hourly quotes. Ask if you need a custom invoice format before kickoff.",
      },
      {
        title: "GDPR-minded access",
        detail:
          "Least-privilege staging, no unnecessary production data, NDA/terms before kickoff. Share a staging URL on the audit form — that is enough to start.",
      },
    ],
    pains: [
      {
        title: "EU QA hires are slow outside the biggest hubs",
        detail:
          "Waiting on a Berlin or Amsterdam full-time seat delays the next launch. A remote retainer covers critical paths this month.",
      },
      {
        title: "You need engineer-ready bugs, not a ticket dump",
        detail:
          "We write severity, steps, environment, and evidence in Slack or Jira — the bar EU B2B buyers actually ask for.",
      },
      {
        title: "Agencies that only sell junior hours",
        detail:
          "Busy sprints should not explode the invoice. A retainer reserves senior capacity so coverage does not stop when the release gets hard.",
      },
    ],
    faqs: [
      {
        question: "Do you work with EU companies if the team is remote?",
        answer:
          "Yes. Retainers are built for English-speaking product and engineering teams across Europe. We invoice in USD, report in English, and use Slack/Jira. Coverage is remote — we do not pretend to sit in an EU office.",
      },
      {
        question: "What overlap do you have with CET / CEST?",
        answer:
          "EU morning and midday overlap our afternoon for live questions. Default delivery is still follow-the-sun: you ship in your afternoon, we verify on our morning and drop bugs before your next working block.",
      },
      {
        question: "Is $999 enough for a European SaaS release train?",
        answer:
          "Basic is manual exploratory and regression for early products. Weekly shippers with APIs and CI usually fit Growth ($1,899) or Scale ($2,799). A free QA audit will say which — or if you need Enterprise.",
      },
    ],
    countryName: "Europe",
    ogLocale: "en_GB",
    hreflang: "en-EU",
  },
  {
    slug: "germany",
    path: "/qa-services-germany",
    navLabel: "QA for German teams",
    navDescription: "Remote QA for German SaaS — English delivery, CET overlap.",
    tier: "country",
    eyebrow: "Germany",
    h1: "Remote QA services for German product teams",
    title: "QA Services Germany | Remote Testing from $449 | TestSync Lab",
    description:
      "Hire a remote software QA partner for German startups and SaaS teams. Monthly retainers from $449 USD for manual, API, and Playwright testing — English reporting, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Germany",
      "outsourced QA Germany",
      "hire QA testers Berlin",
      "software testing company Germany",
      "remote QA Munich",
      "Playwright testing Germany",
      "QA outsourcing Deutschland",
    ],
    intro:
      "German product teams in Berlin, Munich, Hamburg, and Frankfurt need release confidence without a six-month hiring cycle. TestSync Lab delivers senior remote QA on a monthly USD retainer: manual exploration, API checks, Playwright automation, and clear English bug reports that German engineering leads can act on immediately.",
    highlights: [
      {
        title: "English delivery German teams already use",
        detail:
          "Most German SaaS teams run eng in English. We report in English with reproducible steps, severity, and evidence in Slack or Jira.",
      },
      {
        title: "CET overlap + overnight verification",
        detail:
          "Short live overlap into German mornings when needed. Evening deploys are verified on our next working morning so your standup starts with a risk map, not silence.",
      },
      {
        title: "Predictable USD packages",
        detail:
          "Same public pricing as our US retainers: $449 / $999 / $1,899 / $2,799. Finance can budget quality like any other vendor.",
      },
    ],
    pains: [
      {
        title: "Berlin and Munich QA talent is scarce",
        detail:
          "A full-time hire plus recruiting burns runway. A remote retainer starts coverage this month while you decide whether to hire later.",
      },
      {
        title: "Vague offshore dumps waste eng time",
        detail:
          "German teams expect precision. We write bugs engineers reopen and fix — not screenshots without steps.",
      },
      {
        title: "Compliance questions before staging access",
        detail:
          "We confirm access, data handling, and NDA/terms up front. Least-privilege staging is the default.",
      },
    ],
    faqs: [
      {
        question: "Do you speak German?",
        answer:
          "Delivery and reporting are in English — the language most German SaaS engineering orgs already use for product work. If you need German-language customer-facing copy testing, say so on the audit form.",
      },
      {
        question: "Can German companies pay in USD?",
        answer:
          "Yes. Public retainers are priced in USD. If finance needs a custom invoice format, tell us on the audit form before kickoff.",
      },
      {
        question: "Is this only for Berlin SaaS?",
        answer:
          "No. Basic ($999) fits early products anywhere in Germany. Growth and Scale fit teams with APIs, CI, and a weekly release train in any DE city.",
      },
    ],
    countryName: "Germany",
    ogLocale: "en_DE",
    hreflang: "en-DE",
  },
  {
    slug: "new-york",
    path: "/qa-services-new-york",
    navLabel: "QA for New York teams",
    navDescription: "Remote QA for NYC / EST SaaS — overnight verification.",
    tier: "city",
    eyebrow: "New York",
    h1: "Remote QA services for New York product teams",
    title: "QA Services New York NYC | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for New York and NYC SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — EST follow-the-sun handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services New York",
      "QA testing NYC",
      "hire QA testers New York",
      "outsourced QA NYC",
      "remote QA New York startups",
      "software testing company NYC",
    ],
    intro:
      "New York SaaS teams ship on Eastern Time with expensive local QA talent. TestSync Lab is a remote QA lab for NYC and broader New York product teams: senior testers, USD retainers from $449, and overnight verification so an evening deploy is checked before your next standup.",
    highlights: [
      {
        title: "Built for EST release trains",
        detail:
          "You close the NYC day with a build. We verify on our morning and drop engineer-ready bugs in Slack or Jira before your next working block.",
      },
      {
        title: "Cheaper than a NYC full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a Manhattan hiring cycle.",
      },
      {
        title: "Same tools as NYC eng orgs",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "Common in NYC seed and Series A. A retainer replaces heroics with a named cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "A New York QA salary plus recruiting is heavy runway. Remote coverage starts in days.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths instead of rewriting everything.",
      },
    ],
    faqs: [
      {
        question: "Do you work with NYC remote-first teams?",
        answer:
          "Yes. Most New York clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira with EST-friendly handoffs.",
      },
      {
        question: "How is this different from the USA page?",
        answer:
          "Same retainers and lab. This page targets New York / NYC search intent and EST examples. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "san-francisco",
    path: "/qa-services-san-francisco",
    navLabel: "QA for San Francisco / Bay Area teams",
    navDescription: "Remote QA for SF and Bay Area SaaS — PST handoffs.",
    tier: "city",
    eyebrow: "San Francisco Bay Area",
    h1: "Remote QA services for San Francisco & Bay Area teams",
    title: "QA Services San Francisco Bay Area | Remote Retainers from $449",
    description:
      "Hire remote QA for San Francisco and Bay Area SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — PST follow-the-sun handoffs, free audit in 24 hours.",
    keywords: [
      "QA services San Francisco",
      "QA testing Bay Area",
      "hire QA testers SF",
      "outsourced QA Silicon Valley",
      "remote QA San Francisco startups",
      "software testing company Bay Area",
    ],
    intro:
      "Bay Area product teams move fast and pay a premium for local QA. TestSync Lab gives SF, Palo Alto, and remote Bay Area startups senior remote QA on a monthly USD retainer — overnight verification after PST deploys, clear bugs, no huge hiring loop.",
    highlights: [
      {
        title: "PST evening deploy → morning evidence",
        detail:
          "Follow-the-sun verification so SF teams wake up to severity, steps, and evidence — not silence.",
      },
      {
        title: "Runway-friendly vs Bay Area salaries",
        detail:
          "Retainers from $999/mo with ~40 QA hours/week. Upgrade depth with Growth or Scale as you ship faster.",
      },
      {
        title: "Startup tooling native",
        detail:
          "Slack, Linear, GitHub, Playwright. We join mid-sprint — not after a six-week SOW.",
      },
    ],
    pains: [
      {
        title: "Series A still clicking through checkout",
        detail:
          "A named QA cycle beats founder Friday QA when every deploy is customer-facing.",
      },
      {
        title: "Automation theater before risk mapping",
        detail:
          "We map money paths first, then automate what stays stable.",
      },
      {
        title: "Vendors that only sell junior hours",
        detail:
          "Busy weeks should not explode the invoice. Retainers reserve senior capacity.",
      },
    ],
    faqs: [
      {
        question: "Do you serve teams outside San Francisco city?",
        answer:
          "Yes — Bay Area and remote PST teams. National USA page: /qa-services-usa.",
      },
      {
        question: "Can you overlap late PST standups?",
        answer:
          "Default is async overnight verification. Short live overlap can be scheduled when a release is critical.",
      },
      {
        question: "How do we start?",
        answer:
          "Free QA audit via /contact. Typical start is 3–5 business days after scope.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "toronto",
    path: "/qa-services-toronto",
    navLabel: "QA for Toronto teams",
    navDescription: "Remote QA for Toronto SaaS — ET handoffs, USD pricing.",
    tier: "city",
    eyebrow: "Toronto",
    h1: "Remote QA services for Toronto product teams",
    title: "QA Services Toronto | Remote Testing Retainers from $449 USD",
    description:
      "Hire remote QA for Toronto startups and SaaS teams. Monthly retainers from $449 USD for manual, API, and Playwright testing — Eastern Time handoffs, Slack/Jira, free audit.",
    keywords: [
      "QA services Toronto",
      "hire QA testers Toronto",
      "outsourced QA Toronto",
      "software testing company Toronto",
      "remote QA Toronto startups",
      "QA testing GTA",
    ],
    intro:
      "Toronto SaaS teams face US-style release pressure with a competitive local hiring market. TestSync Lab delivers senior remote QA on a USD retainer — ET-friendly handoffs, English reporting, and clear packages from $449/mo so you cover the next launch without waiting on a GTA full-time seat.",
    highlights: [
      {
        title: "ET handoffs Toronto teams understand",
        detail:
          "Ship in your afternoon. We verify on our morning and drop reproducible bugs before your next standup.",
      },
      {
        title: "USD packages, no hourly drift",
        detail:
          "Same public pricing as our Canada hub: $449 / $999 / $1,899 / $2,799. Ask if finance needs a custom invoice format.",
      },
      {
        title: "Privacy-minded staging access",
        detail:
          "Least-privilege access and NDA/terms before kickoff — the bar Canadian B2B buyers ask for.",
      },
    ],
    pains: [
      {
        title: "QA talent scarce for early teams",
        detail:
          "A remote retainer starts in days while you keep recruiting if you want a hire later.",
      },
      {
        title: "Offshore dumps that waste eng mornings",
        detail:
          "We write severity, steps, and evidence — not screenshots without context.",
      },
      {
        title: "Still doing release QA yourselves",
        detail:
          "Common in Toronto seed SaaS. A named cycle replaces heroics.",
      },
    ],
    faqs: [
      {
        question: "Is this only for downtown Toronto?",
        answer:
          "No — Toronto, GTA, and remote Canadian teams on Eastern Time. National page: /qa-services-canada.",
      },
      {
        question: "Can we pay in USD from Canada?",
        answer:
          "Yes. Public retainers are USD. Confirm invoice format on the audit form if needed.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact with staging URL and next release date.",
      },
    ],
    countryName: "Canada",
    ogLocale: "en_CA",
    hreflang: "en-CA",
  },
  {
    slug: "london",
    path: "/qa-services-london",
    navLabel: "QA for London teams",
    navDescription: "Remote QA for London SaaS — UK-hour overlap, USD retainers.",
    tier: "city",
    eyebrow: "London",
    h1: "Remote QA services for London product teams",
    title: "QA Services London | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for London startups and SaaS teams. Monthly retainers from $449 USD for manual, API, and Playwright testing — UK-hour overlap, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services London",
      "hire QA testers London",
      "outsourced QA London",
      "software testing company London",
      "remote QA London startups",
      "QA testing UK London",
    ],
    intro:
      "London product teams need release confidence without a slow local hire. TestSync Lab is a remote QA lab for London and UK-remote SaaS: senior testers, USD retainers from $449, UK-hour overlap for questions, and follow-the-sun verification on evening deploys.",
    highlights: [
      {
        title: "UK-hour overlap, not a black box",
        detail:
          "Morning/midday London overlap for Slack. Evening deploys verified on our next working morning with engineer-ready bugs.",
      },
      {
        title: "Clear USD packages",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799. Finance can budget quality like any other vendor.",
      },
      {
        title: "GDPR-minded access",
        detail:
          "Least-privilege staging, NDA/terms before kickoff. Share a staging URL on the audit form to start.",
      },
    ],
    pains: [
      {
        title: "London QA hires are expensive and slow",
        detail:
          "A retainer covers critical paths this month while you decide whether to hire.",
      },
      {
        title: "You need bugs engineers can fix",
        detail:
          "Severity, steps, environment, evidence in Slack or Jira — the bar London B2B teams expect.",
      },
      {
        title: "Agencies selling only junior hours",
        detail:
          "Busy sprints should not explode the invoice. Retainers reserve senior capacity.",
      },
    ],
    faqs: [
      {
        question: "Do you only serve central London?",
        answer:
          "No — London and UK remote-first teams. National UK page: /qa-services-uk.",
      },
      {
        question: "What overlap do you have with UK hours?",
        answer:
          "UK morning/midday overlap our afternoon. Default delivery remains follow-the-sun verification.",
      },
      {
        question: "How do we start?",
        answer:
          "Free QA audit at /contact. Typical start 3–5 business days after scope.",
      },
    ],
    countryName: "United Kingdom",
    ogLocale: "en_GB",
    hreflang: "en-GB",
  },
  {
    slug: "austin",
    path: "/qa-services-austin",
    navLabel: "QA for Austin teams",
    navDescription: "Remote QA for Austin / Central Texas — CT handoffs.",
    tier: "city",
    eyebrow: "Austin / Central Texas",
    h1: "Remote QA services for Austin product teams",
    title: "QA Services Austin | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Austin SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — CT handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Austin",
      "QA testing Austin TX",
      "hire QA testers Austin",
      "outsourced QA Austin",
      "remote QA Austin startups",
      "software testing company Austin",
    ],
    intro:
      "Austin SaaS teams ship on Central Time with a competitive local talent market. TestSync Lab is a remote QA lab for Austin product teams: senior testers, USD retainers from $449, and overnight verification so an evening deploy is checked before your next standup.",
    highlights: [
      {
        title: "Built for CT release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Austin?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Austin search intent. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "seattle",
    path: "/qa-services-seattle",
    navLabel: "QA for Seattle teams",
    navDescription: "Remote QA for Seattle / Pacific Northwest — PT handoffs.",
    tier: "city",
    eyebrow: "Seattle / Pacific Northwest",
    h1: "Remote QA services for Seattle product teams",
    title: "QA Services Seattle | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Seattle SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — PT handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Seattle",
      "QA testing Seattle",
      "hire QA testers Seattle",
      "outsourced QA Seattle",
      "remote QA Seattle startups",
      "software testing company Seattle",
    ],
    intro:
      "Seattle and PNW SaaS teams need release confidence without a slow local hire. TestSync Lab delivers remote QA for Seattle product teams with USD retainers from $449 and PT-friendly follow-the-sun handoffs.",
    highlights: [
      {
        title: "Built for PT release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Seattle?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Seattle search intent. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "chicago",
    path: "/qa-services-chicago",
    navLabel: "QA for Chicago teams",
    navDescription: "Remote QA for Chicago / Midwest — CT handoffs.",
    tier: "city",
    eyebrow: "Chicago / Midwest",
    h1: "Remote QA services for Chicago product teams",
    title: "QA Services Chicago | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Chicago SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — CT handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Chicago",
      "QA testing Chicago",
      "hire QA testers Chicago",
      "outsourced QA Chicago",
      "remote QA Chicago startups",
      "software testing company Chicago",
    ],
    intro:
      "Chicago product teams ship on Central Time and compete for scarce senior QA. TestSync Lab is a remote QA partner for Chicago SaaS: retainers from $449, Slack/Jira bugs, and overnight verification.",
    highlights: [
      {
        title: "Built for CT release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Chicago?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Chicago search intent. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "los-angeles",
    path: "/qa-services-los-angeles",
    navLabel: "QA for Los Angeles teams",
    navDescription: "Remote QA for Los Angeles / Southern California — PT handoffs.",
    tier: "city",
    eyebrow: "Los Angeles / Southern California",
    h1: "Remote QA services for Los Angeles product teams",
    title: "QA Services Los Angeles | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Los Angeles SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — PT handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Los Angeles",
      "QA testing LA",
      "hire QA testers Los Angeles",
      "outsourced QA Los Angeles",
      "remote QA LA startups",
      "software testing company Los Angeles",
    ],
    intro:
      "Los Angeles SaaS and consumer product teams need QA that keeps up with weekly releases. TestSync Lab runs remote QA for LA teams on USD retainers from $449 with PT handoffs.",
    highlights: [
      {
        title: "Built for PT release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Los Angeles?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Los Angeles search intent. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "boston",
    path: "/qa-services-boston",
    navLabel: "QA for Boston teams",
    navDescription: "Remote QA for Boston / New England — ET handoffs.",
    tier: "city",
    eyebrow: "Boston / New England",
    h1: "Remote QA services for Boston product teams",
    title: "QA Services Boston | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Boston SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — ET handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Boston",
      "QA testing Boston",
      "hire QA testers Boston",
      "outsourced QA Boston",
      "remote QA Boston startups",
      "software testing company Boston",
    ],
    intro:
      "Boston SaaS and health-tech teams ship on Eastern Time with expensive local QA seats. TestSync Lab provides remote QA retainers from $449 with EST-friendly overnight verification.",
    highlights: [
      {
        title: "Built for ET release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Boston?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Boston search intent. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "dallas",
    path: "/qa-services-dallas",
    navLabel: "QA for Dallas teams",
    navDescription: "Remote QA for Dallas / Fort Worth — CT handoffs.",
    tier: "city",
    eyebrow: "Dallas / Fort Worth",
    h1: "Remote QA services for Dallas product teams",
    title: "QA Services Dallas | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Dallas SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — CT handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Dallas",
      "QA testing Dallas TX",
      "hire QA testers Dallas",
      "outsourced QA Dallas",
      "remote QA Dallas startups",
      "software testing company Dallas",
    ],
    intro:
      "Dallas–Fort Worth product teams need predictable QA without a long hiring cycle. TestSync Lab delivers remote QA for Dallas SaaS on retainers from $449 with CT-friendly handoffs.",
    highlights: [
      {
        title: "Built for CT release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Dallas?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Dallas search intent. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "denver",
    path: "/qa-services-denver",
    navLabel: "QA for Denver teams",
    navDescription: "Remote QA for Denver / Colorado — MT handoffs.",
    tier: "city",
    eyebrow: "Denver / Colorado",
    h1: "Remote QA services for Denver product teams",
    title: "QA Services Denver | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Denver SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — MT handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Denver",
      "QA testing Denver",
      "hire QA testers Denver",
      "outsourced QA Denver",
      "remote QA Denver startups",
      "software testing company Denver",
    ],
    intro:
      "Denver and Boulder SaaS teams ship on Mountain Time and often outgrow founder-led QA. TestSync Lab offers remote retainers from $449 with MT-aware follow-the-sun coverage.",
    highlights: [
      {
        title: "Built for MT release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Denver?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Denver search intent. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "miami",
    path: "/qa-services-miami",
    navLabel: "QA for Miami teams",
    navDescription: "Remote QA for Miami / South Florida — ET handoffs.",
    tier: "city",
    eyebrow: "Miami / South Florida",
    h1: "Remote QA services for Miami product teams",
    title: "QA Services Miami | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Miami SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — ET handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Miami",
      "QA testing Miami",
      "hire QA testers Miami",
      "outsourced QA Miami",
      "remote QA Miami startups",
      "software testing company Miami",
    ],
    intro:
      "Miami and South Florida startups need release QA without waiting on a local hire. TestSync Lab runs remote QA for Miami product teams on USD retainers from $449 with EST handoffs.",
    highlights: [
      {
        title: "Built for ET release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Miami?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Miami search intent. National overview: /qa-services-usa.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United States",
    ogLocale: "en_US",
    hreflang: "en-US",
  },
  {
    slug: "vancouver",
    path: "/qa-services-vancouver",
    navLabel: "QA for Vancouver teams",
    navDescription: "Remote QA for Vancouver / BC — PT handoffs.",
    tier: "city",
    eyebrow: "Vancouver / BC",
    h1: "Remote QA services for Vancouver product teams",
    title: "QA Services Vancouver | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Vancouver SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — PT handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Vancouver",
      "QA testing Vancouver",
      "hire QA testers Vancouver",
      "outsourced QA Vancouver",
      "remote QA Vancouver startups",
      "software testing company Vancouver",
    ],
    intro:
      "Vancouver SaaS teams want USD-clear packages and PT-friendly delivery. TestSync Lab is a remote QA lab for Vancouver product teams — retainers from $449, English reporting, Slack/Jira.",
    highlights: [
      {
        title: "Built for PT release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Vancouver?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Vancouver search intent. National overview: /qa-services-canada.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "Canada",
    ogLocale: "en_CA",
    hreflang: "en-CA",
  },
  {
    slug: "sydney",
    path: "/qa-services-sydney",
    navLabel: "QA for Sydney teams",
    navDescription: "Remote QA for Sydney / NSW — AEST handoffs.",
    tier: "city",
    eyebrow: "Sydney / NSW",
    h1: "Remote QA services for Sydney product teams",
    title: "QA Services Sydney | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Sydney SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — AEST handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Sydney",
      "QA testing Sydney",
      "hire QA testers Sydney",
      "outsourced QA Sydney",
      "remote QA Sydney startups",
      "software testing company Sydney",
    ],
    intro:
      "Sydney product teams need QA overlap that respects AEST without a slow local hire. TestSync Lab delivers remote QA for Sydney SaaS on USD retainers from $449 with AEST-friendly handoffs.",
    highlights: [
      {
        title: "Built for AEST release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Sydney?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Sydney search intent. National overview: /qa-services-australia.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "Australia",
    ogLocale: "en_AU",
    hreflang: "en-AU",
  },
  {
    slug: "melbourne",
    path: "/qa-services-melbourne",
    navLabel: "QA for Melbourne teams",
    navDescription: "Remote QA for Melbourne / Victoria — AEST handoffs.",
    tier: "city",
    eyebrow: "Melbourne / Victoria",
    h1: "Remote QA services for Melbourne product teams",
    title: "QA Services Melbourne | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Melbourne SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — AEST handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Melbourne",
      "QA testing Melbourne",
      "hire QA testers Melbourne",
      "outsourced QA Melbourne",
      "remote QA Melbourne startups",
      "software testing company Melbourne",
    ],
    intro:
      "Melbourne SaaS teams ship on AEST and compete for scarce senior QA. TestSync Lab provides remote retainers from $449 with English delivery and AEST-friendly overlap.",
    highlights: [
      {
        title: "Built for AEST release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Melbourne?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Melbourne search intent. National overview: /qa-services-australia.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "Australia",
    ogLocale: "en_AU",
    hreflang: "en-AU",
  },
  {
    slug: "manchester",
    path: "/qa-services-manchester",
    navLabel: "QA for Manchester teams",
    navDescription: "Remote QA for Manchester / Northern England — UK handoffs.",
    tier: "city",
    eyebrow: "Manchester / Northern England",
    h1: "Remote QA services for Manchester product teams",
    title: "QA Services Manchester | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Manchester SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — UK handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Manchester",
      "QA testing Manchester",
      "hire QA testers Manchester",
      "outsourced QA Manchester",
      "remote QA Manchester startups",
      "software testing company Manchester",
    ],
    intro:
      "Manchester and Northern England product teams need UK-hour overlap without London hire costs. TestSync Lab runs remote QA for Manchester SaaS on USD retainers from $449.",
    highlights: [
      {
        title: "Built for UK release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Manchester?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Manchester search intent. National overview: /qa-services-uk.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "United Kingdom",
    ogLocale: "en_GB",
    hreflang: "en-GB",
  },
  {
    slug: "berlin",
    path: "/qa-services-berlin",
    navLabel: "QA for Berlin teams",
    navDescription: "Remote QA for Berlin — CET handoffs.",
    tier: "city",
    eyebrow: "Berlin",
    h1: "Remote QA services for Berlin product teams",
    title: "QA Services Berlin | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Berlin SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — CET handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Berlin",
      "QA testing Berlin",
      "hire QA testers Berlin",
      "outsourced QA Berlin",
      "remote QA Berlin startups",
      "software testing company Berlin",
    ],
    intro:
      "Berlin SaaS teams ship in English with CET calendars and GDPR-minded access needs. TestSync Lab delivers remote QA for Berlin product teams on USD retainers from $449.",
    highlights: [
      {
        title: "Built for CET release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Berlin?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Berlin search intent. National overview: /qa-services-germany.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "Germany",
    ogLocale: "en_DE",
    hreflang: "en-DE",
  },
  {
    slug: "amsterdam",
    path: "/qa-services-amsterdam",
    navLabel: "QA for Amsterdam teams",
    navDescription: "Remote QA for Amsterdam / Netherlands — CET handoffs.",
    tier: "city",
    eyebrow: "Amsterdam / Netherlands",
    h1: "Remote QA services for Amsterdam product teams",
    title: "QA Services Amsterdam | Remote Testing Retainers from $449",
    description:
      "Hire remote QA for Amsterdam SaaS teams. Monthly retainers from $449 for manual, API, and Playwright testing — CET handoffs, Slack/Jira, free audit in 24 hours.",
    keywords: [
      "QA services Amsterdam",
      "QA testing Amsterdam",
      "hire QA testers Amsterdam",
      "outsourced QA Amsterdam",
      "remote QA Amsterdam startups",
      "software testing company Amsterdam",
    ],
    intro:
      "Amsterdam and Dutch SaaS teams want CET overlap and clear USD packages. TestSync Lab is a remote QA partner for Amsterdam product teams — retainers from $449, English Slack/Jira delivery.",
    highlights: [
      {
        title: "Built for CET release trains",
        detail:
          "Evening deploys get verified on our next working morning with engineer-ready bugs in Slack or Jira.",
      },
      {
        title: "Cheaper than a local full-time seat",
        detail:
          "Starter $449 · Basic $999 · Growth $1,899 · Scale $2,799 — coverage this month without a long hiring cycle.",
      },
      {
        title: "Same tools as your eng org",
        detail:
          "GitHub, Linear, Jira, Slack, Playwright CI. English reporting. Month-to-month.",
      },
    ],
    pains: [
      {
        title: "Founders still doing Friday QA",
        detail:
          "A retainer replaces heroics with a named weekly cycle.",
      },
      {
        title: "Local hires are slow and expensive",
        detail:
          "Remote coverage starts in days after a free audit.",
      },
      {
        title: "Flaky automation nobody owns",
        detail:
          "Growth and Scale stabilize Playwright on money paths.",
      },
    ],
    faqs: [
      {
        question: "Do you work with remote-first teams in Amsterdam?",
        answer:
          "Yes. Most clients are hybrid or remote-first. We invoice in USD and deliver in Slack/Jira.",
      },
      {
        question: "How is this different from the national page?",
        answer:
          "Same retainers and lab. This page targets Amsterdam search intent. National overview: /qa-services-europe.",
      },
      {
        question: "How do we start?",
        answer:
          "Book a free QA audit at /contact. Share staging, stack, and next release date.",
      },
    ],
    countryName: "Netherlands",
    ogLocale: "en_GB",
    hreflang: "en-EU",
  },
];

export function getMarket(slug: string) {
  return markets.find((market) => market.slug === slug);
}

export function countryMarkets() {
  return markets.filter((market) => market.tier !== "city");
}

export function cityMarkets() {
  return markets.filter((market) => market.tier === "city");
}

/**
 * One reciprocal hreflang cluster: the homepage (generic English / x-default) plus the
 * country pages that are regional variants of the same offer. Every member page emits
 * this exact map (including itself) so Google can trust it. City pages and /qa-services-europe
 * are NOT members (no valid single region code / not an equivalent variant) and emit none.
 */
export const marketLanguageAlternates = {
  en: "/",
  "en-US": "/qa-services-usa",
  "en-CA": "/qa-services-canada",
  "en-GB": "/qa-services-uk",
  "en-AU": "/qa-services-australia",
  "en-DE": "/qa-services-germany",
  "x-default": "/",
} as const;

export const hreflangClusterPaths: ReadonlySet<string> = new Set(
  Object.values(marketLanguageAlternates),
);

export const outsourcedQa = {
  path: "/outsourced-qa",
  navLabel: "Outsourced QA",
  navDescription: "Senior coverage this month — without a six-week hiring cycle.",
  eyebrow: "Outsourced QA",
  h1: "Outsourced QA that product teams can actually run with",
  title: "Outsourced QA for Startups | Monthly Testing Retainers from $449",
  description:
    "Outsource software QA without losing visibility. Monthly retainers for manual testing, API validation, and Playwright automation for US, UK, and EU teams from $449.",
  keywords: [
    "outsourced QA",
    "outsource software testing",
    "QA as a service",
    "hire QA agency",
    "outsourced QA for startups",
    "remote software testing services",
    "outsourced QA Europe",
  ],
  intro:
    "Outsourced QA fails when the vendor hides in a ticket pile. It works when a named pod sits in your Slack, tests the journeys that make revenue, and reports like an in-house teammate. That is the TestSync Lab retainer — USA-first, also built for UK, Canada, Australia, and Europe.",
  highlights: [
    {
      title: "Capacity this month, not next quarter",
      detail:
        "Typical start is 3–5 business days after scope. Urgent releases can get a focused smoke + regression cycle sooner — tell us the date on the audit form.",
    },
    {
      title: "You keep the quality bar",
      detail:
        "We do not throw 40 junior testers at a checklist. Senior exploratory work, then automation on paths that matter, with a package you can upgrade.",
    },
    {
      title: "Built for US, UK, CA, AU, and European buyers",
      detail:
        "USD pricing, English reporting, GitHub/Jira/Slack, follow-the-sun verification. Open the matching market page if you want timezone-specific detail.",
    },
  ],
  pains: [
    {
      title: "Agencies that sell hours, not outcomes",
      detail:
        "Hourly billing punishes busy release weeks. A retainer reserves capacity so quality does not stop when the invoice anxiety starts.",
    },
    {
      title: "You still do not know what was tested",
      detail:
        "Every cycle includes written findings, severity, and evidence. Weekly summaries go to the person who owns the release — not a buried PDF.",
    },
    {
      title: "Offshore dump vs. a partner you can brief",
      detail:
        "Share tickets, staging, and the next date. We keep meetings light so engineers are not translating for a 20-person test factory.",
    },
  ],
  faqs: [
    {
      question: "How is outsourced QA different from hiring in-house?",
      answer:
        "Hiring is right when quality ownership must sit inside the company every day. Outsourcing a retainer is right when you need senior coverage before the next launch and cannot wait on recruiting. Many teams do both over a year — retainer now, hire later.",
    },
    {
      question: "Will we lose context if testers rotate?",
      answer:
        "Retainers keep context warm on purpose. You get a small named pod, not a random bench. Regression memory and automation grow month over month on the same product.",
    },
    {
      question: "What do you need from us to start?",
      answer:
        "Staging or test builds, acceptance criteria or tickets, and a shared Slack or email channel. A free QA audit maps risk to Basic, Growth, Scale, or Enterprise before you buy.",
    },
  ],
} as const;

export const qaAgency = {
  path: "/qa-agency",
  navLabel: "QA agency",
  navDescription: "Who TestSync Lab is — a remote QA agency for SaaS teams.",
  eyebrow: "TestSync Lab QA agency",
  h1: "TestSync Lab is a remote QA agency for SaaS teams",
  title: "TestSync Lab QA Agency | Remote Software Testing Retainers from $449",
  description:
    "TestSync Lab is a remote software QA agency for SaaS startups and product teams. Monthly testing retainers from $449 cover manual QA, API testing, Playwright automation, and AI product QA worldwide.",
  keywords: [
    "TestSync Lab",
    "TestSync Lab QA agency",
    "QA agency",
    "remote QA agency",
    "software QA agency",
    "hire QA agency for SaaS",
    "software testing agency",
    "QA testing company",
  ],
  intro:
    "TestSync Lab is not a generic IT shop. We are a focused remote QA agency: named testers, month-to-month retainers, and clear release reporting for SaaS teams that ship every week. You get senior exploratory testing, API checks, Playwright automation, and optional AI product QA — without waiting on a full-time hire.",
  highlights: [
    {
      title: "A real QA agency model, not ticket dumping",
      detail:
        "You work with a small named pod. Strategy and execution stay close — risk maps, reproducible bugs, and weekly cadence instead of a black-box bench.",
    },
    {
      title: "Built for SaaS release trains",
      detail:
        "Manual + API + Playwright + performance gates under one retainer. Packages start at $449/mo so finance can budget quality like any other vendor.",
    },
    {
      title: "Global buyers, English delivery",
      detail:
        "USD pricing, Slack/Jira/GitHub workflows, and follow-the-sun verification for US, Canadian, UK, and worldwide product teams.",
    },
  ],
  pains: [
    {
      title: "“Agency” that only sells junior hours",
      detail:
        "Busy sprints should not explode your invoice. Retainers reserve senior capacity so coverage does not stop when the release gets hard.",
    },
    {
      title: "Website looks fine — nobody knows who you are",
      detail:
        "Buyers need a clear entity: who TestSync Lab is, what we test, and how to start. This page + About + LinkedIn are that public footprint.",
    },
    {
      title: "Hiring is too slow for the next launch",
      detail:
        "A free QA audit maps risk this week. Most retainers start in days, not after a three-month recruiting cycle.",
    },
  ],
  faqs: [
    {
      question: "Is TestSync Lab a real QA agency or only a website?",
      answer:
        "TestSync Lab is a remote software QA agency. We deliver monthly retainers for manual testing, API testing, Playwright automation, performance checks, and AI product QA. You can review services, pricing, About, and book a free audit at testsynclab.com.",
    },
    {
      question: "Where does TestSync Lab work from?",
      answer:
        "We deliver remotely for product teams worldwide, with strong focus on US and Canadian SaaS buyers. Engagements run in English over Slack, Jira, and GitHub — not a walk-in storefront model.",
    },
    {
      question: "How do I hire TestSync Lab?",
      answer:
        "Start with a free QA audit. We return a practical risk map and recommend Basic ($999), Growth ($1,899), Scale ($2,799), or a scoped AI testing sprint. Month-to-month — no annual lock-in required.",
    },
  ],
} as const;

export const marketNavChildren = [
  {
    href: "/qa-agency",
    label: "QA agency overview",
    description: "Who TestSync Lab is as a remote QA agency.",
  },
  {
    href: "/qa-services-usa",
    label: "QA for US teams",
    description: "Remote retainers for United States product teams.",
  },
  {
    href: "/qa-services-new-york",
    label: "QA for New York",
    description: "NYC / EST overnight verification.",
  },
  {
    href: "/qa-services-san-francisco",
    label: "QA for San Francisco",
    description: "Bay Area / PST follow-the-sun QA.",
  },
  {
    href: "/qa-services-canada",
    label: "QA for Canadian teams",
    description: "USD packages and ET/PT-friendly handoffs.",
  },
  {
    href: "/qa-services-toronto",
    label: "QA for Toronto",
    description: "Toronto SaaS — ET handoffs.",
  },
  {
    href: "/qa-services-uk",
    label: "QA for UK teams",
    description: "USD retainers with UK-hour overlap.",
  },
  {
    href: "/qa-services-london",
    label: "QA for London",
    description: "London SaaS — UK-hour overlap.",
  },
  {
    href: "/qa-services-australia",
    label: "QA for Australian teams",
    description: "USD packages and AEST-friendly handoffs.",
  },
  {
    href: "/qa-services-europe",
    label: "QA for European teams",
    description: "USD retainers with CET-friendly overlap.",
  },
  {
    href: "/qa-services-germany",
    label: "QA for German teams",
    description: "Remote QA for German SaaS — English delivery.",
  },
  {
    href: "/qa-services-austin",
    label: "QA for Austin",
    description: "Remote QA for Austin product teams.",
  },
  {
    href: "/qa-services-seattle",
    label: "QA for Seattle",
    description: "Remote QA for Seattle product teams.",
  },
  {
    href: "/qa-services-chicago",
    label: "QA for Chicago",
    description: "Remote QA for Chicago product teams.",
  },
  {
    href: "/qa-services-los-angeles",
    label: "QA for Los Angeles",
    description: "Remote QA for Los Angeles product teams.",
  },
  {
    href: "/qa-services-boston",
    label: "QA for Boston",
    description: "Remote QA for Boston product teams.",
  },
  {
    href: "/qa-services-dallas",
    label: "QA for Dallas",
    description: "Remote QA for Dallas product teams.",
  },
  {
    href: "/qa-services-denver",
    label: "QA for Denver",
    description: "Remote QA for Denver product teams.",
  },
  {
    href: "/qa-services-miami",
    label: "QA for Miami",
    description: "Remote QA for Miami product teams.",
  },
  {
    href: "/qa-services-vancouver",
    label: "QA for Vancouver",
    description: "Remote QA for Vancouver product teams.",
  },
  {
    href: "/qa-services-sydney",
    label: "QA for Sydney",
    description: "Remote QA for Sydney product teams.",
  },
  {
    href: "/qa-services-melbourne",
    label: "QA for Melbourne",
    description: "Remote QA for Melbourne product teams.",
  },
  {
    href: "/qa-services-manchester",
    label: "QA for Manchester",
    description: "Remote QA for Manchester product teams.",
  },
  {
    href: "/qa-services-berlin",
    label: "QA for Berlin",
    description: "Remote QA for Berlin product teams.",
  },
  {
    href: "/qa-services-amsterdam",
    label: "QA for Amsterdam",
    description: "Remote QA for Amsterdam product teams.",
  },
  {
    href: "/remote-qa-services",
    label: "Remote QA services",
    description: "Follow-the-sun QA without a local hire.",
  },
  {
    href: "/qa-outsourcing",
    label: "QA outsourcing",
    description: "Outsource software QA on a monthly retainer.",
  },
  {
    href: "/outsourced-qa",
    label: "Outsourced QA",
    description: "Senior coverage without a hiring cycle.",
  },
] as const;
