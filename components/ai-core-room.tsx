"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import type { EnterpriseCore } from "@/types/studio";

function coreGlow(core: EnterpriseCore) {
  switch (core.lifecycle) {
    case "offline":
      return "shadow-[0_0_28px_rgba(71,85,105,0.22)]";
    case "degraded":
      return "shadow-[0_0_34px_rgba(251,113,133,0.18)]";
    case "warning":
      return "shadow-[0_0_38px_rgba(251,191,36,0.2)]";
    case "busy":
      return "shadow-[0_0_48px_rgba(34,211,238,0.22)]";
    case "online":
      return "shadow-[0_0_32px_rgba(74,222,128,0.16)]";
  }
}

export const AICoreRoom = memo(function AICoreRoom({
  core,
  selected,
  registerRef,
  onSelect,
}: {
  core: EnterpriseCore;
  selected: boolean;
  registerRef: (node: HTMLDivElement | null) => void;
  onSelect: () => void;
}) {
  return (
    <motion.section
      ref={registerRef}
      layout
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className={`ai-core-room relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-[calc(var(--room-radius)+0.2rem)] border border-cyan-300/18 ${coreGlow(core)} ${
        selected ? "ring-1 ring-cyan-300/55 shadow-[0_0_0_1px_rgba(103,232,249,0.18),0_0_58px_rgba(34,211,238,0.28)]" : ""
      }`}
      style={{ gridArea: "core" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(153,246,228,0.22),transparent_26%),radial-gradient(circle_at_50%_55%,rgba(34,211,238,0.12),transparent_48%),linear-gradient(180deg,rgba(9,19,31,0.96),rgba(3,10,18,0.98))]" />
      <div className="absolute inset-[0.6rem] rounded-[calc(var(--room-radius)-0.1rem)] border border-white/8 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.08),transparent_28%),linear-gradient(180deg,rgba(3,13,23,0.68),rgba(2,9,17,0.86))]" />
      <div className="absolute inset-[1rem] rounded-[calc(var(--room-radius)-0.4rem)] bg-[linear-gradient(180deg,rgba(8,20,31,0.96),rgba(3,10,17,0.96))]" />
      <div className="absolute inset-[1.1rem] rounded-[calc(var(--room-radius)-0.5rem)] bg-[radial-gradient(circle_at_50%_85%,rgba(255,255,255,0.12),transparent_26%)] opacity-70" />
      <div className="absolute bottom-[10%] left-1/2 h-[14%] w-[56%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(103,232,249,0.12),transparent_72%)] blur-md" />

      <div className="absolute left-1/2 top-[18%] h-[14%] w-[44%] -translate-x-1/2 rounded-full border border-cyan-200/10 bg-cyan-200/5 blur-sm" />
      <div className="absolute left-1/2 top-1/2 h-[64%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.1),transparent_66%)] blur-[18px]" />
      <div className="absolute inset-x-[16%] top-[22%] h-px bg-gradient-to-r from-transparent via-cyan-200/28 to-transparent" />
      <div className="absolute inset-x-[14%] bottom-[25%] h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className="absolute inset-y-[17%] left-[24%] w-px bg-gradient-to-b from-transparent via-cyan-200/18 to-transparent" />
      <div className="absolute inset-y-[17%] right-[24%] w-px bg-gradient-to-b from-transparent via-cyan-200/18 to-transparent" />
      <div className="absolute left-[14%] top-[46%] h-px w-[14%] bg-gradient-to-r from-transparent via-cyan-200/24 to-transparent" />
      <div className="absolute right-[14%] top-[46%] h-px w-[14%] bg-gradient-to-r from-transparent via-cyan-200/24 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-between p-[clamp(0.9rem,0.95vw,1.1rem)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[0.62rem] uppercase tracking-[0.34em] text-cyan-100/62">Central Entity</div>
            <div className="mt-2 font-display text-[clamp(1rem,1vw,1.28rem)] text-white">{core.name}</div>
            <div className="mt-1 text-[0.72rem] uppercase tracking-[0.22em] text-studio-mist/82">
              Simulated Enterprise AI Core
            </div>
          </div>
          <div className="rounded-full border border-emerald-300/18 bg-emerald-300/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.2em] text-emerald-100">
            {core.lifecycle}
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center py-2">
          <div className="core-reactor-stage" aria-hidden="true">
            <div className="core-reactor-ring ring-outer" />
            <div className="core-reactor-ring ring-middle" />
            <div className="core-reactor-ring ring-inner ring-ghost" />
            <motion.div
              className="core-reactor-ring ring-inner"
              animate={{ opacity: [0.72, 1, 0.72], scale: [0.985, 1.015, 0.985] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="core-reactor-energy-field"
              animate={{ opacity: [0.72, 0.96, 0.72], scale: [0.97, 1.03, 0.97] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="core-reactor-orb"
              animate={{ scale: [1, 1.08, 1], opacity: [0.9, 1, 0.9] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[0.66rem] uppercase tracking-[0.18em] text-studio-mist/80">
          <motion.div className="rounded-2xl border border-white/8 bg-black/18 px-3 py-2" animate={{ opacity: [0.84, 1, 0.84] }} transition={{ duration: 2.4, repeat: Infinity }}>
            Load {core.load}
          </motion.div>
          <motion.div className="rounded-2xl border border-white/8 bg-black/18 px-3 py-2" animate={{ opacity: [0.84, 1, 0.84] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}>
            Queue {core.queueDepth}
          </motion.div>
          <div className="rounded-2xl border border-white/8 bg-black/18 px-3 py-2">{core.eventThroughput}</div>
          <div className="rounded-2xl border border-white/8 bg-black/18 px-3 py-2">{core.decisionTraffic}</div>
        </div>
      </div>
    </motion.section>
  );
});
