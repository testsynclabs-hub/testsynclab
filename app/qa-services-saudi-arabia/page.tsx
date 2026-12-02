import type { Metadata } from "next";
import { ServiceSeoPage, serviceSeoMetadata } from "@/components/service-seo-page";
import { getGrowthLanding } from "@/lib/growth-landings";

const landing = getGrowthLanding("qa-services-saudi-arabia")!;

export const metadata: Metadata = serviceSeoMetadata(landing);

export default function QaServicesSaudiArabiaPage() {
  return <ServiceSeoPage landing={landing} />;
}
