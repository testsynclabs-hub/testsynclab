import type { Metadata } from "next";
import { ServiceSeoPage, serviceSeoMetadata } from "@/components/service-seo-page";
import { getGrowthLanding } from "@/lib/growth-landings";

const landing = getGrowthLanding("qa-services-uae")!;

export const metadata: Metadata = serviceSeoMetadata(landing);

export default function QaServicesUaePage() {
  return <ServiceSeoPage landing={landing} />;
}
