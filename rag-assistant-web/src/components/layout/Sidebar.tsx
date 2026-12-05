// src/components/layout/Sidebar.tsx
"use client"; // needed because we use useState (state) and usePathname (browser URL)

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, Sparkles } from "lucide-react";
import { NAVIGATION_ROUTES, isRouteActive } from "@/config/routes";
import { cn } from "@/lib/cn";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex h-screen shrink-0 flex-col bg-sidebar py-6 text-white",
        "transition-[width] duration-300",
        collapsed ? "w-20 px-3" : "w-64 px-4",
      )}
    >
      {/* ---------- Brand: logo + text ---------- */}
      <div
        className={cn(
          "mb-8 flex items-center gap-3",
          collapsed ? "justify-center" : "px-2",
        )}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
          <Sparkles size={20} />
        </div>
        {!collapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <h1 className="text-lg font-bold leading-tight">
              Personal Assistant
            </h1>
            <p className="text-xs text-sidebar-muted">
              KnowledgeBase Assistant
            </p>
          </div>
        )}
      </div>

      {/* ---------- Menu: generated from routes.ts ---------- */}
      <nav className="flex-1 space-y-1">
        {NAVIGATION_ROUTES.map((route) => {
          const Icon = route.icon; // must be Capitalized so React treats it as a component
          const active = isRouteActive(pathname, route.path);

          return (
            <Link
              key={route.path}
              href={route.path}
              title={collapsed ? route.title : undefined} // tooltip only when collapsed
              className={cn(
                "flex items-center gap-3 rounded-lg py-2.5 text-sm font-medium transition-colors",
                collapsed ? "justify-center px-0" : "px-3",
                active
                  ? "bg-brand-gradient text-white shadow-lg shadow-brand/30"
                  : "text-sidebar-muted hover:bg-sidebar-hover hover:text-white",
              )}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && (
                <span className="flex-1 truncate">{route.title}</span>
              )}
              {!collapsed && route.badge && (
                <span className="rounded-full bg-brand/20 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                  {route.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* ---------- Collapse / expand toggle ---------- */}
      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={cn(
          "flex items-center gap-3 rounded-lg py-2.5 text-sm text-sidebar-muted",
          "transition-colors hover:bg-sidebar-hover hover:text-white",
          collapsed ? "justify-center" : "px-3",
        )}
      >
        {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  );
}
