"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { rooms, workflowLinks } from "@/data/studio-data";
import type { Desk, DeskStatus, Room, WorkflowLink } from "@/types/studio";

const statusClasses: Record<DeskStatus, string> = {
  active: "bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.6)]",
  review: "bg-amber-300 shadow-[0_0_18px_rgba(245,195,91,0.55)]",
  sync: "bg-cyan-300 shadow-[0_0_18px_rgba(86,224,255,0.55)]",
  watch: "bg-rose-400 shadow-[0_0_18px_rgba(255,120,130,0.6)]",
};

function roomCenter(room: Room) {
  return {
    x: room.position.x + room.position.w / 2,
    y: room.position.y + room.position.h / 2,
  };
}

function workflowPath(link: WorkflowLink, roomMap: Map<string, Room>) {
  const from = roomMap.get(link.from);
  const to = roomMap.get(link.to);

  if (!from || !to) {
    return "";
  }

  const start = roomCenter(from);
  const end = roomCenter(to);
  const deltaX = end.x - start.x;
  const controlX = start.x + deltaX / 2;
  const controlY = Math.min(start.y, end.y) - 10;

  return `M ${start.x * 10} ${start.y * 10} Q ${controlX * 10} ${controlY * 10} ${end.x * 10} ${end.y * 10}`;
}

function SignalChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="studio-panel rounded-2xl px-4 py-3">
      <div className="text-[10px] uppercase tracking-[0.28em] text-studio-mist/70">{label}</div>
      <div className="mt-2 font-display text-lg text-white">{value}</div>
    </div>
  );
}

