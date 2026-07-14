import { AppShell } from "@/components/app-shell/app-shell";
import { AuditFeed } from "@/components/audit/audit-feed";
import { PageHeader } from "@/components/ui/page-header";
import { getActivities, getAlerts } from "@/lib/studio-queries";

export default function AuditPage() {
  const alerts = getAlerts();
  const activities = getActivities();

  return (
    <AppShell title="Audit" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Audit" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Audit and Evidence"
          title="Audit Events and Alerts"
          description="Review simulated lifecycle events, severity, evidence references, and alert posture across the enterprise."
        />
        <AuditFeed alerts={alerts} activities={activities} />
      </div>
    </AppShell>
  );
}
