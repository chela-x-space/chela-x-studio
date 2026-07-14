import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell/app-shell";
import { ActivityTimeline } from "@/components/ui/activity-timeline";
import { EntityLink } from "@/components/ui/entity-link";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { getTaskDetail } from "@/lib/studio-queries";

export default function TaskDetailPage({ params }: { params: { taskId: string } }) {
  const detail = getTaskDetail(params.taskId);
  if (!detail) notFound();

  return (
    <AppShell
      title={detail.task.name}
      breadcrumbs={[
        { label: "Studio", href: "/top-view" },
        { label: "Tasks", href: "/tasks" },
        { label: detail.task.name },
      ]}
      inspector={
        <div className="space-y-4">
          <MetricCard label="Stable ID" value={detail.task.id} />
          <MetricCard label="State" value={detail.task.state} />
          <MetricCard label="Priority" value={detail.task.priority} />
        </div>
      }
    >
      <div className="space-y-5">
        <PageHeader eyebrow="Task Entity" title={detail.task.name} description={detail.task.summary} />
        <section className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          <MetricCard label="State" value={detail.task.state} />
          <MetricCard label="Priority" value={detail.task.priority} />
          <MetricCard label="Assigned Employee" value={detail.assignedEmployee?.displayName ?? "Unavailable"} />
          <MetricCard label="Workflow" value={detail.workflow?.name ?? "Unavailable"} />
        </section>
        <section className="grid gap-4 xl:grid-cols-2">
          <div className="space-y-4">
            <EntityLink href={detail.assignedEmployee ? `/agents/${detail.assignedEmployee.id}` : "#"} label={detail.assignedEmployee?.displayName ?? "Unavailable"} caption="Assigned employee" />
            <EntityLink href={detail.workflow ? `/workflows/${detail.workflow.id}` : "#"} label={detail.workflow?.name ?? "Unavailable"} caption="Workflow" />
            <EntityLink href={detail.relatedDecision ? `/decisions/${detail.relatedDecision.id}` : "#"} label={detail.relatedDecision?.name ?? "Unavailable"} caption="Related decision" />
          </div>
          <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
            <h2 className="font-display text-xl text-white">Activity History</h2>
            <div className="mt-4">
              <ActivityTimeline items={detail.activities} />
            </div>
          </section>
        </section>
      </div>
    </AppShell>
  );
}
