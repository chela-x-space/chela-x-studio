"use client";

import { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { AgentDesk } from "@/components/agent-desk";
import type { DigitalEmployee, Room, Workstation } from "@/types/studio";

function visibleWorkstations(
  workstations: Workstation[],
  selectedWorkstationId: string | null,
  limit: number,
) {
  const initial = workstations.slice(0, limit);

  if (!selectedWorkstationId || initial.some((workstation) => workstation.id === selectedWorkstationId)) {
    return initial;
  }

  const selectedWorkstation = workstations.find((workstation) => workstation.id === selectedWorkstationId);

  if (!selectedWorkstation || initial.length === 0) {
    return initial;
  }

  return [...initial.slice(0, limit - 1), selectedWorkstation];
}

function RoomScene({ variant }: { variant: Room["presentation"]["variant"] }) {
  const commonWall =
    "absolute rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))]";

  switch (variant) {
    case "executive":
      return (
        <>
          <div className={`${commonWall} left-[9%] top-[15%] h-[16%] w-[82%] bg-[linear-gradient(180deg,rgba(125,211,252,0.12),rgba(255,255,255,0.02))]`} />
          <div className="absolute bottom-[18%] left-1/2 h-[18%] w-[48%] -translate-x-1/2 rounded-[1.2rem] border border-cyan-100/10 bg-[linear-gradient(180deg,rgba(33,52,74,0.92),rgba(12,19,29,0.98))]" />
          <div className="absolute bottom-[14%] left-1/2 h-[9%] w-[20%] -translate-x-1/2 rounded-[999px] border border-white/8 bg-slate-950/92" />
        </>
      );
    case "strategy":
      return (
        <>
          <div className={`${commonWall} left-[12%] top-[18%] h-[12%] w-[76%]`} />
          <div className="absolute left-1/2 top-[48%] h-[24%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-[999px] border border-violet-200/12 bg-[linear-gradient(180deg,rgba(47,31,77,0.52),rgba(18,14,32,0.92))]" />
          <div className="absolute left-[25%] top-[52%] h-[8%] w-[10%] rounded-full bg-slate-950/92" />
          <div className="absolute right-[25%] top-[52%] h-[8%] w-[10%] rounded-full bg-slate-950/92" />
        </>
      );
    case "news":
      return (
        <>
          <div className={`${commonWall} left-[8%] top-[14%] h-[18%] w-[84%]`} />
          <div className="absolute left-[14%] top-[18%] h-[2%] w-[22%] rounded-full bg-cyan-200/45" />
          <div className="absolute left-[14%] top-[24%] h-[2%] w-[46%] rounded-full bg-cyan-200/24" />
          <div className="absolute bottom-[16%] left-[12%] h-[16%] w-[32%] rounded-[1rem] border border-white/8 bg-slate-950/78" />
          <div className="absolute bottom-[16%] right-[12%] h-[16%] w-[32%] rounded-[1rem] border border-white/8 bg-slate-950/78" />
        </>
      );
    case "ai-lab":
      return (
        <>
          <div className="absolute inset-x-[15%] top-[14%] flex h-[24%] justify-between">
            <div className="h-full w-[18%] rounded-[0.9rem] border border-fuchsia-200/12 bg-slate-950/86 shadow-[0_0_16px_rgba(217,70,239,0.12)]" />
            <div className="h-full w-[18%] rounded-[0.9rem] border border-fuchsia-200/12 bg-slate-950/86 shadow-[0_0_16px_rgba(217,70,239,0.12)]" />
            <div className="h-full w-[18%] rounded-[0.9rem] border border-fuchsia-200/12 bg-slate-950/86 shadow-[0_0_16px_rgba(217,70,239,0.12)]" />
          </div>
          <div className="absolute inset-x-[22%] bottom-[16%] h-[14%] rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(36,12,51,0.56),rgba(12,9,24,0.94))]" />
        </>
      );
    case "image":
      return (
        <>
          <div className={`${commonWall} left-[12%] top-[14%] h-[18%] w-[76%]`} />
          <div className="absolute bottom-[16%] left-[12%] h-[18%] w-[34%] rounded-[1rem] border border-sky-200/12 bg-slate-950/82" />
          <div className="absolute bottom-[16%] right-[12%] h-[18%] w-[26%] rounded-[1rem] border border-sky-200/12 bg-[linear-gradient(180deg,rgba(59,130,246,0.22),rgba(8,15,27,0.76))]" />
        </>
      );
    case "video":
      return (
        <>
          <div className="absolute left-[12%] top-[16%] h-[16%] w-[76%] rounded-[1rem] border border-pink-200/10 bg-slate-950/82" />
          <div className="absolute inset-x-[16%] bottom-[16%] h-[17%] rounded-[1rem] border border-pink-200/12 bg-[linear-gradient(180deg,rgba(76,15,78,0.48),rgba(15,8,28,0.94))]" />
          <div className="absolute right-[22%] top-[20%] h-[8%] w-[8%] rounded-full bg-pink-300/28" />
        </>
      );
    case "content":
      return (
        <>
          <div className={`${commonWall} left-[10%] top-[15%] h-[18%] w-[80%]`} />
          <div className="absolute bottom-[16%] left-[14%] h-[16%] w-[28%] rounded-[1rem] border border-emerald-200/10 bg-slate-950/78" />
          <div className="absolute bottom-[16%] left-[46%] h-[16%] w-[18%] rounded-[1rem] border border-emerald-200/10 bg-slate-950/78" />
          <div className="absolute bottom-[16%] right-[14%] h-[16%] w-[18%] rounded-[1rem] border border-emerald-200/10 bg-slate-950/78" />
        </>
      );
    case "data":
      return (
        <>
          <div className="absolute left-[12%] top-[14%] flex h-[58%] w-[76%] items-end justify-between">
            <div className="h-full w-[21%] rounded-[0.9rem] border border-amber-200/12 bg-[linear-gradient(180deg,rgba(69,39,10,0.58),rgba(9,12,17,0.96))]" />
            <div className="h-[84%] w-[21%] rounded-[0.9rem] border border-amber-200/12 bg-[linear-gradient(180deg,rgba(69,39,10,0.58),rgba(9,12,17,0.96))]" />
            <div className="h-[92%] w-[21%] rounded-[0.9rem] border border-amber-200/12 bg-[linear-gradient(180deg,rgba(69,39,10,0.58),rgba(9,12,17,0.96))]" />
          </div>
        </>
      );
    case "audit":
      return (
        <>
          <div className={`${commonWall} left-[8%] top-[12%] h-[16%] w-[84%]`} />
          <div className="absolute bottom-[16%] left-[12%] h-[17%] w-[22%] rounded-[1rem] border border-amber-200/12 bg-slate-950/82" />
          <div className="absolute bottom-[16%] left-[39%] h-[17%] w-[22%] rounded-[1rem] border border-amber-200/12 bg-slate-950/82" />
          <div className="absolute bottom-[16%] right-[12%] h-[17%] w-[22%] rounded-[1rem] border border-amber-200/12 bg-slate-950/82" />
        </>
      );
    case "revenue":
      return (
        <>
          <div className={`${commonWall} left-[8%] top-[12%] h-[16%] w-[84%]`} />
          <div className="absolute inset-x-[14%] bottom-[18%] h-[18%] rounded-[1rem] border border-emerald-200/12 bg-[linear-gradient(180deg,rgba(14,56,38,0.5),rgba(7,15,12,0.96))]" />
          <div className="absolute left-[18%] top-[18%] h-[3%] w-[16%] rounded-full bg-emerald-300/40" />
          <div className="absolute left-[18%] top-[24%] h-[3%] w-[28%] rounded-full bg-emerald-300/18" />
        </>
      );
  }
}

export const OfficeRoom = memo(function OfficeRoom({
  room,
  workstations,
  employeesById,
  selected,
  related,
  selectedWorkstationId,
  selectedEmployeeId,
  relatedEmployeeIds,
  onSelectRoom,
  onSelectWorkstation,
  onSelectEmployee,
  registerRef,
}: {
  room: Room;
  workstations: Workstation[];
  employeesById: Map<string, DigitalEmployee>;
  selected: boolean;
  related: boolean;
  selectedWorkstationId: string | null;
  selectedEmployeeId: string | null;
  relatedEmployeeIds: string[];
  onSelectRoom: (roomId: string) => void;
  onSelectWorkstation: (workstationId: string) => void;
  onSelectEmployee: (employeeId: string) => void;
  registerRef: (roomId: string, node: HTMLDivElement | null) => void;
}) {
  const wideRoom = room.gridArea === "audit" || room.gridArea === "revenue";
  const limit = wideRoom ? 4 : 2;
  const visible = useMemo(
    () => visibleWorkstations(workstations, selectedWorkstationId, limit),
    [workstations, selectedWorkstationId, limit],
  );
  const hiddenCount = Math.max(workstations.length - visible.length, 0);

  return (
    <motion.section
      ref={(node) => registerRef(room.id, node)}
      layout
      role="button"
      tabIndex={0}
      onClick={() => onSelectRoom(room.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelectRoom(room.id);
        }
      }}
      whileHover={{ scale: 1.006 }}
      className={`office-room relative flex min-h-0 min-w-0 cursor-pointer flex-col overflow-hidden rounded-[var(--room-radius)] border ${room.presentation.wallTint} bg-[rgba(5,13,22,0.6)] p-[var(--room-pad)] transition focus-within:ring-2 focus-within:ring-cyan-300/60 ${
        selected
          ? "ring-1 ring-cyan-300/55 shadow-[0_0_0_1px_rgba(103,232,249,0.18),0_0_38px_rgba(34,211,238,0.16)]"
          : related
            ? "ring-1 ring-cyan-300/18 shadow-[0_0_24px_rgba(34,211,238,0.08)]"
            : ""
      }`}
      style={{ gridArea: room.gridArea }}
    >
      <div className={`absolute inset-0 rounded-[var(--room-radius)] bg-gradient-to-br ${room.presentation.glow}`} />
      <div className={`absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] bg-gradient-to-br ${room.presentation.floorTint}`} />
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] border border-white/6 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_34%)]" />
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] bg-[linear-gradient(135deg,rgba(255,255,255,0.015)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.015)_50%,rgba(255,255,255,0.015)_75%,transparent_75%,transparent)] bg-[length:22px_22px] opacity-40" />
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] shadow-[inset_0_18px_38px_rgba(255,255,255,0.03),inset_0_-34px_40px_rgba(2,6,23,0.44)]" />
      <RoomScene variant={room.presentation.variant} />
      <div className="absolute left-1/2 top-[calc(var(--room-inner-pad)-1px)] h-2.5 w-12 -translate-x-1/2 rounded-b-full border-x border-b border-white/10 bg-white/6" />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-[clamp(0.6rem,0.55vw,0.75rem)] uppercase tracking-[0.28em] text-studio-mist/65">
              {room.shortLabel}
            </div>
            <div
              className="mt-1 truncate font-display text-[clamp(0.85rem,0.8vw,1.1rem)] text-white"
              title={room.name}
            >
              {room.name}
            </div>
          </div>

          <div className="shrink-0 rounded-full border border-white/8 bg-black/26 px-3 py-1.5 text-right text-[0.62rem] uppercase tracking-[0.22em] text-studio-mist/78">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(74,222,128,0.72)]" />
            {room.health}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 text-[0.64rem] uppercase tracking-[0.18em] text-studio-mist/72">
          <span className="truncate">{room.activityState}</span>
          <span className="shrink-0">{room.activeEmployeeIds.length} online</span>
        </div>

        <div className="mt-3 flex min-h-0 flex-1 flex-col rounded-[1.2rem] border border-white/7 bg-black/[0.2] p-2.5 backdrop-blur-sm">
          <div className={`grid min-h-0 flex-1 gap-2 ${wideRoom ? "grid-cols-2 grid-rows-2" : "grid-cols-2"}`}>
            {visible.map((workstation) => {
              const employee = workstation.assignedEmployeeId
                ? employeesById.get(workstation.assignedEmployeeId) ?? null
                : null;
              return (
                <AgentDesk
                  key={workstation.id}
                  workstation={workstation}
                  employee={employee}
                  variant={room.presentation.variant}
                  selected={
                    selectedWorkstationId === workstation.id ||
                    (selectedEmployeeId !== null && employee?.id === selectedEmployeeId)
                  }
                  related={employee ? relatedEmployeeIds.includes(employee.id) : related}
                  onSelectWorkstation={onSelectWorkstation}
                  onSelectEmployee={onSelectEmployee}
                />
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 text-[0.64rem] uppercase tracking-[0.16em] text-studio-mist/72">
            <span className="truncate">{selected ? "Inspector synced" : "Tap room, desk, or employee"}</span>
            {hiddenCount > 0 ? (
              <span className="shrink-0 rounded-full border border-white/8 bg-white/[0.04] px-2 py-1 text-[0.65rem] text-white/85">
                +{hiddenCount} agents
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </motion.section>
  );
});
