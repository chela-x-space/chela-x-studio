import { AppShell } from "@/components/app-shell/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { TasksOverview } from "@/components/tasks/tasks-overview";
import { getAgents, getDepartments, getTasks, getWorkflows } from "@/lib/studio-queries";

export default function TasksPage() {
  return (
    <AppShell title="Tasks" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Tasks" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Task Queue"
          title="Task Operations"
          description="Monitor assigned work, queue pressure, workflow relationships, and current mock timing without mutating runtime state."
        />
        <TasksOverview
          tasks={getTasks()}
          employees={getAgents()}
          workflows={getWorkflows()}
          departments={getDepartments()}
        />
      </div>
    </AppShell>
  );
}
