"use client";

import { motion } from "framer-motion";
import { AgentDesk } from "@/components/agent-desk";
import type { Room } from "@/types/studio";

export function OfficeRoom({
  room,
  selected,
  selectedDeskId,
  onSelectRoom,
  onSelectDesk,
  registerRef,
}: {
  room: Room;
  selected: boolean;
  selectedDeskId: string | null;
  onSelectRoom: (roomId: string) => void;
  onSelectDesk: (roomId: string, deskId: string) => void;
  registerRef: (roomId: string, node: HTMLDivElement | null) => void;
}) {
  return (
    <motion.div
      ref={(node) => registerRef(room.id, node)}
      layout
      onClick={() => onSelectRoom(room.id)}
      whileHover={{ scale: 1.01 }}
      className={`office-room relative min-h-0 cursor-pointer overflow-hidden rounded-[28px] border ${room.wallTint} ${
        selected
          ? "ring-1 ring-cyan-300/55 shadow-[0_0_0_1px_rgba(103,232,249,0.18),0_0_38px_rgba(34,211,238,0.18)]"
          : ""
      }`}
      style={{ gridArea: room.gridArea }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${room.glow}`} />
      <div className={`absolute inset-[10px] rounded-[22px] bg-gradient-to-br ${room.floorTint}`} />
      <div className="absolute inset-[10px] rounded-[22px] border border-white/6 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_32%)]" />

      <div className="absolute inset-x-4 top-3 z-10 flex items-start justify-between gap-3 xl:inset-x-5 xl:top-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.32em] text-studio-mist/60">
            {room.shortLabel}
          </div>
          <div className="mt-1.5 font-display text-base text-white xl:text-lg 2xl:text-xl">
            {room.name}
          </div>
          <div className="mt-1.5 max-w-[24ch] text-[11px] leading-4 text-studio-mist xl:text-xs xl:leading-5">
            {room.activityState}
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-black/20 px-2.5 py-2 text-right xl:px-3">
          <div className="text-[10px] uppercase tracking-[0.26em] text-studio-mist/60">Health</div>
          <div className="mt-1 text-sm font-semibold text-white">{room.health}</div>
          <div className="mt-1 text-[10px] text-studio-mist xl:text-[11px]">
            {room.activeAgents} agents
          </div>
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-3 z-10 flex items-center justify-between rounded-2xl border border-white/8 bg-black/20 px-3 py-2 text-[10px] text-studio-mist xl:inset-x-5 xl:bottom-4 xl:text-[11px]">
        <span>{room.activeTasks} active tasks</span>
        <span>{room.statusTone}</span>
      </div>

      <div className="absolute inset-x-5 bottom-14 top-20 rounded-[20px] border border-dashed border-white/6 xl:inset-x-6 xl:bottom-16 xl:top-24">
        <div className="absolute left-[10%] top-[12%] h-[76%] w-[80%] rounded-[18px] border border-white/5 bg-black/10" />
        {room.desks.map((desk) => (
          <AgentDesk
            key={desk.id}
            desk={desk}
            selected={selectedDeskId === desk.id}
            onSelect={(deskId) => onSelectDesk(room.id, deskId)}
          />
        ))}
      </div>
    </motion.div>
  );
}
