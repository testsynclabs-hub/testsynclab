import type { Metadata } from "next";
import { BugReportTool } from "@/components/tools/bug-report";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import { getTool } from "@/lib/tools";

const tool = getTool("bug-report-generator");

export const metadata: Metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <BugReportTool />
    </ToolPage>
  );
}
