"use client";

import { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { AgentDesk } from "@/components/agent-desk";
import type { DigitalEmployee, Room, Workstation } from "@/types/studio";

type RoomSizeCategory = "compact" | "standard" | "wide" | "large" | "utility";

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

function RoomDoor({
  side,
  className = "",
}: {
  side: "top" | "bottom" | "left" | "right";
  className?: string;
}) {
  const base =
    "absolute z-[1] rounded-full border border-cyan-100/10 bg-[linear-gradient(180deg,rgba(148,163,184,0.18),rgba(15,23,42,0.74))] shadow-[0_0_18px_rgba(125,211,252,0.08)]";

  if (side === "top") {
    return <div className={`${base} left-1/2 top-[calc(var(--room-inner-pad)-1px)] h-2.5 w-12 -translate-x-1/2 rounded-b-full border-x border-b ${className}`} />;
  }
  if (side === "bottom") {
    return <div className={`${base} bottom-[calc(var(--room-inner-pad)-1px)] left-1/2 h-2.5 w-14 -translate-x-1/2 rounded-t-full border-x border-t ${className}`} />;
  }
  if (side === "left") {
    return <div className={`${base} left-[calc(var(--room-inner-pad)-1px)] top-1/2 h-12 w-2.5 -translate-y-1/2 rounded-r-full border-y border-r ${className}`} />;
  }
  return <div className={`${base} right-[calc(var(--room-inner-pad)-1px)] top-1/2 h-12 w-2.5 -translate-y-1/2 rounded-l-full border-y border-l ${className}`} />;
}

function MonitorRow({
  count,
  className,
  accent,
}: {
  count: number;
  className: string;
  accent: string;
}) {
  return (
    <div className={`absolute flex items-end gap-1.5 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          className="relative flex-1 rounded-[0.75rem] border border-white/10 bg-slate-950/90"
          animate={{ opacity: [0.78, 1, 0.82] }}
          transition={{ duration: 2.2 + index * 0.35, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className={`absolute inset-[0.2rem] rounded-[0.55rem] bg-gradient-to-br ${accent}`} />
          <div className="absolute inset-x-[18%] bottom-[-0.28rem] h-[0.28rem] rounded-full bg-slate-700/90" />
        </motion.div>
      ))}
    </div>
  );
}

function AmbientPulse({
  className,
  color,
  duration = 3.6,
}: {
  className: string;
  color: string;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-md ${className}`}
      style={{ backgroundColor: color }}
      animate={{ opacity: [0.12, 0.28, 0.12], scale: [0.94, 1.05, 0.94] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function RoomScene({ variant }: { variant: Room["presentation"]["variant"] }) {
  const commonWall =
    "absolute rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))]";

  switch (variant) {
    case "executive":
      return (
        <>
          <AmbientPulse className="left-[12%] top-[10%] h-[18%] w-[34%]" color="rgba(250,204,21,0.28)" duration={4.4} />
          <div className={`${commonWall} left-[8%] top-[12%] h-[18%] w-[84%] bg-[linear-gradient(180deg,rgba(250,204,21,0.16),rgba(255,255,255,0.02))]`} />
          <MonitorRow count={3} className="left-[16%] top-[16%] h-[10%] w-[54%]" accent="from-amber-200/70 via-sky-200/30 to-cyan-200/15" />
          <div className="absolute right-[14%] top-[16%] h-[14%] w-[12%] rounded-[0.95rem] border border-white/8 bg-[linear-gradient(180deg,rgba(30,41,59,0.96),rgba(15,23,42,0.9))]" />
          <div className="absolute bottom-[19%] left-1/2 h-[20%] w-[48%] -translate-x-1/2 rounded-[1.25rem] border border-cyan-100/10 bg-[linear-gradient(180deg,rgba(56,45,27,0.92),rgba(19,23,31,0.98))] shadow-[0_12px_34px_rgba(0,0,0,0.28)]" />
          <div className="absolute bottom-[34%] left-1/2 h-[9%] w-[24%] -translate-x-1/2 rounded-[999px] border border-amber-200/12 bg-[linear-gradient(180deg,rgba(69,39,10,0.46),rgba(16,16,22,0.92))]" />
          <div className="absolute bottom-[17%] left-[23%] h-[12%] w-[12%] rounded-[1rem] border border-white/8 bg-slate-950/92" />
          <div className="absolute bottom-[17%] right-[23%] h-[12%] w-[12%] rounded-[1rem] border border-white/8 bg-slate-950/92" />
          <div className="absolute bottom-[12%] left-1/2 h-[9%] w-[18%] -translate-x-1/2 rounded-[999px] border border-white/8 bg-slate-950/92" />
        </>
      );
    case "strategy":
      return (
        <>
          <div className={`${commonWall} left-[10%] top-[12%] h-[18%] w-[28%]`} />
          <div className={`${commonWall} right-[10%] top-[12%] h-[18%] w-[28%]`} />
          <div className="absolute left-1/2 top-[47%] h-[28%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-[999px] border border-violet-200/14 bg-[linear-gradient(180deg,rgba(47,31,77,0.58),rgba(18,14,32,0.96))]" />
          <div className="absolute left-[22%] top-[49%] h-[10%] w-[10%] rounded-full bg-slate-950/92" />
          <div className="absolute right-[22%] top-[49%] h-[10%] w-[10%] rounded-full bg-slate-950/92" />
          <div className="absolute left-1/2 top-[24%] h-[3%] w-[14%] -translate-x-1/2 rounded-full bg-violet-200/24" />
          <div className="absolute right-[14%] bottom-[18%] h-[12%] w-[22%] rounded-[1rem] border border-white/8 bg-slate-950/82" />
        </>
      );
    case "news":
      return (
        <>
          <div className={`${commonWall} left-[8%] top-[12%] h-[22%] w-[84%]`} />
          <MonitorRow count={4} className="left-[12%] top-[15%] h-[13%] w-[76%]" accent="from-cyan-200/70 via-sky-200/35 to-teal-200/15" />
          <motion.div
            className="absolute left-[14%] top-[30%] h-[2%] w-[18%] rounded-full bg-rose-300/60"
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <div className="absolute left-[36%] top-[30%] h-[2%] w-[26%] rounded-full bg-cyan-200/26" />
          <div className="absolute bottom-[16%] left-[10%] h-[18%] w-[34%] rounded-[1rem] border border-white/8 bg-slate-950/78" />
          <div className="absolute bottom-[16%] right-[10%] h-[18%] w-[34%] rounded-[1rem] border border-white/8 bg-slate-950/78" />
        </>
      );
    case "ai-lab":
      return (
        <>
          <div className="absolute inset-x-[12%] top-[12%] flex h-[28%] justify-between">
            {Array.from({ length: 3 }).map((_, index) => (
              <motion.div
                key={index}
                className="relative h-full w-[19%] rounded-[0.9rem] border border-fuchsia-200/12 bg-slate-950/86 shadow-[0_0_16px_rgba(217,70,239,0.12)]"
                animate={{ boxShadow: ["0 0 12px rgba(217,70,239,0.08)", "0 0 18px rgba(217,70,239,0.18)", "0 0 12px rgba(217,70,239,0.08)"] }}
                transition={{ duration: 2.4 + index * 0.4, repeat: Infinity }}
              >
                <div className="absolute inset-x-[22%] top-[14%] h-[8%] rounded-full bg-fuchsia-200/50" />
                <div className="absolute inset-x-[22%] top-[30%] h-[8%] rounded-full bg-cyan-200/18" />
                <div className="absolute inset-x-[22%] top-[46%] h-[8%] rounded-full bg-cyan-200/18" />
              </motion.div>
            ))}
          </div>
          <div className="absolute inset-x-[18%] bottom-[16%] h-[14%] rounded-[1rem] border border-white/8 bg-[linear-gradient(180deg,rgba(36,12,51,0.56),rgba(12,9,24,0.94))]" />
          <div className="absolute left-[18%] bottom-[34%] h-[10%] w-[20%] rounded-[0.9rem] border border-cyan-200/10 bg-slate-950/78" />
          <div className="absolute right-[18%] bottom-[34%] h-[10%] w-[20%] rounded-[0.9rem] border border-cyan-200/10 bg-slate-950/78" />
          <AmbientPulse className="left-[35%] top-[40%] h-[16%] w-[16%]" color="rgba(217,70,239,0.28)" />
        </>
      );
    case "image":
      return (
        <>
          <div className={`${commonWall} left-[10%] top-[12%] h-[20%] w-[80%]`} />
          <MonitorRow count={3} className="left-[16%] top-[16%] h-[11%] w-[48%]" accent="from-sky-200/70 via-blue-200/35 to-cyan-200/15" />
          <div className="absolute bottom-[16%] left-[12%] h-[20%] w-[34%] rounded-[1rem] border border-sky-200/12 bg-slate-950/82" />
          <div className="absolute bottom-[14%] left-[23%] h-[4%] w-[12%] rounded-full bg-sky-200/22" />
          <div className="absolute bottom-[16%] right-[12%] h-[20%] w-[28%] rounded-[1rem] border border-sky-200/12 bg-[linear-gradient(180deg,rgba(59,130,246,0.22),rgba(8,15,27,0.76))]" />
          <div className="absolute right-[18%] top-[40%] h-[8%] w-[10%] rounded-[1rem] bg-rose-300/18" />
        </>
      );
    case "video":
      return (
        <>
          <div className="absolute left-[10%] top-[12%] h-[20%] w-[80%] rounded-[1rem] border border-pink-200/10 bg-slate-950/82" />
          <MonitorRow count={4} className="left-[14%] top-[16%] h-[10%] w-[72%]" accent="from-pink-200/70 via-violet-200/30 to-cyan-200/12" />
          <div className="absolute inset-x-[14%] bottom-[16%] h-[20%] rounded-[1rem] border border-pink-200/12 bg-[linear-gradient(180deg,rgba(76,15,78,0.48),rgba(15,8,28,0.94))]" />
          <div className="absolute left-[18%] bottom-[21%] h-[2%] w-[40%] rounded-full bg-pink-200/26" />
          <motion.div
            className="absolute left-[18%] bottom-[26%] h-[2%] w-[18%] rounded-full bg-pink-300/56"
            animate={{ x: ["0%", "120%", "0%"] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute right-[16%] bottom-[23%] h-[8%] w-[10%] rounded-[0.85rem] border border-pink-200/12 bg-slate-950/82" />
        </>
      );
    case "content":
      return (
        <>
          <div className={`${commonWall} left-[8%] top-[12%] h-[20%] w-[84%]`} />
          <div className="absolute left-[14%] top-[16%] h-[3%] w-[18%] rounded-full bg-emerald-200/28" />
          <div className="absolute left-[14%] top-[22%] h-[3%] w-[38%] rounded-full bg-cyan-200/16" />
          <div className="absolute left-[14%] top-[28%] h-[3%] w-[26%] rounded-full bg-cyan-200/16" />
          <div className="absolute bottom-[16%] left-[12%] h-[18%] w-[30%] rounded-[1rem] border border-emerald-200/10 bg-slate-950/78" />
          <div className="absolute bottom-[16%] left-[46%] h-[18%] w-[18%] rounded-[1rem] border border-emerald-200/10 bg-slate-950/78" />
          <div className="absolute bottom-[16%] right-[12%] h-[18%] w-[20%] rounded-[1rem] border border-emerald-200/10 bg-slate-950/78" />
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
          <div className="absolute bottom-[14%] left-[18%] h-[6%] w-[64%] rounded-full bg-cyan-200/12 blur-[2px]" />
        </>
      );
    case "audit":
      return (
        <>
          <div className={`${commonWall} left-[8%] top-[12%] h-[18%] w-[84%]`} />
          <MonitorRow count={3} className="left-[14%] top-[15%] h-[11%] w-[44%]" accent="from-amber-200/70 via-rose-200/25 to-cyan-200/10" />
          <motion.div
            className="absolute right-[16%] top-[18%] h-[7%] w-[12%] rounded-[0.8rem] bg-rose-300/36"
            animate={{ opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <div className="absolute bottom-[16%] left-[12%] h-[18%] w-[22%] rounded-[1rem] border border-amber-200/12 bg-slate-950/82" />
          <div className="absolute bottom-[16%] left-[39%] h-[18%] w-[22%] rounded-[1rem] border border-amber-200/12 bg-slate-950/82" />
          <div className="absolute bottom-[16%] right-[12%] h-[18%] w-[22%] rounded-[1rem] border border-amber-200/12 bg-slate-950/82" />
        </>
      );
    case "revenue":
      return (
        <>
          <div className={`${commonWall} left-[8%] top-[12%] h-[18%] w-[84%]`} />
          <div className="absolute inset-x-[14%] bottom-[18%] h-[18%] rounded-[1rem] border border-emerald-200/12 bg-[linear-gradient(180deg,rgba(14,56,38,0.5),rgba(7,15,12,0.96))]" />
          <div className="absolute left-[16%] top-[17%] h-[3%] w-[16%] rounded-full bg-emerald-300/40" />
          <div className="absolute left-[16%] top-[23%] h-[3%] w-[28%] rounded-full bg-emerald-300/18" />
          <motion.div
            className="absolute left-[16%] top-[29%] h-[3%] w-[18%] rounded-full bg-emerald-200/48"
            animate={{ x: ["0%", "90%", "0%"] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      );
  }
}

function roomSizeCategory(room: Room): RoomSizeCategory {
  switch (room.gridArea) {
    case "ceo":
    case "audit":
    case "revenue":
      return "wide";
    case "data":
      return "utility";
    default:
      return "standard";
  }
}

function roomSizeClass(category: RoomSizeCategory) {
  switch (category) {
    case "wide":
      return "room-size-wide";
    case "utility":
      return "room-size-utility";
    case "compact":
      return "room-size-compact";
    case "large":
      return "room-size-large";
    case "standard":
    default:
      return "room-size-standard";
  }
}

function workstationSurfaceClass(category: RoomSizeCategory, wideRoom: boolean) {
  if (wideRoom) {
    return "room-workstations room-workstations-wide";
  }

  if (category === "utility") {
    return "room-workstations room-workstations-utility";
  }

  return "room-workstations room-workstations-standard";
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
  const sizeCategory = roomSizeCategory(room);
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
      className={`office-room ${roomSizeClass(sizeCategory)} relative flex min-h-0 min-w-0 cursor-pointer flex-col overflow-hidden rounded-[var(--room-radius)] border ${room.presentation.wallTint} bg-[rgba(5,13,22,0.6)] p-[var(--room-pad)] transition focus-within:ring-2 focus-within:ring-cyan-300/60 ${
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
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] bg-[radial-gradient(circle_at_50%_102%,rgba(255,255,255,0.12),transparent_30%)] opacity-75" />
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] border border-white/6 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_34%)]" />
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] bg-[linear-gradient(135deg,rgba(255,255,255,0.015)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.015)_50%,rgba(255,255,255,0.015)_75%,transparent_75%,transparent)] bg-[length:22px_22px] opacity-40" />
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] shadow-[inset_0_18px_38px_rgba(255,255,255,0.03),inset_0_-34px_40px_rgba(2,6,23,0.44)]" />
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] bg-[radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.06),transparent_34%)] opacity-70" />
      <div className="absolute left-[9%] right-[9%] top-[32%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-[11%] left-[12%] right-[12%] h-[8%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.06),transparent_68%)] opacity-55 blur-[4px]" />
      <RoomScene variant={room.presentation.variant} />
      <RoomDoor side="top" />
      {(room.gridArea === "ceo" || room.gridArea === "news" || room.gridArea === "aiLab") ? <RoomDoor side="right" className="opacity-80" /> : null}
      {(room.gridArea === "image" || room.gridArea === "content" || room.gridArea === "data") ? <RoomDoor side="left" className="opacity-80" /> : null}
      {(room.gridArea === "audit" || room.gridArea === "revenue") ? <RoomDoor side="bottom" className="opacity-80" /> : null}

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
          <span className="shrink-0">{room.activeEmployeeIds.length} employees</span>
        </div>

        <div className={`mt-3 flex min-h-0 flex-col rounded-[1.2rem] border border-white/7 bg-black/[0.16] p-2.5 backdrop-blur-sm ${workstationSurfaceClass(sizeCategory, wideRoom)}`}>
          <div className={`grid h-full min-h-0 gap-2 ${wideRoom ? "grid-cols-2 grid-rows-2" : "grid-cols-2"}`}>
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
            <span className="truncate">{selected ? "Inspector synced" : room.shortLabel}</span>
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
