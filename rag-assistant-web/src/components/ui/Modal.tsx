// src/components/ui/Modal.tsx
// General-purpose modal window (same native <dialog> approach as ConfirmDialog),
// with a title bar, a close button and any content you put inside.
"use client";

import {
  useEffect,
  useRef,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  locked?: boolean; // true while saving: Escape, backdrop and ✕ are ignored
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  locked = false,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function handleEscape(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    if (!locked) onClose();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget && !locked) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleEscape}
      onClick={handleBackdropClick}
      aria-labelledby="modal-title"
      className="m-auto w-full max-w-lg rounded-2xl bg-surface p-0 shadow-2xl backdrop:bg-sidebar/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-start justify-between gap-4 border-b border-surface-border px-6 py-4">
        <div>
          <h2 id="modal-title" className="text-lg font-semibold text-ink">
            {title}
          </h2>
          {description && (
            <p className="mt-0.5 text-sm text-ink-muted">{description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          disabled={locked}
          aria-label="Close"
          className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-canvas hover:text-ink disabled:opacity-50"
        >
          <X size={18} />
        </button>
      </div>

      {/* Content is only rendered while open, so a form inside starts fresh every time */}
      <div className="p-6">{open && children}</div>
    </dialog>
  );
}
