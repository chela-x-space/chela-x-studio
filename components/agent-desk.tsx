"use client";

import { motion } from "framer-motion";
import type { Desk } from "@/types/studio";

const statusGlow = {
  active: "bg-emerald-300 shadow-[0_0_14px_rgba(74,222,128,0.7)]",
  review: "bg-amber-300 shadow-[0_0_14px_rgba(245,195,91,0.62)]",
  sync: "bg-cyan-300 shadow-[0_0_14px_rgba(86,224,255,0.62)]",
  watch: "bg-rose-400 shadow-[0_0_14px_rgba(251,113,133,0.65)]",
};

export function AgentDesk({
  desk,
  selected,
  onSelect,
}: {
  desk: Desk;
  selected: boolean;
  onSelect: (deskId: string) => void;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.05 }}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(desk.id);
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 text-left"
      style={{ left: `${desk.position.x}%`, top: `${desk.position.y}%` }}
    >
      <div
        className={`relative flex h-11 w-16 items-center justify-center rounded-[14px] border transition ${
          selected
            ? "border-cyan-300/60 bg-cyan-300/10 shadow-[0_0_0_1px_rgba(103,232,249,0.25),0_0_28px_rgba(34,211,238,0.18)]"
            : "border-white/10 bg-slate-950/85"
        }`}
      >
        <div className="absolute left-1 top-1 h-2.5 w-2.5 rounded-full bg-black/40 p-[2px]">
          <motion.span
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className={`block h-full w-full rounded-full ${statusGlow[desk.status]}`}
          />
        </div>
        <div className="absolute top-1.5 h-1 w-7 rounded-full bg-cyan-200/70" />
        <div className="absolute bottom-2 left-1/2 h-5 w-9 -translate-x-1/2 rounded-md border border-white/8 bg-slate-800/90" />
        <div className="absolute -left-2.5 top-3 h-5 w-5 rounded-full border border-white/8 bg-slate-900" />
        <div className="relative z-10 pt-3 font-mono text-[10px] tracking-[0.18em] text-white/90">
          {desk.label}
        </div>
      </div>
    </motion.button>
  );
}
