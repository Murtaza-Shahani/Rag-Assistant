// src/app/chat/page.tsx
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";

export default function ChatPage() {
  return (
    <PageContainer>
      <PageHeader
        title="AI Chat"
        description="Ask questions and get answers from your documents."
      />
    </PageContainer>
  );
}
