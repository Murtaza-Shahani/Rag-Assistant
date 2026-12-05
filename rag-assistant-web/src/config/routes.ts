// src/config/routes.ts
// SINGLE SOURCE OF TRUTH for the sidebar menu.
// To add a page: create src/app/<name>/page.tsx, then add one entry below.
import {
  LayoutDashboard,
  MessageSquare,
  FolderGit2,
  CloudUpload,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface RouteItem {
  readonly title: string;
  readonly path: string;
  readonly icon: LucideIcon; // the icon component itself, not <Icon />
  readonly badge?: string; // optional small label, e.g. "New"
}

export const NAVIGATION_ROUTES: readonly RouteItem[] = [
  { title: "Overview", path: "/", icon: LayoutDashboard },
  { title: "AI Chat", path: "/chat", icon: MessageSquare, badge: "New" },
  { title: "My Documents", path: "/documents", icon: FolderGit2 },
  { title: "Upload Documents", path: "/upload", icon: CloudUpload },
  { title: "Settings", path: "/settings", icon: Settings },
];

// Is this route the current page?
// "/" must match exactly, otherwise every page would count as "Overview".
// Other routes also match their sub-pages: /documents/123 keeps "My Documents" active.
export function isRouteActive(pathname: string, path: string) {
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}
