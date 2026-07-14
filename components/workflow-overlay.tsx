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

interface SurfaceMetric {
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

function portPoint(point: { x: number; y: number }, side: AnchorSide) {
  const offset = 18;

  if (side === "top") {
    return { x: point.x, y: point.y - offset };
  }
  if (side === "right") {
    return { x: point.x + offset, y: point.y };
  }
  if (side === "bottom") {
    return { x: point.x, y: point.y + offset };
  }
  return { x: point.x - offset, y: point.y };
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
  surface,
  selectedRoomId,
}: {
  links: WorkflowLink[];
  roomMetrics: Record<string, RectMetric>;
  surface: SurfaceMetric;
  selectedRoomId: string | null;
}) {
  return (
    <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden="true">
      {links.map((link) => {
        const fromRect = roomMetrics[link.from];
        const toRect = roomMetrics[link.to];

        if (!fromRect || !toRect || surface.width === 0 || surface.height === 0) {
          return null;
        }

        const selected = selectedRoomId !== null && (link.from === selectedRoomId || link.to === selectedRoomId);

        if (link.visibility === "secondary" && !selected) {
          return null;
        }

        const start = anchorPoint(fromRect, link.fromSide);
        const end = anchorPoint(toRect, link.toSide);
        const startPort = portPoint(start, link.fromSide);
        const endPort = portPoint(end, link.toSide);
        const routePoints = (link.waypoints ?? []).map((point) => ({
          x: (point.x / 100) * surface.width,
          y: (point.y / 100) * surface.height,
        }));
        const path = linePath([start, startPort, ...routePoints, endPort, end]);
        const color = routeColor(link.category);
        const muted = !selected;

        return (
          <g key={link.id}>
            <path
              d={path}
              fill="none"
              stroke={color}
              strokeOpacity={muted ? 0.1 : 0.24}
              strokeWidth={muted ? 2 : 3.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              d={path}
              fill="none"
              stroke={color}
              strokeOpacity={muted ? 0.22 : 0.72}
              strokeWidth={muted ? 1.1 : 2.1}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="9 13"
              animate={{ strokeDashoffset: [0, -56] }}
              transition={{ duration: selected ? 2.8 : 4.8, ease: "linear", repeat: Infinity }}
            />
            {selected ? (
              <circle r="3.2" fill={color} opacity="0.9">
                <animateMotion dur="4s" repeatCount="indefinite" path={path} />
              </circle>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
