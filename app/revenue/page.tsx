import { AppShell } from "@/components/app-shell/app-shell";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { TrendBars } from "@/components/ui/trend-bars";
import { getActivities, getRevenueSummary } from "@/lib/studio-queries";

export default function RevenuePage() {
  const revenue = getRevenueSummary();
  const relatedActivity = getActivities().slice(0, 4);

  return (
    <AppShell title="Revenue" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Revenue" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Business KPIs"
          title="Revenue Operations"
          description="Mock business performance view showing period momentum, department impact, workflow contribution, and related operational movement."
        />
        <section className="grid gap-4 lg:grid-cols-3">
          <MetricCard label="Today" value={revenue.today} tone="text-emerald-300" />
          <MetricCard label="Period Summary" value={revenue.periodSummary} />
          <MetricCard label="Trend" value={`${revenue.trend[revenue.trend.length - 1]} index`} tone="text-cyan-100" />
        </section>
        <section className="grid gap-4 xl:grid-cols-2">
          <div className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
            <h2 className="font-display text-xl text-white">Revenue by Department</h2>
            <div className="mt-4 space-y-3">
              {revenue.byDepartment.map((entry) => (
                <div key={entry.departmentId} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                  <span className="text-sm text-white">{entry.departmentName}</span>
                  <span className="text-sm text-emerald-300">{entry.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
            <h2 className="font-display text-xl text-white">Revenue by Workflow</h2>
            <div className="mt-4 space-y-3">
              {revenue.byWorkflow.map((entry) => (
                <div key={entry.workflowId} className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
                  <span className="text-sm text-white">{entry.workflowName}</span>
                  <span className="text-sm text-cyan-100">{entry.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
          <h2 className="font-display text-xl text-white">Mock Trend Chart</h2>
          <div className="mt-5">
            <TrendBars values={revenue.trend} />
          </div>
        </section>
        <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
          <h2 className="font-display text-xl text-white">Related Operational Activity</h2>
          <div className="mt-4 grid gap-3 xl:grid-cols-2">
            {relatedActivity.map((activity) => (
              <div key={activity.id} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <div className="text-sm text-white">{activity.message}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.14em] text-studio-mist/65">{activity.timestamp}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
