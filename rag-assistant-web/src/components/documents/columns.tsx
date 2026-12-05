// src/components/documents/columns.tsx
// Table configuration: WHICH features the table uses and WHAT columns it shows.
// Kept outside the component so these objects are created once, not on every render.
import {
  createColumnHelper,
  createPaginatedRowModel,
  rowPaginationFeature,
  tableFeatures,
} from "@tanstack/react-table";
import { FileText, Trash } from "lucide-react";
import type { DocumentItem } from "@/types";
import { formatDate, formatFileSize, getFileType } from "@/lib/format";
import { StatusBadge } from "./StatusBadge";

// Things the table needs from the page, like "what happens when Delete is clicked".
// Columns are defined outside React, so they reach these through table.options.meta.
export interface DocumentsTableMeta {
  onDelete: (document: DocumentItem) => void;
}

// TanStack Table v9: you register only the features you use.
export const documentsTableFeatures = tableFeatures({
  rowPaginationFeature, // adds pagination state + APIs (nextPage, getPageCount, ...)
  paginatedRowModel: createPaginatedRowModel(), // slices the rows into pages
  tableMeta: {} as DocumentsTableMeta, // type-only: tells TypeScript the shape of `meta`
});

const column = createColumnHelper<
  typeof documentsTableFeatures,
  DocumentItem
>();

export const documentColumns = column.columns([
  // accessor('title') = this column reads row.title
  column.accessor("title", {
    header: "Name",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <FileText size={18} />
        </div>
        <div className="min-w-0">
          <p className="truncate font-medium text-ink">{row.original.title}</p>
          <p className="truncate text-xs text-ink-muted">
            {row.original.fileName}
          </p>
        </div>
      </div>
    ),
  }),

  // An accessor can also be a function: the value is CALCULATED from the row.
  column.accessor((doc) => getFileType(doc.fileName), {
    id: "type",
    header: "Type",
    cell: ({ getValue }) => (
      <span className="rounded-md bg-canvas px-2 py-0.5 font-mono text-xs font-medium text-ink-muted ring-1 ring-surface-border">
        {getValue()}
      </span>
    ),
  }),

  column.accessor("sizeBytes", {
    header: "Size",
    cell: ({ getValue }) => formatFileSize(getValue()),
  }),

  column.accessor("uploadedAt", {
    header: "Uploaded on",
    cell: ({ getValue }) => formatDate(getValue()),
  }),

  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => <StatusBadge status={getValue()} />,
  }),

  // display = a column with no data behind it, only UI (buttons)
  column.display({
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row, table }) => (
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => table.options.meta?.onDelete(row.original)}
          aria-label={`Delete ${row.original.title}`}
          title="Delete"
          className="rounded-lg p-2 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <Trash size={16} />
        </button>
      </div>
    ),
  }),
]);
