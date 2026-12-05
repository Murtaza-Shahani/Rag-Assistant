// src/components/documents/DocumentsTable.tsx
"use client"; // holds state (the list, the current page) and handles clicks

import { useState } from "react";
import { useTable, type PaginationState } from "@tanstack/react-table";
import { toast } from "sonner";
import type { DocumentItem } from "@/types";
import { documentColumns, documentsTableFeatures } from "./columns";
import { TablePagination } from "./TablePagination";
import { ConfirmDialog } from "../ui/ConfirmDialog";

interface DocumentsTableProps {
  initialDocuments: DocumentItem[];
}

export function DocumentsTable({ initialDocuments }: DocumentsTableProps) {
  // For now the list lives in local state so Delete can remove rows.
  // Later this becomes a React Query hook (useDocuments) + a delete mutation.
  const [documents, setDocuments] = useState(initialDocuments);

  // We own the pagination state ("controlled"), so we can fix the page after a delete.
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const [documentToDelete, setDocumentToDelete] = useState<DocumentItem | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);

  function handleDelete(document: DocumentItem) {
    setDocumentToDelete(document);
  }
  //s2 runs when thr user confirms the deletion in the modal
  async function confirmDelete() {
    if (!documentToDelete) return;
    const deleted = documentToDelete;
    setIsDeleting(true);

    await new Promise((resolve) => setTimeout(resolve, 600));

    const remaining = documents.filter((doc) => doc.id! == deleted.id);
    setDocuments(remaining);
    // If we deleted the last row of the last page, step back one page.
    const lastPageIndex = Math.max(
      0,
      Math.ceil(remaining.length / pagination.pageSize) - 1,
    );
    if (pagination.pageIndex > lastPageIndex) {
      setPagination({ ...pagination, pageIndex: lastPageIndex });
    }

    setIsDeleting(false);
    setDocumentToDelete(null); // closes the dialog
    console.log("Deleted document:", deleted);
    toast.success(`"${deleted.title}" deleted`);
  }

  // function handleDelete(document: DocumentItem) {
  //   // Temporary confirmation; we'll replace it with a proper modal later.
  //   if (!window.confirm(`Delete "${document.title}"? This cannot be undone.`))
  //     return;

  //   const remaining = documents.filter((doc) => doc.id !== document.id);
  //   setDocuments(remaining);

  //   // If we deleted the last row of the last page, step back one page.
  //   const lastPageIndex = Math.max(
  //     0,
  //     Math.ceil(remaining.length / pagination.pageSize) - 1,
  //   );
  //   if (pagination.pageIndex > lastPageIndex) {
  //     setPagination({ ...pagination, pageIndex: lastPageIndex });
  //   }

  //   console.log("Deleted document:", document);
  //   toast.success(`"${document.title}" deleted`);
  // }

  const table = useTable({
    features: documentsTableFeatures,
    columns: documentColumns,
    data: documents,
    state: { pagination },
    onPaginationChange: setPagination,
    autoResetPageIndex: false, // don't jump to page 1 when the data changes (e.g. after a delete)
    meta: { onDelete: handleDelete }, // makes handleDelete reachable from the Actions column
  });

  const rows = table.getRowModel().rows; // only the rows of the CURRENT page

  return (
    <div className="overflow-hidden rounded-xl border border-surface-border bg-surface shadow-sm">
      {/* overflow-x-auto: on small screens the table scrolls sideways instead of breaking the layout */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-canvas text-xs uppercase tracking-wide text-ink-muted">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    scope="col"
                    className="whitespace-nowrap px-4 py-3 font-semibold"
                  >
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody className="divide-y divide-surface-border">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={documentColumns.length}
                  className="px-4 py-12 text-center text-ink-muted"
                >
                  No documents yet. Upload one to get started.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-canvas/60"
                >
                  {row.getAllCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="whitespace-nowrap px-4 py-3 text-ink"
                    >
                      <table.FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <TablePagination
        pageIndex={pagination.pageIndex}
        pageCount={table.getPageCount()}
        pageSize={pagination.pageSize}
        totalRows={documents.length}
        onPageChange={(pageIndex) => table.setPageIndex(pageIndex)}
        onPageSizeChange={(pageSize) =>
          table.setPagination({ pageIndex: 0, pageSize })
        }
      />

      <ConfirmDialog
        open={documentToDelete !== null}
        variant="danger"
        title="Delete document?"
        description={`Are you sure you want to delete "${documentToDelete?.title}"? This cannot be undone.`}
        loading={isDeleting}
        onCancel={() => setDocumentToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
