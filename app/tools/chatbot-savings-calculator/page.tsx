import type { Metadata } from "next";
import { ChatbotSavingsTool } from "@/components/tools/chatbot-savings";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import { getTool } from "@/lib/tools";

const tool = getTool("chatbot-savings-calculator");

export const metadata: Metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <ChatbotSavingsTool />
    </ToolPage>
  );
}
