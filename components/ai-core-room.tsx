"use client";

import { memo } from "react";
import { motion } from "framer-motion";

export const AICoreRoom = memo(function AICoreRoom({
  registerRef,
}: {
  registerRef: (node: HTMLDivElement | null) => void;
}) {
  return (
    <motion.section
      ref={registerRef}
      layout
      className="ai-core-room relative min-h-0 min-w-0 overflow-hidden rounded-[calc(var(--room-radius)+0.2rem)] border border-cyan-300/18"
      style={{ gridArea: "core" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(153,246,228,0.22),transparent_26%),radial-gradient(circle_at_50%_55%,rgba(34,211,238,0.12),transparent_48%),linear-gradient(180deg,rgba(9,19,31,0.96),rgba(3,10,18,0.98))]" />
      <div className="absolute inset-[0.6rem] rounded-[calc(var(--room-radius)-0.1rem)] border border-white/8 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.08),transparent_28%),linear-gradient(180deg,rgba(3,13,23,0.68),rgba(2,9,17,0.86))]" />
      <div className="absolute inset-[1rem] rounded-[calc(var(--room-radius)-0.4rem)] bg-[linear-gradient(180deg,rgba(8,20,31,0.96),rgba(3,10,17,0.96))]" />

      <div className="absolute left-1/2 top-[18%] h-[14%] w-[44%] -translate-x-1/2 rounded-full border border-cyan-200/10 bg-cyan-200/5 blur-sm" />
      <div className="absolute left-1/2 top-1/2 h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/12 bg-[radial-gradient(circle,rgba(13,148,136,0.12),transparent_62%)]" />
      <div className="absolute left-1/2 top-1/2 h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20 bg-[radial-gradient(circle,rgba(103,232,249,0.18),rgba(8,26,37,0.08)_58%,transparent_70%)] shadow-[0_0_45px_rgba(34,211,238,0.18)]" />
      <div className="absolute left-1/2 top-1/2 h-[18%] w-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(165,243,252,0.88),rgba(34,211,238,0.45)_42%,rgba(6,14,24,0.18)_70%,transparent_75%)] shadow-[0_0_28px_rgba(125,211,252,0.46)]" />

      <div className="absolute inset-x-[16%] top-[22%] h-px bg-gradient-to-r from-transparent via-cyan-200/28 to-transparent" />
      <div className="absolute inset-x-[14%] bottom-[25%] h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className="absolute inset-y-[17%] left-[24%] w-px bg-gradient-to-b from-transparent via-cyan-200/18 to-transparent" />
      <div className="absolute inset-y-[17%] right-[24%] w-px bg-gradient-to-b from-transparent via-cyan-200/18 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-between p-[clamp(0.9rem,0.95vw,1.1rem)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-[0.62rem] uppercase tracking-[0.34em] text-cyan-100/62">Central Room</div>
            <div className="mt-2 font-display text-[clamp(1rem,1vw,1.28rem)] text-white">CHELA-X Core</div>
            <div className="mt-1 text-[0.72rem] uppercase tracking-[0.22em] text-studio-mist/82">
              Enterprise AI Core
            </div>
          </div>
          <div className="rounded-full border border-emerald-300/18 bg-emerald-300/10 px-3 py-1 text-[0.68rem] uppercase tracking-[0.2em] text-emerald-100">
            online
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-studio-mist/80">
          <div className="rounded-2xl border border-white/8 bg-black/18 px-3 py-2">Decision Bus</div>
          <div className="rounded-2xl border border-white/8 bg-black/18 px-3 py-2">Workflow Spine</div>
          <div className="rounded-2xl border border-white/8 bg-black/18 px-3 py-2">Signal Routing</div>
          <div className="rounded-2xl border border-white/8 bg-black/18 px-3 py-2">Command Memory</div>
        </div>
      </div>
    </motion.section>
  );
});
