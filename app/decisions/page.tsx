import { AppShell } from "@/components/app-shell/app-shell";
import { DecisionsOverview } from "@/components/decisions/decisions-overview";
import { PageHeader } from "@/components/ui/page-header";
import { getAgents, getDecisions, getWorkflows } from "@/lib/studio-queries";

export default function DecisionsPage() {
  return (
    <AppShell title="Decisions" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Decisions" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Decision History"
          title="Decision Queue and Outcomes"
          description="Review pending, approved, and escalated decisions, their owners, and workflow context in a stable read-only view."
        />
        <DecisionsOverview decisions={getDecisions()} employees={getAgents()} workflows={getWorkflows()} />
      </div>
    </AppShell>
  );
}
