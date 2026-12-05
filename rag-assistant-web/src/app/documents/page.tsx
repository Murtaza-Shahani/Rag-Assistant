// src/app/documents/page.tsx
import Link from "next/link";
import { CloudUpload } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";
//import { DocumentsTable } from "@/components/documents/DocumentsTable";
import { MOCK_DOCUMENTS } from "@/lib/mock-data";
import { DocumentsTable } from "@/components/documents/DocumentTable";

export default function DocumentsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="My Documents"
        description="Browse and manage your knowledge base."
        actions={
          <Link
            href="/upload"
            className="flex items-center gap-2 rounded-lg bg-brand-gradient px-4 py-2 text-sm font-medium text-white shadow-lg shadow-brand/30 transition-opacity hover:opacity-90"
          >
            <CloudUpload size={16} />
            Upload document
          </Link>
        }
      />
      <DocumentsTable initialDocuments={MOCK_DOCUMENTS} />
    </PageContainer>
  );
}
