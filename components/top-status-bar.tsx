import { StudioIcon } from "@/components/studio-icon";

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
    <div className="rounded-[1.15rem] border border-white/8 bg-white/[0.04] px-3 py-2.5">
      <div className="text-[10px] uppercase tracking-[0.28em] text-studio-mist/60">{label}</div>
      <div className={`mt-1.5 font-display text-lg ${tone}`}>{value}</div>
    </div>
  );
}

export function TopStatusBar({ currentTime }: { currentTime: string }) {
  return (
    <header className="studio-panel flex h-full items-center justify-between rounded-[2rem] px-5 py-4">
      <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        <Kpi label="Enterprise Health" value="97%" tone="text-emerald-300" />
        <Kpi label="System Load" value="64%" tone="text-cyan-100" />
        <Kpi label="Active Agents" value="26" tone="text-white" />
        <Kpi label="Running Workflows" value="10" tone="text-white" />
        <Kpi label="Decisions Pending" value="3" tone="text-violet-200" />
        <Kpi label="Revenue Today" value="$182K" tone="text-emerald-300" />
      </div>

      <div className="ml-4 hidden items-center gap-3 xl:flex">
        <div className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-2.5">
          <div className="flex items-center gap-2 text-studio-mist">
            <StudioIcon name="clock" className="h-4 w-4" />
            <span className="text-xs uppercase tracking-[0.24em]">Current Time</span>
          </div>
          <div className="mt-1.5 font-display text-lg text-white">{currentTime}</div>
        </div>

        <button type="button" className="studio-control">
          <StudioIcon name="bell" className="h-5 w-5" />
        </button>
        <button type="button" className="studio-control">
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
            <span className="block text-xs uppercase tracking-[0.24em] text-studio-mist/60">Commander</span>
            <span className="block text-sm text-white">CHELA-X</span>
          </span>
        </button>
      </div>
    </header>
  );
}
