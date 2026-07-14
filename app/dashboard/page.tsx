import { AppShell } from "@/components/app-shell/app-shell";
import { ActivityTimeline } from "@/components/ui/activity-timeline";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { getDashboardSnapshot } from "@/lib/studio-queries";

export default function DashboardPage() {
  const snapshot = getDashboardSnapshot();

  return (
    <AppShell title="Dashboard" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Dashboard" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Enterprise Overview"
          title="Operational Dashboard"
          description="A clean command summary for enterprise health, attention areas, and current simulated throughput."
        />

        <section className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          <MetricCard label="Enterprise Health" value={snapshot.overview.enterpriseHealth} tone="text-emerald-300" />
          <MetricCard label="Active Digital Employees" value={snapshot.overview.activeEmployees} />
          <MetricCard label="Running Workflows" value={snapshot.overview.runningWorkflows} tone="text-violet-100" />
          <MetricCard label="Pending Decisions" value={snapshot.overview.decisionsPending} tone="text-amber-100" />
          <MetricCard label="Alerts" value={snapshot.alerts.length} tone="text-rose-100" />
          <MetricCard label="Task Throughput" value={snapshot.core.eventThroughput} tone="text-cyan-100" />
          <MetricCard label="Revenue Summary" value={snapshot.revenue.today} tone="text-emerald-300" detail={snapshot.revenue.periodSummary} />
          <MetricCard label="Core State" value={snapshot.core.lifecycle} tone="text-cyan-100" detail={`Queue depth ${snapshot.core.queueDepth} · ${snapshot.core.decisionTraffic}`} />
        </section>

        <section className="grid gap-4 2xl:grid-cols-[1.3fr_1fr]">
          <div className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl text-white">Department Health</h2>
              <StatusBadge label={snapshot.core.alertLevel} tone={snapshot.core.alertLevel === "critical" ? "critical" : snapshot.core.alertLevel === "warning" ? "warning" : "healthy"} />
            </div>
            <div className="mt-4 grid gap-3 lg:grid-cols-2">
              {snapshot.departments.map((department) => (
                <div key={department.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm text-white">{department.name}</div>
                      <div className="mt-1 text-xs text-studio-mist">{department.mission}</div>
                    </div>
                    <StatusBadge label={department.lifecycle} tone={department.lifecycle === "warning" || department.lifecycle === "degraded" ? "warning" : "healthy"} />
                  </div>
                  <div className="mt-3 text-sm text-studio-mist">
                    Employees {department.employeeIds.length} · Workflows {department.workflowIds.length} · Health {department.health}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <h2 className="font-display text-xl text-white">Attention Queue</h2>
              <div className="mt-4 space-y-3">
                {snapshot.alerts.slice(0, 4).map((alert) => (
                  <div key={alert.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-sm text-white">{alert.title}</div>
                      <StatusBadge label={alert.level} tone={alert.level === "critical" ? "critical" : "warning"} />
                    </div>
                    <div className="mt-2 text-sm text-studio-mist">{alert.detail}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <h2 className="font-display text-xl text-white">Recent Activity</h2>
              <div className="mt-4">
                <ActivityTimeline items={snapshot.activities.slice(0, 5)} />
              </div>
            </section>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
