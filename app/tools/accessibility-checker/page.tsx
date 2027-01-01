import type { Metadata } from "next";
import { A11yCheckTool } from "@/components/tools/a11y-check";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import { getTool } from "@/lib/tools";

const tool = getTool("accessibility-checker");

export const metadata: Metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <A11yCheckTool />
    </ToolPage>
  );
}
