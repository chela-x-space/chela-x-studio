import { notFound } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { ActivityTimeline } from "@/components/ui/activity-timeline";
import { EntityLink } from "@/components/ui/entity-link";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { RelationshipList } from "@/components/ui/relationship-list";
import { StatusBadge } from "@/components/ui/status-badge";
import { getWorkflowDetail } from "@/lib/studio-queries";

export default function WorkflowDetailPage({ params }: { params: { workflowId: string } }) {
  const detail = getWorkflowDetail(params.workflowId);
  if (!detail) notFound();

  return (
    <AppShell
      title={detail.workflow.name}
      breadcrumbs={[
        { label: "Studio", href: "/top-view" },
        { label: "Workflows", href: "/workflows" },
        { label: detail.workflow.name },
      ]}
      inspector={
        <div className="space-y-4">
          <MetricCard label="Stable ID" value={detail.workflow.id} />
          <MetricCard label="Highlight in Top View" value={<Link href={`/top-view?entityKind=workflow&entityId=${detail.workflow.id}`} className="text-cyan-100 underline decoration-cyan-300/40 underline-offset-4">Open corridor route</Link>} />
        </div>
      }
    >
      <div className="space-y-5">
        <PageHeader
          eyebrow="Workflow Entity"
          title={detail.workflow.name}
          description={`${detail.sourceDepartment?.name ?? "Unavailable"} → CHELA-X Core → ${detail.destinationDepartment?.name ?? "Unavailable"}`}
          actions={<StatusBadge label={detail.workflow.state} tone={detail.workflow.state === "critical" ? "critical" : detail.workflow.state === "elevated" ? "warning" : "decision"} />}
        />

        <section className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          <MetricCard label="Priority" value={detail.workflow.priority} />
          <MetricCard label="Health" value={detail.workflow.health} />
          <MetricCard label="Throughput" value={detail.workflow.throughput} tone="text-cyan-100" />
          <MetricCard label="Active Tasks" value={detail.activeTasks.length} tone="text-violet-100" />
        </section>

        <section className="grid gap-4 2xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4">
            <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <h2 className="font-display text-xl text-white">Route Visualization</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center">
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 text-center">
                  <div className="text-xs uppercase tracking-[0.18em] text-studio-mist/70">Source</div>
                  <div className="mt-2 text-sm text-white">{detail.sourceDepartment?.name ?? "Unavailable"}</div>
                </div>
                <div className="hidden text-cyan-200 md:block">→</div>
                <div className="rounded-2xl border border-cyan-300/18 bg-cyan-300/[0.06] px-4 py-4 text-center">
                  <div className="text-xs uppercase tracking-[0.18em] text-studio-mist/70">Transit</div>
                  <div className="mt-2 text-sm text-white">CHELA-X Core</div>
                </div>
                <div className="hidden text-cyan-200 md:block">→</div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 text-center">
                  <div className="text-xs uppercase tracking-[0.18em] text-studio-mist/70">Destination</div>
                  <div className="mt-2 text-sm text-white">{detail.destinationDepartment?.name ?? "Unavailable"}</div>
                </div>
              </div>
            </section>

            <RelationshipList
              title="Route"
              items={[
                <EntityLink key="source" href={`/top-view?entityKind=department&entityId=${detail.sourceDepartment?.id ?? ""}`} label={detail.sourceDepartment?.name ?? "Unavailable"} caption="Source department" />,
                <EntityLink key="core" href="/top-view?entityKind=enterprise-core&entityId=core-001" label="CHELA-X Core" caption="Transit hub" />,
                <EntityLink key="destination" href={`/top-view?entityKind=department&entityId=${detail.destinationDepartment?.id ?? ""}`} label={detail.destinationDepartment?.name ?? "Unavailable"} caption="Destination department" />,
              ]}
            />

            <RelationshipList
              title="Active Tasks"
              items={detail.activeTasks.map((task) => (
                <EntityLink key={task.id} href={`/tasks/${task.id}`} label={task.name} caption={`${task.state} · ${task.priority}`} />
              ))}
            />

            <RelationshipList
              title="Related Decisions"
              items={detail.relatedDecisions.map((decision) => (
                <EntityLink key={decision.id} href={`/decisions/${decision.id}`} label={decision.name} caption={decision.status} />
              ))}
            />
          </div>

          <div className="space-y-4">
            <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <h2 className="font-display text-xl text-white">Related Agents</h2>
              <div className="mt-4 space-y-3">
                {detail.relatedEmployees.map((employee) => (
                  <EntityLink key={employee.id} href={`/agents/${employee.id}`} label={employee.displayName} caption={employee.jobTitle} />
                ))}
              </div>
            </section>

            <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <h2 className="font-display text-xl text-white">Activity Timeline</h2>
              <div className="mt-4">
                <ActivityTimeline items={detail.activities.slice(0, 6)} />
              </div>
            </section>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
