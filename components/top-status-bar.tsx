import { EnterpriseTimeControl } from "@/components/enterprise-time-control";
import {
  KernelOperationalStatus,
} from "@/components/kernel-operational-status";
import { StudioIcon } from "@/components/studio-icon";
import type { EnterpriseClockController } from "@/lib/enterprise-clock";
import type { KernelSnapshotRefreshState } from "@/lib/kernel-snapshot-refresh";
import type { EnterpriseCore, EnterpriseOverview } from "@/types/studio";

function Kpi({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="min-w-0 rounded-[1.1rem] border border-white/8 bg-white/[0.04] px-3 py-2.5">
      <div className="truncate text-[clamp(0.6rem,0.55vw,0.75rem)] uppercase tracking-[0.24em] text-studio-mist/60" title={label}>
        {label}
      </div>
      <div className={`mt-1 truncate font-display text-[clamp(0.9rem,0.9vw,1.2rem)] ${tone}`}>
        {value}
      </div>
    </div>
  );
}

export function TopStatusBar({
  enterpriseClock,
  overview,
  core,
  kernelState,
  showKernelStatus = true,
}: {
  enterpriseClock: EnterpriseClockController;
  overview: EnterpriseOverview;
  core: EnterpriseCore;
  kernelState: KernelSnapshotRefreshState;
  showKernelStatus?: boolean;
}) {
  return (
    <header className="studio-panel flex h-full min-w-0 flex-wrap items-center gap-3 rounded-[var(--panel-radius)] px-4 py-3 2xl:flex-nowrap 2xl:gap-4 2xl:px-5">
      <div className="grid min-w-0 basis-full grid-cols-3 gap-2 lg:grid-cols-6 2xl:flex-1 2xl:basis-auto">
        <Kpi label="Enterprise Health" value={overview.enterpriseHealth} tone="text-emerald-300" />
        <Kpi label="System Load" value={overview.systemLoad} tone="text-cyan-100" />
        <Kpi label="Active Employees" value={String(overview.activeEmployees)} tone="text-white" />
        <Kpi label="Running Workflows" value={String(overview.runningWorkflows)} tone="text-white" />
        <Kpi label="Decisions Pending" value={String(overview.decisionsPending)} tone="text-violet-200" />
        <Kpi label="Revenue Today" value={overview.revenueToday} tone="text-emerald-300" />
      </div>

      <div className="shrink-0 rounded-full border border-amber-300/12 bg-amber-300/[0.06] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-amber-100/78">
        {overview.disclosureLabel}
      </div>

      {showKernelStatus ? <KernelOperationalStatus state={kernelState} /> : null}

      <div className="min-w-0 shrink-0">
        <EnterpriseTimeControl clock={enterpriseClock} />
      </div>

      <div className="hidden shrink-0 items-center gap-3 2xl:flex">
        <button type="button" className="studio-control" aria-label="View notifications">
          <StudioIcon name="bell" className="h-5 w-5" />
        </button>
        <button type="button" className="studio-control" aria-label="Open Studio controls">
          <StudioIcon name="sliders" className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="flex h-12 items-center gap-3 rounded-2xl border border-cyan-300/16 bg-cyan-300/10 px-3"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-300/20 text-sm font-semibold text-cyan-100">
            CX
          </span>
          <span className="text-left">
            <span className="block text-xs uppercase tracking-[0.24em] text-studio-mist/60">Core</span>
            <span className="block text-sm text-white">{core.lifecycle}</span>
          </span>
        </button>
      </div>
    </header>
  );
}
