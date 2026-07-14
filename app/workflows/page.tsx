import { AppShell } from "@/components/app-shell/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { WorkflowsDirectory } from "@/components/workflows/workflows-directory";
import { getAgents, getDepartments, getWorkflows } from "@/lib/studio-queries";

export default function WorkflowsPage() {
  return (
    <AppShell title="Workflows" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Workflows" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Workflow Network"
          title="Operational Workflows"
          description="Review cross-department workflow entities, ownership, priority, health, and task volume without executing commands."
        />
        <WorkflowsDirectory workflows={getWorkflows()} departments={getDepartments()} employees={getAgents()} />
      </div>
    </AppShell>
  );
}
