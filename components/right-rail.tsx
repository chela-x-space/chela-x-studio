"use client";

import { MissionInspector } from "@/components/mission-inspector";
import { routeColor } from "@/components/studio-icon";
import type { EnterpriseClockController } from "@/lib/enterprise-clock";
import { createStudioRegistry } from "@/lib/studio-selectors";
import type { ActiveRightRailTab, EntityReference, StudioSnapshot } from "@/types/studio";

function panelTone(level: string) {
  if (level === "critical") return "text-rose-200";
  if (level === "warning" || level === "advisory") return "text-amber-200";
  return "text-cyan-100";
}

export function RightRail({
  snapshot,
  registry,
  selectedEntity,
  clock,
  activeTab,
  activeWorkflowIds,
  onChangeTab,
  onSelectEntity,
}: {
  snapshot: StudioSnapshot;
  registry: ReturnType<typeof createStudioRegistry>;
  selectedEntity: EntityReference | null;
  clock: EnterpriseClockController;
  activeTab: ActiveRightRailTab;
  activeWorkflowIds: string[];
  onChangeTab: (tab: ActiveRightRailTab) => void;
  onSelectEntity: (reference: EntityReference) => void;
}) {
  const visibleWorkflows =
    activeWorkflowIds.length > 0
      ? snapshot.workflows.filter((workflow) => activeWorkflowIds.includes(workflow.id)).slice(0, 4)
      : snapshot.workflows.slice(0, 4);
  const visibleActivity =
    selectedEntity !== null
      ? registry.getActivitiesForEntity(selectedEntity.id).slice(0, 4)
      : snapshot.activities.slice(0, 4);
  const visibleAlerts = snapshot.alerts.slice(0, 4);
  const visibleDecisions = snapshot.decisions.slice(0, 4);

  return (
    <aside className="flex h-full min-h-0 min-w-0 flex-col gap-3">
      <MissionInspector
        selectedEntity={selectedEntity}
        snapshot={snapshot}
        registry={registry}
        clock={clock}
        onSelectEntity={onSelectEntity}
      />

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
              onClick={() => onChangeTab(tab.id as ActiveRightRailTab)}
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
              {visibleWorkflows.map((workflow) => (
                <button
                  key={workflow.id}
                  type="button"
                  onClick={() => onSelectEntity({ kind: "workflow", id: workflow.id })}
                  className="w-full rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3 text-left transition hover:border-cyan-300/28 hover:bg-cyan-300/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: routeColor(workflow.category) }}
                      />
                      <span className="truncate text-sm text-white" title={workflow.name}>
                        {workflow.name}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs text-studio-mist">{workflow.throughput}</span>
                  </div>
                </button>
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
                    <span className="shrink-0 text-xs text-studio-mist">{item.timestamp}</span>
                    <span className={`truncate text-xs ${panelTone(item.severity)}`}>{item.category}</span>
                  </div>
                  <div className="mt-2 text-sm text-white">{item.message}</div>
                </div>
              ))}
            </section>
          ) : null}

          {activeTab === "alerts" ? (
            <section className="space-y-2">
              {visibleAlerts.map((alert) => (
                <button
                  key={alert.id}
                  type="button"
                  onClick={() => onSelectEntity({ kind: "alert", id: alert.id })}
                  className="w-full rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3 text-left transition hover:border-cyan-300/28 hover:bg-cyan-300/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
                >
                  <div className={`text-sm ${panelTone(alert.level)}`}>{alert.title}</div>
                  <div className="mt-2 text-sm text-studio-mist">{alert.detail}</div>
                </button>
              ))}
            </section>
          ) : null}

          {activeTab === "decisions" ? (
            <section className="space-y-2">
              {visibleDecisions.map((decision) => {
                const owner = registry.getEmployeeById(decision.ownerId);
                return (
                  <button
                    key={decision.id}
                    type="button"
                    onClick={() => onSelectEntity({ kind: "decision", id: decision.id })}
                    className="w-full rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3 text-left transition hover:border-cyan-300/28 hover:bg-cyan-300/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate text-sm text-white" title={decision.name}>
                        {decision.name}
                      </span>
                      <span className="shrink-0 text-xs text-studio-mist">{decision.status}</span>
                    </div>
                    <div className="mt-2 text-xs text-studio-mist">
                      {owner?.displayName ?? "Unavailable"} · {decision.departmentId}
                    </div>
                  </button>
                );
              })}
            </section>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
