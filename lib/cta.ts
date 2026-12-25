import { allRoles } from "@/lib/roles";
export const FREE_QA_AUDIT_LABEL = "Get a free QA audit" as const;
export const FREE_CONSULT_LABEL = "Get a Free Quote" as const;

/** General (all services) consultation — used by header and sticky CTAs. */
export function consultHref(source?: string) {
  const params = new URLSearchParams({ plan: "general" });
  if (source) params.set("source", source);
  return `/contact?${params.toString()}`;
}
export const FREE_QA_AUDIT_PLAN = "audit" as const;
export const AI_CONSULT_LABEL = "Talk about AI testing" as const;
export const AI_CONSULT_PLAN = "ai" as const;

export const PLAN_LABELS: Record<string, string> = {
  audit: "Free QA Audit",
  "release-check": "1-week QA trial ($449 fixed)",
  starter: "Starter",
  basic: "Basic",
  growth: "Growth",
  scale: "Scale",
  enterprise: "Enterprise",
  ai: "AI testing",
  "ai-test-sprint": "AI Testing Sprint",
  "ai-qa-retainer": "AI + QA retainer add-on",
  "ai-sprint": "AI Feature Sprint (build + test)",
  "ai-pod": "AI + QA pod",
  "support-bot": "AI Chat Assistant ($99/mo)",
  "support-shared": "Live Chat Team ($449/mo)",
  "support-desk": "Dedicated Support Agent ($999/mo)",
  "support-voice": "Phone + Chat Support Agent ($1,399/mo)",
  "sales-outreach": "AI Lead Generation ($449/mo)",
  "sales-team": "Dedicated Sales Assistant ($1,299/mo)",
  "sales-caller": "Sales Caller / Appointment Setter ($1,799/mo)",
  "support-sales-custom": "AI support & sales team",
  build: "Build: AI / website / app",
  "build-chatbot": "AI chatbot (from $449 + $99/mo)",
  "build-agent": "AI agent & automation (from $1,499)",
  "build-website": "Website or landing page (from $449)",
  "build-app": "Web or mobile app MVP (from $2,999)",
  "hire-starter": "Starter Engineer ($449/mo)",
  "hire-dev": "Dedicated Developer ($1,499/mo)",
  "hire-ai-part": "Part-time AI/ML Engineer ($1,199/mo)",
  "hire-ai-full": "Dedicated AI/ML Engineer ($2,199/mo)",
  "hire-ai-pod": "AI Product Team ($4,499/mo)",
  general: "Free consultation",
};

export function planDisplayName(plan: string) {
  if (PLAN_LABELS[plan]) return PLAN_LABELS[plan];
  if (plan.startsWith("role-")) {
    const role = allRoles.find((item) => `role-${item.id}` === plan);
    return role ? `${role.title} (part-time from $449, full-time ${role.fullTime}/mo)` : "Custom remote team";
  }
  return plan.replace(/-/g, " ");
}

/** The paid 1-week trial (URL kept as /qa-release-check for SEO). */
export function trialHref(source?: string) {
  const params = new URLSearchParams({ plan: "release-check" });
  if (source) params.set("source", source);
  return `/contact?${params.toString()}`;
}

/** Free QA audit: dedicated short-form landing page. */
export function auditHref(source?: string) {
  if (!source) return "/free-qa-audit";
  return `/free-qa-audit?${new URLSearchParams({ source }).toString()}`;
}

export function isAiInquiry(plan: string) {
  return plan === AI_CONSULT_PLAN || plan.startsWith("ai-");
}

export function aiHref(source?: string, plan: string = AI_CONSULT_PLAN) {
  const params = new URLSearchParams({ plan });
  if (source) params.set("source", source);
  return `/contact?${params.toString()}`;
}
