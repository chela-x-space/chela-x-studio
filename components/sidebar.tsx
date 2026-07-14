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
    <aside className="studio-sidebar hidden h-full flex-col rounded-[2rem] border border-white/8 bg-[#07101b]/95 px-3 py-4 shadow-panel xl:flex">
      <div className="mb-5 flex h-14 items-center justify-center rounded-2xl border border-cyan-300/16 bg-cyan-300/8">
        <div className="text-center">
          <div className="font-mono text-sm tracking-[0.3em] text-cyan-100">CX</div>
          <div className="text-[10px] uppercase tracking-[0.28em] text-studio-mist/60">Studio</div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {items.map((item) => {
          const active = item.id === "top-view";

          return (
            <button
              key={item.id}
              type="button"
              className={`group flex items-center gap-3 rounded-2xl px-3 py-3 text-left transition ${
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
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-xs text-studio-mist">
        <div className="uppercase tracking-[0.3em] text-studio-mist/60">System</div>
        <div className="mt-2 font-display text-lg text-white">Stable</div>
        <div className="mt-1 leading-5">Top-view command center mode armed.</div>
      </div>
    </aside>
  );
}
