import type { Metadata } from "next";
import { QaCostTool } from "@/components/tools/qa-cost";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import { getTool } from "@/lib/tools";

const tool = getTool("qa-cost-calculator");

export const metadata: Metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <QaCostTool />
    </ToolPage>
  );
}
