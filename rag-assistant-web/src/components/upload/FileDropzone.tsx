// src/components/upload/FileDropzone.tsx
"use client";

import { useRef, useState, type DragEvent, type ChangeEvent } from "react";
import { CloudUpload, FileText, X } from "lucide-react";
import {
  ACCEPTED_EXTENSIONS,
  MAX_FILE_SIZE_MB,
} from "@/schemas/document.schema";
import { formatFileSize } from "@/lib/format";
import { cn } from "@/lib/cn";

// A "controlled" component: it doesn't store the file itself.
// The parent passes the current file in (value) and gets changes out (onChange).
interface FileDropzoneProps {
  value?: File;
  onChange: (file: File | undefined) => void;
  error?: string;
}

export function FileDropzone({ value, onChange, error }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleDragOver(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault(); // without this, the browser opens the file instead of dropping it
    setIsDragging(true);
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) onChange(file);
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) onChange(file);
    event.target.value = ""; // lets you pick the same file again after removing it
  }

  return (
    <div>
      {/* Hidden native file input. The big button below "clicks" it for us. */}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXTENSIONS.join(",")}
        onChange={handleInputChange}
        className="hidden"
      />

      {value ? (
        /* ---------- A file is selected: show it ---------- */
        <div className="flex items-center gap-3 rounded-xl border border-surface-border bg-canvas p-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
            <FileText size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">
              {value.name}
            </p>
            <p className="text-xs text-ink-muted">
              {formatFileSize(value.size)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange(undefined)}
            aria-label="Remove file"
            className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        /* ---------- No file yet: drop area ---------- */
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors",
            isDragging
              ? "border-brand bg-brand/5"
              : error
                ? "border-red-300 bg-red-50/50"
                : "border-surface-border bg-canvas hover:border-brand/50 hover:bg-brand/5",
          )}
        >
          <div className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
            <CloudUpload size={24} />
          </div>
          <p className="text-sm font-medium text-ink">
            {isDragging ? (
              "Drop your file here"
            ) : (
              <>
                <span className="text-brand">Click to browse</span> or drag and
                drop
              </>
            )}
          </p>
          <p className="text-xs text-ink-muted">
            PDF, DOCX, TXT or MD · up to {MAX_FILE_SIZE_MB} MB
          </p>
        </button>
      )}

      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
