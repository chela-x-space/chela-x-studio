"use client";

import { motion } from "framer-motion";
import { AgentDesk } from "@/components/agent-desk";
import type { DepartmentVariant, Desk, Room } from "@/types/studio";

const roomVariantMap: Record<Room["id"], DepartmentVariant> = {
  "ceo-office": "executive",
  "strategy-room": "strategy",
  "news-room": "news",
  "ai-lab": "ai-lab",
  "image-studio": "image",
  "video-studio": "video",
  "content-studio": "content",
  "data-center": "data",
  "audit-compliance": "audit",
  "revenue-center": "revenue",
};

function visibleDesks(desks: Desk[], selectedDeskId: string | null, limit: number) {
  const initial = desks.slice(0, limit);

  if (!selectedDeskId || initial.some((desk) => desk.id === selectedDeskId)) {
    return initial;
  }

  const selectedDesk = desks.find((desk) => desk.id === selectedDeskId);

  if (!selectedDesk || initial.length === 0) {
    return initial;
  }

  return [...initial.slice(0, limit - 1), selectedDesk];
}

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
  const wideRoom = room.gridArea === "audit" || room.gridArea === "revenue";
  const limit = wideRoom ? 4 : 2;
  const desks = visibleDesks(room.desks, selectedDeskId, limit);
  const hiddenCount = Math.max(room.desks.length - desks.length, 0);
  const variant = roomVariantMap[room.id];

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
      className={`office-room relative flex min-h-0 min-w-0 cursor-pointer flex-col rounded-[var(--room-radius)] border ${room.wallTint} bg-[rgba(5,13,22,0.6)] p-[var(--room-pad)] transition focus-within:ring-2 focus-within:ring-cyan-300/60 ${
        selected
          ? "ring-1 ring-cyan-300/55 shadow-[0_0_0_1px_rgba(103,232,249,0.18),0_0_32px_rgba(34,211,238,0.14)]"
          : ""
      }`}
      style={{ gridArea: room.gridArea }}
    >
      <div className={`absolute inset-0 rounded-[var(--room-radius)] bg-gradient-to-br ${room.glow}`} />
      <div className={`absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] bg-gradient-to-br ${room.floorTint}`} />
      <div className="absolute inset-[var(--room-inner-pad)] rounded-[calc(var(--room-radius)-0.35rem)] border border-white/6 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_34%)]" />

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
            <div
              className="mt-1 line-clamp-1 max-w-[26ch] text-[clamp(0.68rem,0.62vw,0.82rem)] leading-4 text-studio-mist"
              title={room.activityState}
            >
              {room.activityState}
            </div>
          </div>

          <div className="shrink-0 rounded-[1rem] border border-white/8 bg-black/20 px-2.5 py-2 text-right">
            <div className="text-[clamp(0.58rem,0.5vw,0.7rem)] uppercase tracking-[0.24em] text-studio-mist/60">
              Health
            </div>
            <div className="mt-1 text-[clamp(0.86rem,0.8vw,1rem)] font-semibold text-white">
              {room.health}
            </div>
            <div className="mt-1 whitespace-nowrap text-[clamp(0.62rem,0.56vw,0.74rem)] text-studio-mist">
              {room.activeAgents} agents
            </div>
          </div>
        </div>

        <div className="mt-3 flex min-h-0 flex-1 flex-col rounded-[1.2rem] border border-white/7 bg-black/[0.16] p-2.5">
          <div className={`grid min-h-0 flex-1 gap-2 ${wideRoom ? "grid-cols-2 grid-rows-2" : "grid-cols-2"}`}>
            {desks.map((desk) => (
              <AgentDesk
                key={desk.id}
                desk={desk}
                variant={variant}
                selected={selectedDeskId === desk.id}
                onSelect={(deskId) => onSelectDesk(room.id, deskId)}
              />
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between gap-2 text-[clamp(0.62rem,0.55vw,0.74rem)] text-studio-mist/78">
            <span className="truncate">{selected ? "Department selected" : "Click room or desk to inspect"}</span>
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
}
