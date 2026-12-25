import type { Metadata } from "next";
import { ServiceSeoPage, serviceSeoMetadata } from "@/components/service-seo-page";
import { getGrowthLanding } from "@/lib/growth-landings";

const landing = getGrowthLanding("appointment-setting-services")!;

export const metadata: Metadata = serviceSeoMetadata(landing);

export default function AppointmentSettingServicesPage() {
  return <ServiceSeoPage landing={landing} />;
}
