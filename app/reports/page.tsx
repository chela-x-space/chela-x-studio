import { AppShell } from "@/components/app-shell/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { getReports } from "@/lib/studio-queries";

export default function ReportsPage() {
  const reports = getReports();

  return (
    <AppShell title="Reports" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Reports" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Reports Overview"
          title="Generated Mock Reports"
          description="Read-only report cards for enterprise scope, status, creation time, and reporting coverage."
        />
        <section className="grid gap-4 xl:grid-cols-3">
          {reports.map((report) => (
            <article key={report.id} className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg text-white">{report.name}</h2>
                <StatusBadge label={report.status} tone={report.status === "Ready" ? "healthy" : report.status === "Generating" ? "warning" : "decision"} />
              </div>
              <div className="mt-4 space-y-2 text-sm text-studio-mist">
                <div>ID: {report.id}</div>
                <div>Created: {report.createdAt}</div>
                <div>Scope: {report.scope}</div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
