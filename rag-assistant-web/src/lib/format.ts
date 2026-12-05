// src/lib/format.ts
// Small display helpers shared across the app.

// 2048 → "2.0 KB", 5_242_880 → "5.0 MB"
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// "HR_Policy-2025.pdf" → "HR Policy 2025"
export function titleFromFileName(fileName: string): string {
  return fileName
    .replace(/\.[^.]+$/, "") // remove the extension
    .replace(/[_-]+/g, " ") // underscores/dashes → spaces
    .trim();
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function getFileType(fileName: string): string {
  const extension = fileName.split(".").pop();
  return extension ? extension.toUpperCase() : "FILE";
}
