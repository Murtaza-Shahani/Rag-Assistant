// src/components/dashboard/StatsOverview.tsx
import {
  FileText,
  MessagesSquare,
  Database,
  TrendingUp,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import type { StatMetric } from "@/types";
import { cn } from "@/lib/cn";
import { Sparkline } from "./Sparkline";

// UI decision: which icon belongs to which metric.
// Record<K, V> = an object whose keys are K and values are V.
// TypeScript errors if we forget an id, so the map can't go out of date.
const STAT_ICONS: Record<StatMetric["id"], LucideIcon> = {
  documents: FileText,
  queries: MessagesSquare,
  storage: Database,
};

interface StatsOverviewProps {
  stats: StatMetric[];
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </section>
  );
}

// A second component in the same file. It isn't exported, because only StatsOverview uses it.
function StatCard({ stat }: { stat: StatMetric }) {
  const Icon = STAT_ICONS[stat.id];
  const isUp = stat.change >= 0;
  const TrendIcon = isUp ? TrendingUp : TrendingDown;

  return (
    <div className="rounded-xl border border-surface-border bg-surface p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink-muted">{stat.label}</span>
        <div className="flex size-9 items-center justify-center rounded-lg bg-brand/10 text-brand">
          <Icon size={18} />
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between gap-4">
        <div>
          <p className="text-2xl font-bold text-ink">{stat.value}</p>
          <p
            className={cn(
              "mt-1 flex items-center gap-1 text-xs font-medium",
              isUp ? "text-emerald-600" : "text-red-600",
            )}
          >
            <TrendIcon size={14} />
            {isUp ? "+" : ""}
            {stat.change}%
            <span className="font-normal text-ink-muted">vs last week</span>
          </p>
        </div>

        <Sparkline
          data={stat.trend}
          className={cn(
            "h-10 w-24",
            isUp ? "text-emerald-500" : "text-red-500",
          )}
        />
      </div>
    </div>
  );
}
