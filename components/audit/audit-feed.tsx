"use client";

import { useMemo, useState } from "react";
import { ActivityTimeline } from "@/components/ui/activity-timeline";
import { StatusBadge } from "@/components/ui/status-badge";
import type { ActivityEvent, Alert } from "@/types/studio";

export function AuditFeed({
  alerts,
  activities,
}: {
  alerts: readonly Alert[];
  activities: readonly ActivityEvent[];
}) {
  const [severity, setSeverity] = useState("all");

  const filteredAlerts = useMemo(
    () => alerts.filter((alert) => severity === "all" || alert.level === severity),
    [alerts, severity],
  );

  const filteredActivities = useMemo(
    () =>
      activities.filter((activity) => {
        if (severity === "all") return true;
        if (severity === "warning") return activity.severity === "warning";
        if (severity === "critical") return activity.severity === "critical";
        return activity.severity === "info" || activity.severity === "success";
      }),
    [activities, severity],
  );

  return (
    <div className="space-y-5">
      <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
        <label className="flex max-w-xs items-center gap-3 text-sm text-studio-mist">
          Severity filter
          <select
            value={severity}
            onChange={(event) => setSeverity(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
          >
            <option value="all">All</option>
            <option value="warning">Warning</option>
            <option value="critical">Critical</option>
            <option value="info">Info and success</option>
          </select>
        </label>
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
          <h2 className="font-display text-xl text-white">Alert Feed</h2>
          <div className="mt-4 space-y-3">
            {filteredAlerts.map((alert) => (
              <article key={alert.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm text-white">{alert.title}</div>
                  <StatusBadge label={alert.level} tone={alert.level === "critical" ? "critical" : "warning"} />
                </div>
                <div className="mt-2 text-sm text-studio-mist">{alert.detail}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.14em] text-studio-mist/65">
                  Evidence ref: EVD-{alert.id.toUpperCase()}
                </div>
              </article>
            ))}
          </div>
        </div>
        <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
          <h2 className="font-display text-xl text-white">Enterprise Event Feed</h2>
          <div className="mt-4">
            <ActivityTimeline items={filteredActivities.slice(0, 8)} />
          </div>
        </section>
      </section>
    </div>
  );
}
