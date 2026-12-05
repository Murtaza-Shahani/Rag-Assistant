import { cn } from "@/lib/cn";
import type { DocumentStatus } from "@/types";
//import {cn} from "@/lib/utils";

const STATUS_STYLES: Record<
  DocumentStatus,
  { label: string; className: string }
> = {
  ready: {
    label: "Ready",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  },
  processing: {
    label: "Processing",
    className: "bg-amber-50 text-amber-700 ring-amber-600/20",
  },
  failed: {
    label: "Failed",
    className: "bg-red-50 text-red-700 ring-red-600/20",
  },
};
export function StatusBadge({ status }: { status: DocumentStatus }) {
  const { label, className } = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
