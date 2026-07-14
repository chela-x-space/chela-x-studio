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
      className="grid h-full grid-cols-1 gap-4 xl:grid-cols-[1.2fr_1fr_1fr_1.1fr]"
    >
      <div className="studio-panel rounded-[2rem] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
          Selected Agent
        </div>
        <div className="mt-3 font-display text-2xl text-white">{activeDesk.name}</div>
        <div className="mt-1 text-sm text-cyan-100">{activeDesk.title}</div>
        <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3 text-sm text-studio-mist">
          {activeDesk.department}
        </div>
      </div>

      <div className="studio-panel rounded-[2rem] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
          Current Task
        </div>
        <div className="mt-3 text-lg text-white">{activeDesk.currentTask}</div>
        <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3 text-sm text-studio-mist">
          Last decision: {activeDesk.lastDecision}
        </div>
      </div>

      <div className="studio-panel rounded-[2rem] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
          Task Queue
        </div>
        <div className="mt-3 space-y-2">
          {activeDesk.queue.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2 text-sm text-white"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="studio-panel rounded-[2rem] p-4">
        <div className="flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
            24-Hour Performance
          </div>
          <div className="text-sm text-white">{activeDesk.successRate}%</div>
        </div>
        <div className="mt-4">
          <MiniBars values={activeDesk.performance24h} />
        </div>
      </div>
    </motion.section>
  );
}
