import type { Metadata } from "next";
import { WebsiteCheckTool } from "@/components/tools/website-check";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import { getTool } from "@/lib/tools";

const tool = getTool("website-check");

export const metadata: Metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <WebsiteCheckTool />
    </ToolPage>
  );
}
