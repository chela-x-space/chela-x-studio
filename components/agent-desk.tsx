"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { DigitalEmployee } from "@/components/digital-employee";
import type { DepartmentVariant, DigitalEmployee as EmployeeEntity, Workstation } from "@/types/studio";

function statusTone(state: EmployeeEntity["operationalState"] | Workstation["statusLight"]) {
  switch (state) {
    case "running":
      return "bg-emerald-300 shadow-[0_0_12px_rgba(74,222,128,0.7)]";
    case "idle":
      return "bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.55)]";
    case "thinking":
      return "bg-violet-300 shadow-[0_0_12px_rgba(196,181,253,0.62)]";
    case "warning":
      return "bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.55)]";
    case "error":
      return "bg-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.65)]";
    case "offline":
      return "bg-slate-500";
  }
}

export const AgentDesk = memo(function AgentDesk({
  workstation,
  employee,
  variant,
  selected,
  related,
  onSelectWorkstation,
  onSelectEmployee,
}: {
  workstation: Workstation;
  employee: EmployeeEntity | null;
  variant: DepartmentVariant;
  selected: boolean;
  related: boolean;
  onSelectWorkstation: (workstationId: string) => void;
  onSelectEmployee: (employeeId: string) => void;
}) {
  const employeeState = employee?.operationalState ?? workstation.statusLight;
  const employeeName = employee?.displayName ?? "Unavailable";
  const employeeTitle = employee?.jobTitle ?? "Unassigned Workstation";

  return (
    <motion.div
      role="button"
      tabIndex={0}
      title={`${employeeName} — ${employeeTitle}`}
      whileHover={{ y: -3 }}
      onClick={(event) => {
        event.stopPropagation();
        onSelectWorkstation(workstation.id);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelectWorkstation(workstation.id);
        }
      }}
      className={`group relative flex min-w-0 cursor-pointer items-end gap-2 overflow-hidden rounded-[1.2rem] border px-2.5 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${
        selected
          ? "border-cyan-300/60 bg-cyan-300/10 shadow-[0_0_0_1px_rgba(103,232,249,0.24),0_0_28px_rgba(34,211,238,0.2)]"
          : related
            ? "border-cyan-300/28 bg-cyan-300/[0.05] shadow-[0_0_18px_rgba(34,211,238,0.08)]"
            : "border-white/10 bg-slate-950/82 hover:border-cyan-300/30 hover:bg-slate-900/88"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-8 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_70%)]" />
      <div className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-black/35 p-[2px]">
        <span className={`block h-full w-full rounded-full ${statusTone(employeeState)}`} />
      </div>

      <div className="absolute inset-x-3 bottom-2 h-3 rounded-full bg-black/30 blur-sm" />

      <div className="relative flex h-[4.35rem] w-[4rem] shrink-0 items-end justify-center rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(18,32,49,0.98),rgba(8,15,27,0.98))]">
        <div className="absolute left-2 right-2 top-1.5 h-[1.35rem] rounded-[0.5rem] border border-cyan-200/12 bg-[linear-gradient(180deg,rgba(119,234,255,0.2),rgba(10,25,36,0.08))]" />
        <div className="absolute left-1/2 top-[0.45rem] h-1 w-5 -translate-x-1/2 rounded-full bg-cyan-200/60" />
        <div className="absolute bottom-1.5 left-1/2 h-3.5 w-9 -translate-x-1/2 rounded-[0.65rem] border border-white/8 bg-slate-900/95" />
        <div className="absolute -left-1.5 bottom-2 h-3.5 w-3.5 rounded-full border border-white/8 bg-slate-900" />
        <div className="absolute -right-1 bottom-0.5 h-4.5 w-4.5 rounded-[999px_999px_0.75rem_0.75rem] border border-white/8 bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(7,12,20,0.98))]" />
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            if (employee) {
              onSelectEmployee(employee.id);
            }
          }}
          className="absolute bottom-3.5 left-1/2 -translate-x-1/2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
          aria-label={employee ? `Select ${employee.displayName}` : "Employee unavailable"}
          disabled={!employee}
        >
          <DigitalEmployee
            variant={variant}
            state={employeeState}
            selected={selected && Boolean(employee)}
            className="h-10 w-10"
          />
        </button>
      </div>

      <div className="min-w-0 flex-1 self-center">
        <div className="truncate font-display text-[0.8rem] text-white" title={employeeName}>
          {employeeName}
        </div>
      </div>
    </motion.div>
  );
});
