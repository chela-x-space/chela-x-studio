"use client";

import { useState } from "react";
import { AgentInspector } from "@/components/agent-inspector";
import { routeColor } from "@/components/studio-icon";
import type { ActivityItem, AlertItem, DecisionItem, Desk, Room, WorkflowLink } from "@/types/studio";

function panelTone(level: string) {
  if (level === "critical") return "text-rose-200";
  if (level === "warning" || level === "advisory") return "text-amber-200";
  return "text-cyan-100";
}

export function RightRail({
  room,
  desk,
  links,
  activity,
  alerts,
  decisions,
}: {
  room: Room;
  desk: Desk | null;
  links: WorkflowLink[];
  activity: ActivityItem[];
  alerts: AlertItem[];
  decisions: DecisionItem[];
}) {
  const [activeTab, setActiveTab] = useState<"flow" | "activity" | "alerts" | "decisions">("flow");
  const visibleLinks = links.slice(0, 3);
  const visibleActivity = activity.slice(0, 3);
  const visibleAlerts = alerts.slice(0, 3);
  const visibleDecisions = decisions.slice(0, 3);

  return (
    <aside className="flex h-full min-h-0 min-w-0 flex-col gap-3">
      <AgentInspector room={room} desk={desk} />

      <div className="studio-panel flex min-h-0 flex-1 flex-col rounded-[var(--panel-radius)] p-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "flow", label: "Workflow Flow" },
            { id: "activity", label: "Live Activity" },
            { id: "alerts", label: "Alerts" },
            { id: "decisions", label: "Decisions" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`rounded-full px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.18em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${
                activeTab === tab.id
                  ? "bg-cyan-300/14 text-white shadow-[inset_0_0_0_1px_rgba(103,232,249,0.25)]"
                  : "bg-white/[0.04] text-studio-mist hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4 min-h-0 overflow-y-auto pr-1">
          {activeTab === "flow" ? (
            <section className="space-y-2">
              {visibleLinks.map((link) => (
                <div
                  key={link.id}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: routeColor(link.category) }}
                      />
                      <span className="truncate text-sm text-white" title={link.label}>
                        {link.label}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs text-studio-mist">{link.throughput}</span>
                  </div>
                </div>
              ))}
            </section>
          ) : null}

          {activeTab === "activity" ? (
            <section className="space-y-2">
              {visibleActivity.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3"
                >
                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <span className="shrink-0 text-xs text-studio-mist">{item.time}</span>
                    <span className={`truncate text-xs ${panelTone(item.tone)}`}>{item.department}</span>
                  </div>
                  <div className="mt-2 text-sm text-white">{item.headline}</div>
                </div>
              ))}
            </section>
          ) : null}

          {activeTab === "alerts" ? (
            <section className="space-y-2">
              {visibleAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3"
                >
                  <div className={`text-sm ${panelTone(alert.level)}`}>{alert.title}</div>
                  <div className="mt-2 text-sm text-studio-mist">{alert.detail}</div>
                </div>
              ))}
            </section>
          ) : null}

          {activeTab === "decisions" ? (
            <section className="space-y-2">
              {visibleDecisions.map((decision) => (
                <div
                  key={decision.id}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-sm text-white" title={decision.title}>
                      {decision.title}
                    </span>
                    <span className="shrink-0 text-xs text-studio-mist">{decision.status}</span>
                  </div>
                  <div className="mt-2 text-xs text-studio-mist">
                    {decision.owner} · {decision.department}
                  </div>
                </div>
              ))}
            </section>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
