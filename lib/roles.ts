/**
 * "Hire by role" — remote agents clients search for by job title.
 * Every role: part-time starter from $449/mo, full-time dedicated price, risk-free first week.
 * Plan ids are "role-<id>" so leads show exactly which role was clicked.
 */

export const ROLES_PATH = "/hire-remote-agents" as const;

export type RemoteRole = {
  id: string;
  title: string;
  searchName: string;
  summary: string;
  tasks: string[];
  tools: string;
  fullTime: string;
  note?: string;
};

export type RoleGroup = {
  id: string;
  title: string;
  roles: RemoteRole[];
};

export function roleHref(roleId: string, source = "roles-page") {
  const need = roleId.startsWith("sales") || roleId.startsWith("lead") || roleId.startsWith("appointment")
    ? "sales"
    : roleId.startsWith("qa") || roleId.startsWith("developer")
      ? "build"
      : "support";
  return `/contact?plan=role-${roleId}&need=${need}&source=${source}`;
}

export const roleGroups: RoleGroup[] = [
  {
    id: "support",
    title: "Customer support",
    roles: [
      {
        id: "support-agent",
        title: "Customer Support Agent",
        searchName: "outsourced customer support agent",
        summary: "Answers your customers by chat, email, and tickets in your business hours.",
        tasks: ["Live chat, email & ticket replies", "Orders, returns, refunds by your rules", "Escalations to your team"],
        tools: "Zendesk, Gorgias, Freshdesk, Intercom, Shopify, WhatsApp",
        fullTime: "$999",
      },
      {
        id: "phone-support",
        title: "Phone Support Agent",
        searchName: "outsourced phone support agent",
        summary: "Takes inbound calls and callbacks in clear English, plus chat and email.",
        tasks: ["Inbound calls & callbacks", "Call notes in your CRM", "Chat and email cover too"],
        tools: "Aircall, RingCentral, Dialpad, your CRM",
        fullTime: "$1,399",
      },
      {
        id: "customer-success",
        title: "Customer Success Manager (CSM)",
        searchName: "virtual customer success manager",
        summary: "Onboards new customers, checks in, and keeps accounts healthy so they renew.",
        tasks: ["Onboarding calls & guides", "Health checks and QBR prep", "Renewal and upsell follow-ups"],
        tools: "HubSpot, Salesforce, Intercom, Gainsight, Notion",
        fullTime: "$1,499",
      },
    ],
  },
  {
    id: "collections",
    title: "Billing & collections",
    roles: [
      {
        id: "collections-agent",
        title: "Collections & Accounts Receivable Agent",
        searchName: "outsourced collections agent",
        summary: "Polite, persistent follow-up on your overdue invoices by email and phone.",
        tasks: ["Payment reminders by email & call", "Payment plans within your rules", "AR aging reports every week"],
        tools: "QuickBooks, Xero, Stripe, Chargebee, Sheets",
        fullTime: "$1,299",
        note: "First-party collections only (your own customers and invoices), following your policies and the rules of your country. We are not a licensed third-party debt collection agency.",
      },
      {
        id: "billing-support",
        title: "Billing Support Agent",
        searchName: "billing support outsourcing",
        summary: "Handles invoices, failed payments, refunds, and billing questions.",
        tasks: ["Failed-payment recovery emails", "Invoice and refund requests", "Subscription changes"],
        tools: "Stripe, Chargebee, Recurly, QuickBooks",
        fullTime: "$999",
      },
    ],
  },
  {
    id: "sales",
    title: "Sales & lead generation",
    roles: [
      {
        id: "lead-generation",
        title: "Lead Generation Agent",
        searchName: "lead generation agent",
        summary: "Finds and researches the right leads and runs personal outreach.",
        tasks: ["Lead lists for your ICP", "Email & LinkedIn outreach", "Warm replies to your inbox"],
        tools: "Apollo, LinkedIn, Sales Navigator, HubSpot",
        fullTime: "$1,099",
      },
      {
        id: "sales-assistant",
        title: "Sales Development Rep (SDR)",
        searchName: "outsourced SDR",
        summary: "Works your pipeline every day and books meetings on your calendar.",
        tasks: ["Outreach & follow-ups", "Live sales chat", "Meetings booked, CRM kept clean"],
        tools: "HubSpot, Pipedrive, Salesforce, Calendly",
        fullTime: "$1,299",
      },
      {
        id: "appointment-setter",
        title: "Appointment Setter / Cold Caller",
        searchName: "appointment setter",
        summary: "Calls leads and lists, qualifies them, and books appointments.",
        tasks: ["Cold & warm calling", "Qualification by your script", "Reminders to cut no-shows"],
        tools: "Aircall, Dialpad, Kixie, your CRM",
        fullTime: "$1,799",
      },
    ],
  },
  {
    id: "marketing",
    title: "Marketing",
    roles: [
      {
        id: "marketing-assistant",
        title: "Marketing Assistant",
        searchName: "virtual marketing assistant",
        summary: "Keeps your marketing running: posts, emails, and simple reports.",
        tasks: ["Social posts & scheduling", "Email campaigns & newsletters", "Weekly marketing report"],
        tools: "Canva, Meta Business, Mailchimp, Klaviyo, Buffer",
        fullTime: "$999",
      },
      {
        id: "social-media",
        title: "Social Media & Community Agent",
        searchName: "social media manager outsourcing",
        summary: "Replies to comments and DMs and keeps your community active.",
        tasks: ["Comment & DM replies", "Community moderation", "Lead capture from social"],
        tools: "Meta, Instagram, TikTok, LinkedIn, X",
        fullTime: "$999",
      },
    ],
  },
  {
    id: "backoffice",
    title: "Back office & MIS",
    roles: [
      {
        id: "mis-executive",
        title: "MIS / Reporting Executive",
        searchName: "MIS executive outsourcing",
        summary: "Builds and updates your reports and dashboards so numbers are ready every week.",
        tasks: ["Excel / Google Sheets reports", "Power BI / Looker dashboards", "Data cleaning & reconciliation"],
        tools: "Excel, Google Sheets, Power BI, Looker Studio, SQL",
        fullTime: "$1,099",
      },
      {
        id: "virtual-assistant",
        title: "Virtual Assistant / Data Entry",
        searchName: "virtual assistant data entry",
        summary: "Takes repetitive admin off your plate.",
        tasks: ["Data entry & CRM updates", "Order processing", "Inbox & calendar management"],
        tools: "Google Workspace, Microsoft 365, Shopify, CRMs",
        fullTime: "$899",
      },
    ],
  },
  {
    id: "tech",
    title: "Tech",
    roles: [
      {
        id: "qa-tester",
        title: "QA Tester",
        searchName: "remote QA tester",
        summary: "Tests your web, mobile, and ecommerce releases before customers do.",
        tasks: ["Manual & regression testing", "Clear bug reports", "Automation on Growth plans"],
        tools: "Jira, Playwright, Cypress, Postman",
        fullTime: "$999",
      },
      {
        id: "developer",
        title: "Developer / AI Engineer",
        searchName: "hire remote developer",
        summary: "Builds features, websites, chatbots, and AI automations.",
        tasks: ["React / Next.js / Node", "AI chatbots & agents", "QA-checked releases"],
        tools: "GitHub, Vercel, OpenAI, Claude",
        fullTime: "$1,499",
      },
    ],
  },
];

export const allRoles = roleGroups.flatMap((group) => group.roles);

export const roleFaqs = [
  {
    question: "How quickly can an agent start?",
    answer: "Usually within 5–7 days after a short call: we learn your product, tools, and tone, then start with a risk-free first week.",
  },
  {
    question: "What does part-time from $449 include?",
    answer: "About 15–20 hours a week from a trained agent in the role you choose. Move to full-time at the start of any month.",
  },
  {
    question: "Do agents work in our hours and our tools?",
    answer: "Yes. Agents work in your business hours (USA, UK, Europe, Gulf, or Australia) inside your own tools, with named logins and only the access they need.",
  },
  {
    question: "Can we combine several roles?",
    answer: "Yes — for example a support agent plus a collections agent, or an SDR plus a marketing assistant. Teams of two or more roles get 10% off.",
  },
] as const;
