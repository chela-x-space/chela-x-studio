import { AppShell } from "@/components/app-shell/app-shell";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { SettingsPanel } from "@/components/settings/settings-panel";

export default function SettingsPage() {
  return (
    <AppShell title="Settings" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Settings" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Studio Preferences"
          title="Settings and Mock Mode"
          description="Studio metadata, version state, mock disclosure, and visual preferences only. Kernel commands and operational mutations remain out of scope."
        />
        <section className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-4">
          <MetricCard label="Version" value="0.1.0" />
          <MetricCard label="Data Mode" value="MockStudioDataSource" />
          <MetricCard label="Kernel Connection" value="Disconnected" tone="text-amber-100" />
          <MetricCard label="Simulation Controls" value="Visual-only placeholders" />
        </section>
        <SettingsPanel />
      </div>
    </AppShell>
  );
}
