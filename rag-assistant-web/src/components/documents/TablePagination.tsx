// src/components/documents/TablePagination.tsx
// Pagination bar. It only receives plain numbers and callbacks, so it doesn't
// depend on TanStack Table and can be reused under any list.
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

interface TablePaginationProps {
  pageIndex: number; // 0-based: the first page is 0
  pageCount: number;
  pageSize: number;
  totalRows: number;
  onPageChange: (pageIndex: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export function TablePagination({
  pageIndex,
  pageCount,
  pageSize,
  totalRows,
  onPageChange,
  onPageSizeChange,
}: TablePaginationProps) {
  // "Showing 11–20 of 23"
  const firstRow = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const lastRow = Math.min((pageIndex + 1) * pageSize, totalRows);
  const canGoBack = pageIndex > 0;
  const canGoForward = pageIndex < pageCount - 1;

  const navButton =
    "flex size-8 items-center justify-center rounded-lg border border-surface-border text-ink-muted transition-colors hover:bg-canvas disabled:pointer-events-none disabled:opacity-40";

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-surface-border px-4 py-3 text-sm">
      <p className="text-ink-muted">
        Showing{" "}
        <span className="font-medium text-ink">
          {firstRow}–{lastRow}
        </span>{" "}
        of <span className="font-medium text-ink">{totalRows}</span> documents
      </p>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 text-ink-muted">
          Rows per page
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="rounded-lg border border-surface-border bg-surface px-2 py-1 text-ink outline-none focus:border-brand"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        <nav className="flex items-center gap-1" aria-label="Pagination">
          <button
            type="button"
            onClick={() => onPageChange(pageIndex - 1)}
            disabled={!canGoBack}
            aria-label="Previous page"
            className={navButton}
          >
            <ChevronLeft size={16} />
          </button>

          {/* One button per page: Array.from({ length: 3 }) → [0, 1, 2] */}
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onPageChange(index)}
              aria-current={index === pageIndex ? "page" : undefined}
              className={cn(
                "size-8 rounded-lg text-sm font-medium transition-colors",
                index === pageIndex
                  ? "bg-brand-gradient text-white shadow-sm"
                  : "text-ink-muted hover:bg-canvas",
              )}
            >
              {index + 1}
            </button>
          ))}

          <button
            type="button"
            onClick={() => onPageChange(pageIndex + 1)}
            disabled={!canGoForward}
            aria-label="Next page"
            className={navButton}
          >
            <ChevronRight size={16} />
          </button>
        </nav>
      </div>
    </div>
  );
}
