"use client";

import { useEffect, useRef, type MouseEvent, type SyntheticEvent } from "react";

import { TriangleExclamationPoint, Info, LoaderCircle } from "lucide-react"; // ← "Icon" imported

// ← uses lucide's generic Icon, not ours
import { cn } from "@/lib/cn";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "danger" | "default";
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "cancel",
  variant = "default",
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleEscape(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    if (!loading) onCancel();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget && !loading) onCancel();
  }

  const isDanger = variant === "danger";

  const Icon = isDanger ? TriangleExclamationPoint : Info;

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleEscape}
      onClick={handleBackdropClick}
      aria-labelledby="confirm-dialog-title"
      className="m-auto w-full max-w-md rounded-2xl bg-surface p-0 shadow-2xl backdrop:bg-sidebar/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6">
        <div className="flex gap-4">
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full",
              isDanger ? "bg-red-50 text-red-600" : "bg-brand/10 text-brand",
            )}
          >
            <Icon size={20} />
          </div>
          <div>
            <h2
              id="confirm-dialog-title"
              className="text-base font-semibold text-ink"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-1.5 text-sm text-ink-muted">{description}</p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          {/* autoFocus on Cancel: pressing Enter by accident won't delete anything */}
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-canvas disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60",
              isDanger ? "bg-red-600" : "bg-brand-gradient",
            )}
          >
            {loading && <LoaderCircle size={16} className="animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
