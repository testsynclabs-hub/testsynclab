import type { Metadata } from "next";
import { ServiceSeoPage, serviceSeoMetadata } from "@/components/service-seo-page";
import { getGrowthLanding } from "@/lib/growth-landings";

const landing = getGrowthLanding("hire-ai-ml-engineers")!;

export const metadata: Metadata = serviceSeoMetadata(landing);

export default function HireAiMlEngineersPage() {
  return <ServiceSeoPage landing={landing} />;
}
