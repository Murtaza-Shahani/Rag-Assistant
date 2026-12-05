// src/app/upload/page.tsx
// Server Component: only the page frame. The interactive form is a client component.
import { Info, ShieldCheck } from "lucide-react";
import { UploadForm } from "@/components/upload/UploadForm";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";

const TIPS = [
  "Text-based PDFs give the best answers; scanned images may not be readable.",
  "Use a clear title so you can find the document in chat sources.",
  "The category helps filter documents when you ask questions.",
  "Large files take longer to process before they are searchable.",
];

export default function UploadPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Upload Documents"
        description="Add files to your knowledge base. The assistant will use them to answer your questions."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Form card: takes 2 of 3 columns on large screens */}
        <section className="rounded-xl border border-surface-border bg-surface p-6 shadow-sm lg:col-span-2">
          <UploadForm />
        </section>

        {/* Tips card */}
        <aside className="h-fit space-y-4 rounded-xl border border-surface-border bg-surface p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Info size={16} className="text-brand" />
            Upload tips
          </h2>
          <ul className="space-y-3">
            {TIPS.map((tip) => (
              <li key={tip} className="flex gap-2 text-sm text-ink-muted">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                {tip}
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 border-t border-surface-border pt-4 text-xs text-ink-muted">
            <ShieldCheck size={14} className="text-emerald-600" />
            Your documents stay private to your account.
          </p>
        </aside>
      </div>
    </PageContainer>
  );
}
