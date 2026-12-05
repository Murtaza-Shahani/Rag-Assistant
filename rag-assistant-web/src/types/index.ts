// src/types/index.ts

/* ---------- Documents ---------- */

// Defined as a constant array so the same list can be reused at runtime
// (Zod schema, category dropdown) and as a TypeScript type.
export const DOCUMENT_CATEGORIES = [
  "Policy",
  "Architecture",
  "Invoice",
  "General",
] as const;
export type DocumentCategory = (typeof DOCUMENT_CATEGORIES)[number];
// → 'Policy' | 'Architecture' | 'Invoice' | 'General'

export type DocumentStatus = "processing" | "ready" | "failed";

// Named "DocumentItem", not "Document": the browser already has a global
// `Document` type (window.document), and reusing the name causes confusing errors.
export interface DocumentItem {
  id: string;
  title: string;
  fileName: string;
  category: DocumentCategory;
  status: DocumentStatus;
  sizeBytes: number;
  pageCount?: number;
  uploadedAt: string; // ISO date string from the API
}

/* ---------- Chat / RAG ---------- */

export type ChatRole = "user" | "assistant";

// A document passage the AI used to ground its answer
export interface ChatSource {
  documentId: string;
  title: string;
  page?: number;
  snippet: string;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string; // markdown for assistant replies
  createdAt: string;
  sources?: ChatSource[];
}

export type ChatScope = "all" | "selected";

export interface ChatRequest {
  prompt: string;
  scope: ChatScope;
  documentIds?: string[]; // only used when scope === 'selected'
}

export interface ChatResponse {
  answer: string;
  sources: ChatSource[];
}

/* ---------- Dashboard ---------- */

export interface StatMetric {
  id: "documents" | "queries" | "storage";
  label: string; // e.g. "Total Documents"
  value: string; // pre-formatted for display, e.g. "128"
  change: number; // percent change, e.g. 12.5 or -3
  trend: number[]; // data points for the sparkline
}

/* ---------- User ---------- */

export interface UserProfile {
  name: string;
  email: string;
  plan: string; // e.g. "Pro Plan"
  avatarUrl?: string;
}