function RoomPanel({
  room,
  isSelected,
  onSelectRoom,
  onSelectDesk,
}: {
  room: Room;
  isSelected: boolean;
  onSelectRoom: (roomId: string) => void;
  onSelectDesk: (roomId: string, deskId: string) => void;
}) {
  return (
    <motion.button
      type="button"
      layout
      onClick={() => onSelectRoom(room.id)}
      whileHover={{ y: -4, scale: 1.005 }}
      className={`room-glow absolute rounded-[2rem] border p-4 text-left transition-colors ${
        isSelected
          ? "border-cyan-300/70 bg-white/[0.06] shadow-glow"
          : "border-white/10 bg-slate-950/45 hover:border-cyan-300/30 hover:bg-white/[0.04]"
      }`}
      style={{
        left: `${room.position.x}%`,
        top: `${room.position.y}%`,
        width: `${room.position.w}%`,
        height: `${room.position.h}%`,
      }}
    >
      <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${room.tone}`} />
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.35em] text-studio-mist/80">
              {room.code}
            </div>
            <h2 className="mt-2 font-display text-xl text-white">{room.name}</h2>
          </div>
          <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
            {room.readiness}
          </div>
        </div>

        <p className="mt-3 max-w-[28ch] text-sm leading-6 text-studio-mist">{room.signal}</p>

        <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-studio-mist">
          <div>
            <div className="uppercase tracking-[0.22em] text-studio-mist/60">Workflows</div>
            <div className="mt-1 text-lg text-white">{room.workflows}</div>
          </div>
          <div>
            <div className="uppercase tracking-[0.22em] text-studio-mist/60">Agents</div>
            <div className="mt-1 text-lg text-white">{room.activeAgents}</div>
          </div>
        </div>

        <div className="relative mt-auto rounded-[1.6rem] border border-white/10 bg-slate-950/35 p-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.28em] text-studio-mist/65">
              Digital Employee Deck
            </span>
            <span className="text-xs text-studio-mist">{room.status}</span>
          </div>
          <div className="relative h-28 rounded-[1.25rem] border border-dashed border-white/10 bg-black/20">
            {room.desks.map((desk, index) => (
              <motion.button
                key={desk.id}
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.08 * index }}
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectDesk(room.id, desk.id);
                }}
                whileHover={{ scale: 1.08 }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/12 bg-slate-900/90 px-2 py-1 text-left shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
                style={{ left: `${desk.position.x}%`, top: `${desk.position.y}%` }}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${statusClasses[desk.status]}`} />
                  <span className="font-mono text-[10px] text-white">{desk.id.toUpperCase()}</span>
                </div>
                <div className="mt-1 text-[11px] text-studio-mist">{desk.role}</div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function Inspector({
  room,
  desk,
}: {
  room: Room;
  desk: Desk | null;
}) {
  return (
    <div className="studio-panel flex h-full flex-col rounded-[2rem] p-6">
      <div className="border-b border-white/10 pb-5">
        <div className="text-[10px] uppercase tracking-[0.34em] text-studio-mist/65">
          Department Brief
        </div>
        <h3 className="mt-3 font-display text-3xl text-white">{room.name}</h3>
        <p className="mt-3 text-sm leading-7 text-studio-mist">{room.mission}</p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <SignalChip label="Readiness" value={room.readiness} />
        <SignalChip label="Workflow Load" value={String(room.workflows)} />
        <SignalChip label="Active Agents" value={String(room.activeAgents)} />
        <SignalChip label="Signal" value={room.signal} />
      </div>

      <div className="mt-8 border-t border-white/10 pt-5">
        <div className="flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-[0.34em] text-studio-mist/65">
            Agent Inspector
          </div>
          {desk ? (
            <div className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
              {desk.status}
            </div>
          ) : null}
        </div>

        {desk ? (
          <motion.div
            key={desk.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-[1.6rem] border border-white/10 bg-black/20 p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-display text-2xl text-white">{desk.name}</div>
                <div className="mt-1 text-sm text-cyan-100">{desk.role}</div>
              </div>
              <div className="text-right text-xs text-studio-mist">
                <div>Model</div>
                <div className="mt-1 font-mono text-white">{desk.model}</div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <div className="text-studio-mist">Focus</div>
                <div className="mt-2 text-white">{desk.focus}</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <div className="text-studio-mist">Clearance</div>
                <div className="mt-2 text-white">{desk.clearance}</div>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.26em] text-studio-mist/65">
                  <span>Efficiency</span>
                  <span>{desk.efficiency}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/8">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${desk.efficiency}%` }}
                    className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-teal-300"
                  />
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3">
                <div className="text-xs uppercase tracking-[0.26em] text-studio-mist/65">
                  Queue Depth
                </div>
                <div className="mt-2 font-display text-3xl text-white">{desk.queue}</div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="mt-5 rounded-[1.6rem] border border-dashed border-white/10 bg-black/10 p-6 text-sm text-studio-mist">
            Select a desk inside the office map to open the Digital Employee inspector.
          </div>
        )}
      </div>
    </div>
  );
}

export function EnterpriseStudio() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0].id);
  const [selectedDeskId, setSelectedDeskId] = useState<string | null>(rooms[0].desks[0].id);

  const roomMap = useMemo(
    () => new Map<string, Room>(rooms.map((room) => [room.id, room])),
    [],
  );

  const selectedRoom = roomMap.get(selectedRoomId) ?? rooms[0];
  const selectedDesk =
    selectedRoom.desks.find((desk) => desk.id === selectedDeskId) ?? null;

  return (
    <main className="min-h-screen bg-grid-radial px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-6">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="studio-panel rounded-[2rem] px-6 py-5"
        >
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl">
              <div className="text-[11px] uppercase tracking-[0.42em] text-cyan-100/70">
                CHELA-X Enterprise Studio
              </div>
              <h1 className="mt-3 font-display text-4xl leading-tight text-white md:text-5xl">
                AI Enterprise Command Center
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-studio-mist md:text-base">
                A top-view operating floor where each room is a department, every desk is a Digital Employee,
                and cross-enterprise workflow signals remain visible at all times.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              <SignalChip label="Departments" value={String(rooms.length)} />
              <SignalChip label="Digital Employees" value="18" />
              <SignalChip label="Workflow Lines" value={String(workflowLinks.length)} />
              <SignalChip label="Command State" value="Stable" />
            </div>
          </div>
        </motion.header>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_420px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="studio-panel overflow-hidden rounded-[2rem] p-4"
          >
            <div className="mb-4 flex items-center justify-between px-2">
              <div>
                <div className="text-[10px] uppercase tracking-[0.34em] text-studio-mist/65">
                  Office Overview
                </div>
                <div className="mt-1 font-display text-2xl text-white">
                  Enterprise Floor Plan
                </div>
              </div>
              <div className="rounded-full border border-cyan-300/15 bg-cyan-300/10 px-4 py-2 text-xs text-cyan-100">
                Workflow mesh live
              </div>
            </div>

            <div className="studio-grid relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(86,224,255,0.14),transparent_32%),linear-gradient(180deg,#081322,#060d18)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(86,224,255,0.08),transparent_42%)]" />
              <svg
                viewBox="0 0 1000 1000"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#58e1ff" stopOpacity="0.12" />
                    <stop offset="50%" stopColor="#58e1ff" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#f5c35b" stopOpacity="0.18" />
                  </linearGradient>
                </defs>
                {workflowLinks.map((link) => {
                  const path = workflowPath(link, roomMap);
                  const stateColor =
                    link.state === "critical"
                      ? "#ff7882"
                      : link.state === "elevated"
                        ? "#f5c35b"
                        : "#56e0ff";

                  return (
                    <g key={link.id}>
                      <motion.path
                        d={path}
                        fill="none"
                        stroke="url(#flowGradient)"
                        strokeWidth="7"
                        strokeLinecap="round"
                        initial={{ pathLength: 0.2, opacity: 0.16 }}
                        animate={{ pathLength: 1, opacity: 0.58 }}
                        transition={{ duration: 1.4, ease: "easeOut" }}
                      />
                      <motion.path
                        d={path}
                        fill="none"
                        stroke={stateColor}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray="10 16"
                        animate={{ strokeDashoffset: [0, -52] }}
                        transition={{ duration: 3.2, ease: "linear", repeat: Infinity }}
                      />
                    </g>
                  );
                })}
              </svg>

              {rooms.map((room) => (
                <RoomPanel
                  key={room.id}
                  room={room}
                  isSelected={room.id === selectedRoomId}
                  onSelectRoom={(roomId) => {
                    setSelectedRoomId(roomId);
                    setSelectedDeskId(null);
                  }}
                  onSelectDesk={(roomId, deskId) => {
                    setSelectedRoomId(roomId);
                    setSelectedDeskId(deskId);
                  }}
                />
              ))}
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.12 }}
            className="min-h-[720px]"
          >
            <Inspector room={selectedRoom} desk={selectedDesk} />
          </motion.aside>
        </section>
      </div>
    </main>
  );
}
