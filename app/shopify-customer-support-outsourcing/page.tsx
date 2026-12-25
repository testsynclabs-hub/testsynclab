import type { Metadata } from "next";
import { ServiceSeoPage, serviceSeoMetadata } from "@/components/service-seo-page";
import { getGrowthLanding } from "@/lib/growth-landings";

const landing = getGrowthLanding("shopify-customer-support-outsourcing")!;

export const metadata: Metadata = serviceSeoMetadata(landing);

export default function ShopifyCustomerSupportOutsourcingPage() {
  return <ServiceSeoPage landing={landing} />;
}
