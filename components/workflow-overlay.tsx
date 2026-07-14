"use client";

import { motion } from "framer-motion";
import { routeColor } from "@/components/studio-icon";
import type { AnchorSide, WorkflowLink } from "@/types/studio";

interface RectMetric {
  left: number;
  top: number;
  width: number;
  height: number;
}

function anchorPoint(rect: RectMetric, side: AnchorSide) {
  if (side === "top") {
    return { x: rect.left + rect.width / 2, y: rect.top };
  }
  if (side === "right") {
    return { x: rect.left + rect.width, y: rect.top + rect.height / 2 };
  }
  if (side === "bottom") {
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height };
  }
  return { x: rect.left, y: rect.top + rect.height / 2 };
}

function linePath(points: Array<{ x: number; y: number }>) {
  if (points.length === 0) {
    return "";
  }

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let index = 1; index < points.length; index += 1) {
    path += ` L ${points[index].x} ${points[index].y}`;
  }

  return path;
}

export function WorkflowOverlay({
  links,
  roomMetrics,
  selectedRoomId,
}: {
  links: WorkflowLink[];
  roomMetrics: Record<string, RectMetric>;
  selectedRoomId: string | null;
}) {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      {links.map((link) => {
        const fromRect = roomMetrics[link.from];
        const toRect = roomMetrics[link.to];

        if (!fromRect || !toRect) {
          return null;
        }

        const start = anchorPoint(fromRect, link.fromSide);
        const end = anchorPoint(toRect, link.toSide);
        const routePoints = link.waypoints ?? [];
        const points = [
          start,
          ...routePoints,
          end,
        ];
        const path = linePath(points);
        const active = selectedRoomId === null || link.from === selectedRoomId || link.to === selectedRoomId;
        const color = routeColor(link.category);

        return (
          <g key={link.id}>
            <path
              d={path}
              fill="none"
              stroke={color}
              strokeOpacity={active ? 0.45 : 0.12}
              strokeWidth={active ? 5 : 3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              d={path}
              fill="none"
              stroke={color}
              strokeOpacity={active ? 0.9 : 0.3}
              strokeWidth={active ? 2.6 : 1.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10 14"
              animate={{ strokeDashoffset: [0, -72] }}
              transition={{ duration: active ? 2.8 : 4.4, ease: "linear", repeat: Infinity }}
            />
            {active ? (
              <circle r="4" fill={color}>
                <animateMotion dur="4s" repeatCount="indefinite" path={path} />
              </circle>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
