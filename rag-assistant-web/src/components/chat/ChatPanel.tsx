import { Sparkles, X, Send, FileText } from "lucide-react";

interface ChatPanelProps {
  onClose: () => void; // a function that takes nothing and returns nothing
}

export function ChatPanel({ onClose }: ChatPanelProps) {
  return (
    <div
      role="dialog"
      aria-label="Your Personal Assistant"
      className="fixed bottom-24 right-6 z-50 flex h-[560px] max-h-[calc(100vh-8rem)] w-96 max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-surface-border bg-surface shadow-2xl"
    >
      {/* ---------- Header ---------- */}
      <header className="flex items-center gap-3 bg-sidebar px-4 py-3 text-white">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-gradient">
          <Sparkles size={18} />
        </div>
        <div className="flex-1">
          <h2 className="text-sm font-semibold">Your Personal Assistant</h2>
          <p className="flex items-center gap-1.5 text-xs text-sidebar-muted">
            <span className="size-2 rounded-full bg-green-400" />
            Answers from your documents
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="rounded-lg p-1.5 text-sidebar-muted transition-colors hover:bg-sidebar-hover hover:text-white"
        >
          <X size={18} />
        </button>
      </header>

      {/* ---------- Messages area (empty state for now) ---------- */}
      <div className="flex flex-1 flex-col items-center justify-center gap-3 overflow-y-auto bg-canvas p-6 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand">
          <FileText size={22} />
        </div>
        <h3 className="font-semibold text-ink">Ask about your documents</h3>
        <p className="text-sm text-ink-muted">
          I&apos;ll search your uploaded files and answer with sources.
        </p>
      </div>

      {/* ---------- Input area (made functional in Step 5.3) ---------- */}
      <footer className="flex items-center gap-2 border-t border-surface-border p-3">
        <input
          type="text"
          placeholder="Ask a question..."
          disabled
          className="flex-1 rounded-lg border border-surface-border bg-canvas px-3 py-2 text-sm outline-none disabled:cursor-not-allowed"
        />
        <button
          type="button"
          disabled
          aria-label="Send"
          className="flex size-9 items-center justify-center rounded-lg bg-brand-gradient text-white disabled:opacity-50"
        >
          <Send size={16} />
        </button>
      </footer>
    </div>
  );
}
