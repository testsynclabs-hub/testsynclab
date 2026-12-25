import type { Metadata } from "next";
import { ServiceSeoPage, serviceSeoMetadata } from "@/components/service-seo-page";
import { getGrowthLanding } from "@/lib/growth-landings";

const landing = getGrowthLanding("ai-chatbot-development")!;

export const metadata: Metadata = serviceSeoMetadata(landing);

export default function AiChatbotDevelopmentPage() {
  return <ServiceSeoPage landing={landing} />;
}
