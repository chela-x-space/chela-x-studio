"use client";

import { motion } from "framer-motion";
import { DigitalEmployee } from "@/components/digital-employee";
import type { DepartmentVariant, Desk, DigitalEmployeeState } from "@/types/studio";

function mapDeskState(status: Desk["status"]): DigitalEmployeeState {
  switch (status) {
    case "active":
      return "running";
    case "review":
      return "waiting";
    case "sync":
      return "idle";
    case "watch":
      return "warning";
  }

  return "idle";
}

function statusTone(state: DigitalEmployeeState) {
  switch (state) {
    case "running":
      return "bg-emerald-300 shadow-[0_0_12px_rgba(74,222,128,0.7)]";
    case "idle":
      return "bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.55)]";
    case "waiting":
      return "bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.55)]";
    case "warning":
      return "bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.55)]";
    case "error":
      return "bg-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.65)]";
    case "offline":
      return "bg-slate-500";
  }

  return "bg-slate-500";
}

export function AgentDesk({
  desk,
  variant,
  selected,
  onSelect,
}: {
  desk: Desk;
  variant: DepartmentVariant;
  selected: boolean;
  onSelect: (deskId: string) => void;
}) {
  const employeeState = mapDeskState(desk.status);

  return (
    <motion.button
      type="button"
      title={`${desk.name} — ${desk.title}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(desk.id);
      }}
      className={`group relative flex min-w-0 items-end gap-2 rounded-[1.15rem] border px-2.5 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${
        selected
          ? "border-cyan-300/60 bg-cyan-300/10 shadow-[0_0_0_1px_rgba(103,232,249,0.24),0_0_24px_rgba(34,211,238,0.18)]"
          : "border-white/10 bg-slate-950/82 hover:border-cyan-300/30 hover:bg-slate-900/88"
      }`}
    >
      <div className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-black/35 p-[2px]">
        <span className={`block h-full w-full rounded-full ${statusTone(employeeState)}`} />
      </div>

      <div className="relative flex h-14 w-12 shrink-0 items-end justify-center rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(20,35,54,0.95),rgba(8,15,27,0.95))]">
        <div className="absolute left-1.5 right-1.5 top-2 h-2 rounded-full bg-cyan-200/70" />
        <div className="absolute bottom-1 left-1/2 h-5 w-8 -translate-x-1/2 rounded-[0.7rem] border border-white/8 bg-slate-800/95" />
        <div className="absolute -left-2 bottom-3 h-4 w-4 rounded-full border border-white/8 bg-slate-900" />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <DigitalEmployee
            variant={variant}
            state={employeeState}
            selected={selected}
            className="h-9 w-9"
          />
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate font-display text-[0.78rem] text-white" title={desk.name}>
          {desk.name}
        </div>
        <div className="mt-1 truncate font-mono text-[0.62rem] uppercase tracking-[0.18em] text-studio-mist/75" title={desk.id}>
          {desk.id}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-2 bottom-[calc(100%+0.35rem)] rounded-xl border border-white/8 bg-[rgba(4,11,20,0.94)] px-2 py-1.5 text-[0.68rem] text-studio-mist opacity-0 shadow-lg transition duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
        <div className="truncate text-white">{desk.title}</div>
      </div>
    </motion.button>
  );
}
