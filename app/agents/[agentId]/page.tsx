import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell/app-shell";
import { ActivityTimeline } from "@/components/ui/activity-timeline";
import { EntityLink } from "@/components/ui/entity-link";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { RelationshipList } from "@/components/ui/relationship-list";
import { StatusBadge } from "@/components/ui/status-badge";
import { getAgentDetail } from "@/lib/studio-queries";

export default function AgentDetailPage({ params }: { params: { agentId: string } }) {
  const detail = getAgentDetail(params.agentId);
  if (!detail) notFound();

  return (
    <AppShell
      title={detail.agent.displayName}
      breadcrumbs={[
        { label: "Studio", href: "/top-view" },
        { label: "Agents", href: "/agents" },
        { label: detail.agent.displayName },
      ]}
      inspector={
        <div className="space-y-4">
          <MetricCard label="Stable ID" value={detail.agent.id} />
          <MetricCard label="Department" value={detail.department?.name ?? "Unavailable"} />
          <MetricCard label="Top View" value={<Link href={`/top-view?entityKind=digital-employee&entityId=${detail.agent.id}`} className="text-cyan-100 underline decoration-cyan-300/40 underline-offset-4">Open employee in headquarters</Link>} />
        </div>
      }
    >
      <div className="space-y-5">
        <PageHeader
          eyebrow="Digital Employee"
          title={detail.agent.displayName}
          description={detail.agent.jobTitle}
          actions={<StatusBadge label={detail.agent.operationalState} tone={/warning|error|offline/.test(detail.agent.operationalState) ? "warning" : "healthy"} />}
        />

        <section className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          <MetricCard label="Lifecycle" value={detail.agent.lifecycleState} />
          <MetricCard label="Health" value={detail.agent.health} tone="text-emerald-300" />
          <MetricCard label="Success Rate" value={`${detail.agent.successRate}%`} tone="text-cyan-100" />
          <MetricCard label="Queue Depth" value={detail.agent.queueTaskIds.length} tone="text-violet-100" />
        </section>

        <section className="grid gap-4 2xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <RelationshipList
              title="Assignments"
              items={[
                <EntityLink key="current-task" href={detail.currentTask ? `/tasks/${detail.currentTask.id}` : "#"} label={detail.currentTask?.name ?? "Unavailable"} caption="Current task" />,
                <EntityLink key="room" href={`/top-view?entityKind=room&entityId=${detail.room?.id ?? ""}`} label={detail.room?.name ?? "Unavailable"} caption="Room in Top View" />,
                <EntityLink key="workstation" href={`/top-view?entityKind=workstation&entityId=${detail.workstation?.id ?? ""}`} label={detail.workstation?.name ?? "Unavailable"} caption="Assigned workstation" />,
              ]}
            />

            <RelationshipList
              title="Queued Tasks"
              items={detail.queuedTasks.map((task) => (
                <EntityLink key={task.id} href={`/tasks/${task.id}`} label={task.name} caption={`${task.state} · ${task.priority}`} />
              ))}
            />

            <RelationshipList
              title="Related Workflows"
              items={detail.relatedWorkflows.map((workflow) => (
                <EntityLink key={workflow.id} href={`/workflows/${workflow.id}`} label={workflow.name} caption={`${workflow.state} · ${workflow.priority}`} />
              ))}
            />
          </div>

          <div className="space-y-4">
            <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <h2 className="font-display text-xl text-white">Decision and Delegation</h2>
              <div className="mt-4 space-y-3 text-sm text-studio-mist">
                <div>Last decision: {detail.lastDecision?.name ?? "Unavailable"}</div>
                <div>Delegation target: {"displayName" in (detail.delegationTarget ?? {}) ? (detail.delegationTarget as { displayName: string }).displayName : "name" in (detail.delegationTarget ?? {}) ? (detail.delegationTarget as { name: string }).name : "Unavailable"}</div>
                <div>Model reference: {detail.agent.modelReference}</div>
                <div>Department: {detail.department?.name ?? "Unavailable"}</div>
              </div>
            </section>

            <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <h2 className="font-display text-xl text-white">Mock Activity Timeline</h2>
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
