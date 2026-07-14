import type { ActivityEvent } from "@/types/studio";
import { StatusBadge } from "@/components/ui/status-badge";

function severityTone(severity: ActivityEvent["severity"]) {
  switch (severity) {
    case "success":
      return "healthy";
    case "warning":
      return "warning";
    case "critical":
      return "critical";
    default:
      return "neutral";
  }
}

export function ActivityTimeline({
  items,
  emptyLabel = "No recent activity in the current mock snapshot.",
}: {
  items: ActivityEvent[];
  emptyLabel?: string;
}) {
  if (items.length === 0) {
    return <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm text-studio-mist">{emptyLabel}</div>;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <article key={item.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-white">{item.message}</div>
            <StatusBadge label={item.severity} tone={severityTone(item.severity)} />
          </div>
          <div className="mt-2 flex flex-wrap gap-3 text-xs uppercase tracking-[0.14em] text-studio-mist/70">
            <span>{item.category}</span>
            <span>{item.timestamp}</span>
            <span>{item.sourceEntityKind}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
