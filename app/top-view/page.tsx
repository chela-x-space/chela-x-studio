import { AppShell } from "@/components/app-shell/app-shell";
import { LiveMissionControl } from "@/components/live-mission-control";
import { StudioShell } from "@/components/studio-shell";
import type { OperationalEntityKind, OperationalSelection } from "@/lib/kernel-operational-view-model";

const liveKinds: OperationalEntityKind[] = ["runtime", "workflow", "task", "agent"];

function parseLiveSelection(searchParams?: Record<string, string | string[] | undefined>): OperationalSelection | null {
  const kind = typeof searchParams?.liveKind === "string" ? searchParams.liveKind : null;
  const id = typeof searchParams?.liveId === "string" ? searchParams.liveId : null;
  return kind && id && liveKinds.includes(kind as OperationalEntityKind)
    ? { kind: kind as OperationalEntityKind, id }
    : null;
}

export default function TopViewPage({ searchParams }: { searchParams?: Record<string, string | string[] | undefined> }) {
  return (
    <AppShell title="Mission Control / Top View" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Mission Control" }]}>
      <div className="space-y-6">
        <LiveMissionControl initialSelection={parseLiveSelection(searchParams)} />
        <section aria-labelledby="demo-title" className="rounded-[var(--panel-radius)] border border-amber-300/15 bg-amber-300/[0.035] p-4">
          <header className="mb-4">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-amber-100">Presentation Demo · Non-authoritative</p>
            <h2 id="demo-title" className="mt-2 font-display text-xl text-white">Enterprise Headquarters Visualization</h2>
            <p className="mt-2 max-w-4xl text-sm leading-6 text-studio-mist">Rooms, workstations, employee names, visual identities, S3 geometry, Enterprise Time, and presentation workflows are demo data. They are not mapped to Kernel entities.</p>
          </header>
          <div className="min-w-0 overflow-auto rounded-[var(--panel-radius)] border border-white/8 bg-[#040913] p-[var(--shell-gap)]">
            <StudioShell embedded presentationOnly />
          </div>
        </section>
      </div>
    </AppShell>
  );
}
