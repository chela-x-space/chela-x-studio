import { motion } from "framer-motion";
import type { Desk, Room } from "@/types/studio";

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3">
      <div className="text-[10px] uppercase tracking-[0.26em] text-studio-mist/60">{label}</div>
      <div className="mt-2 text-sm text-white">{value}</div>
    </div>
  );
}

export function AgentInspector({
  room,
  desk,
}: {
  room: Room;
  desk: Desk | null;
}) {
  if (!desk) {
    return (
      <motion.div
        key={room.id}
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="rounded-[1.7rem] border border-white/8 bg-white/[0.04] p-4"
      >
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
          Department Inspector
        </div>
        <div className="mt-3 font-display text-2xl text-white">{room.name}</div>
        <p className="mt-3 text-sm leading-6 text-studio-mist">{room.inspectorSummary}</p>
        <div className="mt-4 space-y-2">
          {room.taskList.map((task) => (
            <div
              key={task}
              className="rounded-2xl border border-white/6 bg-black/20 px-3 py-2 text-sm text-white/90"
            >
              {task}
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={desk.id}
      initial={{ opacity: 0.65, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="rounded-[1.7rem] border border-cyan-300/14 bg-cyan-300/[0.04] p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
            Selected Agent
          </div>
          <div className="mt-3 font-display text-2xl text-white">{desk.name}</div>
          <div className="mt-1 text-sm text-cyan-100">{desk.title}</div>
        </div>
        <div className="rounded-2xl border border-white/8 bg-black/20 px-3 py-2 text-right">
          <div className="text-[10px] uppercase tracking-[0.24em] text-studio-mist/60">Dept</div>
          <div className="mt-1 text-sm text-white">{desk.department}</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Metric label="Model" value={desk.model} />
        <Metric label="Current Task" value={desk.currentTask} />
        <Metric label="Lifecycle" value={desk.lifecycleState} />
        <Metric label="Health" value={desk.health} />
        <Metric label="Success Rate" value={`${desk.successRate}%`} />
        <Metric label="Queue Depth" value={String(desk.queueDepth)} />
        <Metric label="Last Decision" value={desk.lastDecision} />
        <Metric label="Delegation" value={desk.delegationTarget} />
      </div>
    </motion.div>
  );
}
