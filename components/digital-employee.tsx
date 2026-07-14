"use client";

import { memo, useId } from "react";
import { motion } from "framer-motion";
import type { DepartmentVariant, DigitalEmployeeState } from "@/types/studio";

const accentMap: Record<DepartmentVariant, string> = {
  executive: "#7dd3fc",
  strategy: "#c4b5fd",
  news: "#67e8f9",
  "ai-lab": "#f0abfc",
  image: "#60a5fa",
  video: "#f472b6",
  content: "#38bdf8",
  data: "#93c5fd",
  audit: "#fbbf24",
  revenue: "#4ade80",
};

const lightMap: Record<DigitalEmployeeState, string> = {
  running: "#4ade80",
  idle: "#7dd3fc",
  thinking: "#c084fc",
  warning: "#f59e0b",
  error: "#fb7185",
  offline: "#475569",
};

function Accessory({
  variant,
  accent,
}: {
  variant: DepartmentVariant;
  accent: string;
}) {
  switch (variant) {
    case "executive":
      return (
        <>
          <path d="M17 14h14" stroke={accent} strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
          <path d="M24 29h8l-4 4Z" fill={accent} opacity="0.95" />
          <circle cx="31" cy="30.5" r="1.4" fill="#dbeafe" opacity="0.9" />
        </>
      );
    case "strategy":
      return (
        <>
          <path d="M15 30h8l2-4 2 4h8l-5 2-1 5-4-3-4 3-1-5Z" fill={accent} opacity="0.92" />
          <path d="M16 16h16" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="1.6 3" />
        </>
      );
    case "news":
      return (
        <>
          <rect x="14" y="28" width="20" height="8" rx="4" fill={accent} opacity="0.92" />
          <circle cx="18" cy="32" r="1.2" fill="#04111d" />
          <path d="M14.5 18.5c2.5-4.2 6.5-6.4 11.8-6.4" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
        </>
      );
    case "ai-lab":
      return (
        <>
          <circle cx="18" cy="18" r="2.2" fill={accent} opacity="0.88" />
          <circle cx="30" cy="18" r="2.2" fill={accent} opacity="0.88" />
          <path d="M18 18h12" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24 29v8" stroke={accent} strokeWidth="1.4" strokeLinecap="round" opacity="0.72" />
        </>
      );
    case "image":
      return (
        <>
          <rect x="15" y="28" width="18" height="6" rx="3" fill={accent} opacity="0.92" />
          <path d="M31.5 16.5 34 13" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case "video":
      return (
        <>
          <path d="M17 27.5 31 32l-14 4.5Z" fill={accent} opacity="0.92" />
          <rect x="30" y="14" width="6" height="4" rx="1.2" fill={accent} opacity="0.75" />
        </>
      );
    case "content":
      return (
        <>
          <path d="M18 27h12l-2 7H20Z" fill={accent} opacity="0.92" />
          <path d="M30.5 16.5h4" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M30.5 19.5h4" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case "data":
      return (
        <>
          <rect x="16" y="26.5" width="16" height="4.5" rx="2.25" fill={accent} opacity="0.92" />
          <rect x="16" y="31.8" width="16" height="4.5" rx="2.25" fill={accent} opacity="0.68" />
        </>
      );
    case "audit":
      return <path d="M24 26.5 15.5 30v4.5c0 3.2 2.6 5.8 8.5 7 5.9-1.2 8.5-3.8 8.5-7V30Z" fill={accent} opacity="0.88" />;
    case "revenue":
      return <path d="M24 25.5v12M19.5 29c0-1.6 1.7-2.8 4.5-2.8s4.5 1.2 4.5 2.8-1.7 2.8-4.5 2.8-4.5 1.2-4.5 2.8 1.7 2.8 4.5 2.8 4.5 1.2 4.5 2.8" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />;
  }
}

export const DigitalEmployee = memo(function DigitalEmployee({
  variant,
  state,
  selected,
  className = "h-9 w-9",
}: {
  variant: DepartmentVariant;
  state: DigitalEmployeeState;
  selected: boolean;
  className?: string;
}) {
  const glowId = useId().replace(/:/g, "");
  const accent = accentMap[variant];
  const light = lightMap[state];
  const dimmed = state === "offline";
  const eyeOpacity = dimmed ? 0.35 : 1;
  const mouthColor = dimmed ? "#64748b" : "#dbeafe";

  return (
    <motion.svg
      viewBox="0 0 48 48"
      className={className}
      animate={selected ? { y: [-0.4, -1.7, -0.4], scale: [1, 1.012, 1] } : { y: [0, -0.8, 0], scale: [1, 1.008, 1] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      <defs>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="2.3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {selected ? (
        <circle cx="24" cy="22" r="18" fill={accent} opacity="0.13" filter={`url(#${glowId})`} />
      ) : null}
      <motion.circle
        cx="40"
        cy="9"
        r="3.2"
        fill={light}
        filter={`url(#${glowId})`}
        animate={
          state === "running"
            ? { opacity: [0.45, 1, 0.45] }
            : state === "thinking"
              ? { opacity: [0.28, 0.9, 0.28] }
              : { opacity: dimmed ? 0.35 : 0.88 }
        }
        transition={{ duration: state === "thinking" ? 1.1 : 1.8, repeat: Infinity, ease: "easeInOut" }}
      />

      <rect x="10" y="10" width="28" height="24" rx="10" fill="#102133" stroke={selected ? accent : "#38526f"} strokeWidth="1.6" />
      <rect x="13.2" y="12.6" width="21.6" height="3" rx="1.5" fill={accent} fillOpacity="0.16" />
      <rect x="14" y="14" width="20" height="12" rx="5.5" fill="#07131f" stroke={accent} strokeOpacity="0.45" />
      <rect x="20.5" y="34" width="7" height="4" rx="2" fill="#1d3148" />
      <path d="M18 39h12" stroke="#1d3148" strokeWidth="3" strokeLinecap="round" />
      <path d="M15 38.5 12.5 42" stroke="#334155" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M33 38.5 35.5 42" stroke="#334155" strokeWidth="2.1" strokeLinecap="round" />

      <motion.g
        animate={{ scaleY: [1, 1, 1, 0.16, 1, 1, 1, 1, 0.24, 1] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", times: [0, 0.16, 0.32, 0.35, 0.39, 0.7, 0.82, 0.9, 0.93, 1] }}
        style={{ originX: "50%", originY: "42%" }}
      >
        <motion.circle
          cx="20"
          cy="20"
          r={state === "running" ? 2.2 : 2}
          fill="#e0f2fe"
          fillOpacity={eyeOpacity}
          animate={state === "running" ? { scale: [1, 1.12, 1] } : state === "thinking" ? { x: [0, -0.4, 0.4, 0] } : { scale: 1 }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <motion.circle
          cx="28"
          cy="20"
          r={state === "running" ? 2.2 : 2}
          fill="#e0f2fe"
          fillOpacity={eyeOpacity}
          animate={state === "running" ? { scale: [1, 1.12, 1] } : state === "thinking" ? { x: [0, 0.4, -0.4, 0] } : { scale: 1 }}
          transition={{ duration: 1.6, repeat: Infinity, delay: 0.08 }}
        />
      </motion.g>

      {state === "warning" ? (
        <path d="M19 24c1.5-1 3-1.5 5-1.5s3.5.5 5 1.5" stroke={mouthColor} strokeWidth="1.8" strokeLinecap="round" />
      ) : state === "error" ? (
        <path d="M19 25.2c1.5-1 3-1.4 5-1.4s3.5.4 5 1.4" stroke={mouthColor} strokeWidth="1.8" strokeLinecap="round" />
      ) : state === "thinking" ? (
        <>
          <path d="M18.5 24.5h7" stroke={mouthColor} strokeWidth="1.8" strokeLinecap="round" />
          <motion.circle
            cx="31"
            cy="24"
            r="2.7"
            fill="none"
            stroke="#c084fc"
            strokeWidth="1.4"
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <path d="M31 22.7v1.8l1.2.8" stroke="#c084fc" strokeWidth="1.4" strokeLinecap="round" />
        </>
      ) : state === "offline" ? (
        <path d="M18.5 24.5h11" stroke={mouthColor} strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M18.5 24.5c1.4 1 3.1 1.5 5.5 1.5s4.1-.5 5.5-1.5" stroke={mouthColor} strokeWidth="1.8" strokeLinecap="round" />
      )}

      <Accessory variant={variant} accent={accent} />
    </motion.svg>
  );
});
