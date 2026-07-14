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
  return (
    <aside className="flex h-full min-h-0 flex-col gap-4">
      <div className="studio-panel flex min-h-0 flex-1 flex-col rounded-[2rem] p-4">
        <div className="grid gap-4 overflow-y-auto pr-1">
          <section>
            <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
              Workflow Flow
            </div>
            <div className="mt-3 space-y-2">
              {links.map((link) => (
                <div
                  key={link.id}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: routeColor(link.category) }}
                      />
                      <span className="text-sm text-white">{link.label}</span>
                    </div>
                    <span className="text-xs text-studio-mist">{link.throughput}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
              Live Activity
            </div>
            <div className="mt-3 space-y-2">
              {activity.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-studio-mist">{item.time}</span>
                    <span className={`text-xs ${panelTone(item.tone)}`}>{item.department}</span>
                  </div>
                  <div className="mt-2 text-sm text-white">{item.headline}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
              Alerts & Notifications
            </div>
            <div className="mt-3 space-y-2">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3"
                >
                  <div className={`text-sm ${panelTone(alert.level)}`}>{alert.title}</div>
                  <div className="mt-2 text-sm text-studio-mist">{alert.detail}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
              Recent Decisions
            </div>
            <div className="mt-3 space-y-2">
              {decisions.map((decision) => (
                <div
                  key={decision.id}
                  className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-white">{decision.title}</span>
                    <span className="text-xs text-studio-mist">{decision.status}</span>
                  </div>
                  <div className="mt-2 text-xs text-studio-mist">
                    {decision.owner} · {decision.department}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <AgentInspector room={room} desk={desk} />
    </aside>
  );
}
