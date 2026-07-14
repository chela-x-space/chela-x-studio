import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell/app-shell";
import { ActivityTimeline } from "@/components/ui/activity-timeline";
import { EntityLink } from "@/components/ui/entity-link";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { getDecisionDetail } from "@/lib/studio-queries";

export default function DecisionDetailPage({ params }: { params: { decisionId: string } }) {
  const detail = getDecisionDetail(params.decisionId);
  if (!detail) notFound();

  return (
    <AppShell
      title={detail.decision.name}
      breadcrumbs={[
        { label: "Studio", href: "/top-view" },
        { label: "Decisions", href: "/decisions" },
        { label: detail.decision.name },
      ]}
      inspector={
        <div className="space-y-4">
          <MetricCard label="Stable ID" value={detail.decision.id} />
          <MetricCard label="Status" value={detail.decision.status} />
          <MetricCard label="Authority" value="Enterprise governance authority" />
        </div>
      }
    >
      <div className="space-y-5">
        <PageHeader eyebrow="Decision Entity" title={detail.decision.name} description="Mock approval chain and evidence trail." />
        <section className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          <MetricCard label="Owner" value={detail.owner?.displayName ?? "Unavailable"} />
          <MetricCard label="Subject" value={detail.decision.subjectKind} />
          <MetricCard label="Outcome" value={detail.decision.status === "Approved" ? "Approved for execution" : detail.decision.status === "Escalated" ? "Escalated for further review" : "Pending review"} />
          <MetricCard label="Evidence Ref" value={`EVD-${detail.decision.id.toUpperCase()}`} />
        </section>
        <section className="grid gap-4 xl:grid-cols-2">
          <div className="space-y-4">
            <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <h2 className="font-display text-xl text-white">Rationale and Authority</h2>
              <div className="mt-4 space-y-3 text-sm leading-6 text-studio-mist">
                <div>Rationale: Mock governance review indicates this decision affects cross-department execution and must remain visible for audit traceability.</div>
                <div>Authority reference: Enterprise governance authority.</div>
                <div>Evidence reference: EVD-{detail.decision.id.toUpperCase()}.</div>
              </div>
            </section>
            <EntityLink href={detail.owner ? `/agents/${detail.owner.id}` : "#"} label={detail.owner?.displayName ?? "Unavailable"} caption="Decision owner" />
            <EntityLink href={detail.relatedWorkflow ? `/workflows/${detail.relatedWorkflow.id}` : "#"} label={detail.relatedWorkflow?.name ?? "Unavailable"} caption="Related workflow" />
            <EntityLink href={detail.relatedTask ? `/tasks/${detail.relatedTask.id}` : "#"} label={detail.relatedTask?.name ?? "Unavailable"} caption="Related task" />
          </div>
          <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
            <h2 className="font-display text-xl text-white">Activity Timeline</h2>
            <div className="mt-4">
              <ActivityTimeline items={detail.activities.slice(0, 6)} />
            </div>
          </section>
        </section>
      </div>
    </AppShell>
  );
}
