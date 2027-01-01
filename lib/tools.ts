export type ToolInfo = {
  slug: string;
  path: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  faqs: { question: string; answer: string }[];
};

export const tools: ToolInfo[] = [
  {
    slug: "accessibility-checker",
    path: "/tools/accessibility-checker",
    name: "Accessibility checker (WCAG)",
    title: "Free ADA & WCAG Website Accessibility Checker (2.2 AA)",
    description:
      "Free ADA compliance and website accessibility checker. Test any page for WCAG 2.2 AA problems: missing alt text, unlabeled buttons and form fields, blocked zoom, headings and more, with fixes.",
    h1: "Free website accessibility checker",
    intro: "Enter a page address. In a few seconds you’ll get an accessibility score, the WCAG 2.2 problems we found and how to fix each one.",
    faqs: [
      { question: "Is the accessibility checker free?", answer: "Yes. No sign-up. You can run a few checks per minute." },
      { question: "What does it check?", answer: "Page language and title, blocked pinch-to-zoom, images without alt text, links and buttons with no accessible name, form fields without labels, autofill on personal-data fields, headings, skip link, main landmark, embedded frames, keyboard order (tabindex), vague link text and duplicate IDs. It also tells you if the site uses an accessibility overlay widget." },
      { question: "Does a good score mean my site is accessible?", answer: "No. Automated checks catch roughly a third of accessibility issues. Keyboard traps, focus order, what a screen reader actually announces and problems in checkout need a person to test. We offer a free manual review of your homepage and one key journey." },
      { question: "Which laws does this relate to?", answer: "WCAG 2.2 AA is the standard behind the ADA in the US, the Equality Act in the UK, the DDA in Australia, the AODA in Canada and the European Accessibility Act. This tool is a quick check, not legal advice." },
      { question: "Can you fix the issues for us?", answer: "Yes. A full audit of up to 10 pages with a report and a retest starts at $699, and our developers can make the fixes on Shopify, React, Next.js and most other stacks." },
    ],
  },
  {
    slug: "website-check",
    path: "/tools/website-check",
    name: "Website quick-check",
    title: "Free Website Checker — Broken Links, Mobile & Speed",
    description:
      "Free website checker: test any page for broken links, mobile-readiness, HTTPS, response time, title, meta description and missing image alt text in seconds.",
    h1: "Free website quick-check",
    intro: "Paste a page address. In about 20 seconds you’ll see broken links, mobile-readiness, speed and basic SEO issues.",
    faqs: [
      { question: "Is the website checker free?", answer: "Yes. No sign-up. You can run a few checks per minute." },
      { question: "What does it check?", answer: "The page’s HTTP status, HTTPS, server response time, HTML size, mobile viewport tag, title, meta description, H1 headings, images missing alt text, and the first 25 links on the page." },
      { question: "Why does a link show as failed when it works in my browser?", answer: "Some websites block automated requests or require a login. Open the link yourself to confirm." },
      { question: "Is this the same as a full QA test?", answer: "No. It checks one page from a server. A QA test covers every user journey, forms and payments on real phones and browsers." },
    ],
  },
  {
    slug: "chatbot-savings-calculator",
    path: "/tools/chatbot-savings-calculator",
    name: "AI chatbot savings calculator",
    title: "AI Chatbot ROI Calculator — Support Time & Cost Saved",
    description:
      "Free AI chatbot ROI calculator. Enter your monthly support messages and see how many hours and dollars an AI chatbot could save, and when it pays for itself.",
    h1: "AI chatbot savings calculator",
    intro: "See how much support time an AI chatbot could take off your team, using your own numbers.",
    faqs: [
      { question: "How is the saving calculated?", answer: "Messages per month × share of repeat questions × share the AI solves alone × minutes per reply, converted to hours and multiplied by your hourly support cost." },
      { question: "What share can an AI chatbot solve?", answer: "It depends on your questions and how well the bot is trained on your content. Set the slider to your own estimate; the calculator does not assume a fixed number." },
      { question: "What does a chatbot cost with TestSync Lab?", answer: "Our AI Chat Assistant is $449 one-time setup plus $99 per month, trained on your content and tested by our QA team before launch." },
    ],
  },
  {
    slug: "bug-report-generator",
    path: "/tools/bug-report-generator",
    name: "Bug report generator",
    title: "Free Bug Report Template Generator — Jira, GitHub & Plain Text",
    description:
      "Write a clear bug report in a minute. Free bug report template generator with steps to reproduce, expected vs actual, severity and environment. Copy to Jira, GitHub or Linear.",
    h1: "Bug report generator",
    intro: "Fill in the form and copy a clean bug report for Jira, GitHub, Linear or email. Tips appear if something is missing.",
    faqs: [
      { question: "What should a good bug report include?", answer: "A specific title, severity, device and browser, numbered steps to reproduce, expected and actual results, and a screenshot or recording." },
      { question: "Is my data saved?", answer: "No. Everything stays in your browser. Nothing is sent to our server." },
      { question: "Which formats are supported?", answer: "Markdown for GitHub and Linear, Jira wiki markup, and plain text for email or Slack." },
    ],
  },
  {
    slug: "qa-cost-calculator",
    path: "/tools/qa-cost-calculator",
    name: "QA cost calculator",
    title: "QA Tester Cost Calculator — In-House Hire vs Outsourced QA",
    description:
      "Compare the real cost of hiring an in-house QA engineer with outsourced QA plans. Enter your salary, overhead and testing hours to see the yearly difference.",
    h1: "QA cost calculator: hire vs outsource",
    intro: "Compare an in-house QA hire with an outsourced QA plan, using the salary and hours that apply to you.",
    faqs: [
      { question: "What is included in the in-house cost?", answer: "Salary plus the overhead percentage you enter, for taxes, benefits, equipment, tools and office. Recruiting time is shown separately." },
      { question: "How many testing hours do I need?", answer: "A small app with weekly releases often needs 10–20 hours a week. Larger products with daily releases usually need a full-time tester or more." },
      { question: "What do TestSync Lab QA plans include?", answer: "Starter ($449/mo, ~15h/week), Basic ($999/mo, ~40h/week manual), Growth ($1,899/mo, adds API and automation) and Scale ($2,799/mo, adds performance and release gates). Month-to-month." },
    ],
  },
];

export function getTool(slug: string) {
  const t = tools.find((x) => x.slug === slug);
  if (!t) throw new Error(`Unknown tool ${slug}`);
  return t;
}
