import { motion } from "framer-motion";
import type { Desk, Room } from "@/types/studio";

function MiniBars({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);

  return (
    <div className="flex h-20 items-end gap-2">
      {values.map((value, index) => (
        <div
          key={`${value}-${index}`}
          className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-400/75 to-cyan-200"
          style={{ height: `${(value / max) * 100}%` }}
        />
      ))}
    </div>
  );
}

export function BottomOperationsPanel({
  room,
  desk,
}: {
  room: Room;
  desk: Desk | null;
}) {
  const activeDesk = desk ?? room.desks[0];

  return (
    <motion.section
      key={activeDesk.id}
      initial={{ opacity: 0.72, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className="grid h-full min-w-0 grid-cols-1 gap-3 xl:grid-cols-[1.1fr_1.25fr_1fr_0.95fr]"
    >
      <div className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
          Selected Agent
        </div>
        <div className="mt-2 truncate font-display text-[clamp(0.95rem,0.95vw,1.2rem)] text-white" title={activeDesk.name}>
          {activeDesk.name}
        </div>
        <div className="mt-1 truncate text-sm text-cyan-100" title={activeDesk.title}>{activeDesk.title}</div>
        <div className="mt-3 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2.5 text-sm text-studio-mist">
          {activeDesk.department}
        </div>
      </div>

      <div className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
          Current Task
        </div>
        <div className="mt-2 text-[clamp(0.88rem,0.85vw,1rem)] text-white">{activeDesk.currentTask}</div>
        <div className="mt-3 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2.5 text-sm text-studio-mist">
          Last decision: {activeDesk.lastDecision}
        </div>
      </div>

      <div className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
          Task Queue
        </div>
        <div className="mt-2 space-y-2">
          {activeDesk.queue.slice(0, 3).map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2 text-sm text-white"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
        <div className="flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
            24-Hour Performance
          </div>
          <div className="text-sm text-white">{activeDesk.successRate}%</div>
        </div>
        <div className="mt-3">
          <MiniBars values={activeDesk.performance24h} />
        </div>
      </div>
    </motion.section>
  );
}
