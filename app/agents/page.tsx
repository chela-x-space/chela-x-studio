import { AgentsDirectory } from "@/components/agents/agents-directory";
import { AppShell } from "@/components/app-shell/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { getAgents, getDepartments, getTasks } from "@/lib/studio-queries";

export default function AgentsPage() {
  return (
    <AppShell title="Agents" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Agents" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Digital Employee Directory"
          title="CHELA-X Digital Employees"
          description="Search and review stable employee entities by department, operational state, health, queue depth, and active assignment."
        />
        <AgentsDirectory agents={getAgents()} departments={getDepartments()} tasks={getTasks()} />
      </div>
    </AppShell>
  );
}
