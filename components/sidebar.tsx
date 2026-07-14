import { StudioIcon } from "@/components/studio-icon";

const items = [
  { id: "top-view", label: "Top View", icon: "top-view" as const },
  { id: "dashboard", label: "Dashboard", icon: "dashboard" as const },
  { id: "agents", label: "Agents", icon: "agents" as const },
  { id: "workflows", label: "Workflows", icon: "workflows" as const },
  { id: "tasks", label: "Tasks", icon: "tasks" as const },
  { id: "decisions", label: "Decisions", icon: "decisions" as const },
  { id: "policies", label: "Policies", icon: "policies" as const },
  { id: "audit", label: "Audit", icon: "audit" as const },
  { id: "revenue", label: "Revenue", icon: "revenue" as const },
  { id: "reports", label: "Reports", icon: "reports" as const },
  { id: "settings", label: "Settings", icon: "settings" as const },
];

export function Sidebar() {
  return (
    <aside className="studio-sidebar hidden h-full min-h-0 min-w-0 flex-col rounded-[var(--panel-radius)] border border-white/8 px-4 py-4 shadow-panel xl:flex">
      <div className="mb-4 flex h-16 items-center justify-center rounded-2xl border border-cyan-300/16 bg-cyan-300/8">
        <div className="text-center">
          <div className="font-mono text-sm tracking-[0.3em] text-cyan-100">CX</div>
          <div className="text-[10px] uppercase tracking-[0.28em] text-studio-mist/60">Studio</div>
        </div>
      </div>

      <nav className="flex min-h-0 flex-1 flex-col gap-2">
        {items.map((item) => {
          const active = item.id === "top-view";

          return (
            <button
              key={item.id}
              type="button"
              title={item.label}
              className={`group grid min-w-0 grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-3 rounded-2xl px-3 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${
                active
                  ? "bg-cyan-300/12 text-white shadow-[inset_0_0_0_1px_rgba(103,232,249,0.25)]"
                  : "text-studio-mist hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <span
                className={`rounded-xl p-2 ${
                  active ? "bg-cyan-300/18 text-cyan-100" : "bg-white/[0.03] text-studio-mist"
                }`}
              >
                <StudioIcon name={item.icon} className="h-4 w-4" />
              </span>
              <span className="truncate whitespace-nowrap text-[0.88rem]">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-xs text-studio-mist">
        <div className="uppercase tracking-[0.3em] text-studio-mist/60">System</div>
        <div className="mt-2 font-display text-lg text-white">Stable</div>
        <div className="mt-1 leading-5">Top-view command center mode armed.</div>
      </div>
    </aside>
  );
}
