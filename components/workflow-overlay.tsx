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

function centerPoint(rect: RectMetric) {
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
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

function hubSide(rect: RectMetric, hub: RectMetric): AnchorSide {
  const roomCenter = centerPoint(rect);
  const hubCenter = centerPoint(hub);
  const deltaX = roomCenter.x - hubCenter.x;
  const deltaY = roomCenter.y - hubCenter.y;

  if (Math.abs(deltaX) > Math.abs(deltaY)) {
    return deltaX < 0 ? "right" : "left";
  }

  return deltaY < 0 ? "bottom" : "top";
}

function laneCoordinates(hub: RectMetric) {
  return {
    north: hub.top - 26,
    south: hub.top + hub.height + 26,
    west: hub.left - 26,
    east: hub.left + hub.width + 26,
  };
}

function legPoints(point: { x: number; y: number }, side: AnchorSide, hub: RectMetric) {
  const lanes = laneCoordinates(hub);
  const hubCenter = centerPoint(hub);

  if (side === "left") {
    return [
      { x: lanes.west, y: point.y },
      { x: lanes.west, y: hubCenter.y },
      { x: hub.left, y: hubCenter.y },
    ];
  }

  if (side === "right") {
    return [
      { x: lanes.east, y: point.y },
      { x: lanes.east, y: hubCenter.y },
      { x: hub.left + hub.width, y: hubCenter.y },
    ];
  }

  if (side === "top") {
    return [
      { x: point.x, y: lanes.north },
      { x: hubCenter.x, y: lanes.north },
      { x: hubCenter.x, y: hub.top },
    ];
  }

  return [
    { x: point.x, y: lanes.south },
    { x: hubCenter.x, y: lanes.south },
    { x: hubCenter.x, y: hub.top + hub.height },
  ];
}

export function WorkflowOverlay({
  links,
  roomMetrics,
  coreMetric,
  surface,
  selectedRoomId,
}: {
  links: WorkflowLink[];
  roomMetrics: Record<string, RectMetric>;
  coreMetric: RectMetric | null;
  surface: SurfaceMetric;
  selectedRoomId: string | null;
}) {
  return (
    <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden="true">
      {links.map((link) => {
        const fromRect = roomMetrics[link.from];
        const toRect = roomMetrics[link.to];

        if (!fromRect || !toRect || !coreMetric || surface.width === 0 || surface.height === 0) {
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
        const sourceHubSide = hubSide(fromRect, coreMetric);
        const targetHubSide = hubSide(toRect, coreMetric);
        const hubCenter = centerPoint(coreMetric);
        const sourceLeg = legPoints(startPort, sourceHubSide, coreMetric);
        const targetLeg = legPoints(endPort, targetHubSide, coreMetric).reverse();
        const path = linePath([start, startPort, ...sourceLeg, hubCenter, ...targetLeg, endPort, end]);
        const color = routeColor(link.category);
        const muted = !selected;
        const widthBoost = link.state === "critical" ? 0.8 : link.state === "elevated" ? 0.35 : 0;

        return (
          <g key={link.id}>
            <path
              d={path}
              fill="none"
              stroke={color}
              strokeOpacity={muted ? 0.1 : 0.26}
              strokeWidth={(muted ? 2 : 3.6) + widthBoost}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              d={path}
              fill="none"
              stroke={color}
              strokeOpacity={muted ? 0.2 : 0.78}
              strokeWidth={(muted ? 1.1 : 2.1) + widthBoost * 0.45}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={link.state === "critical" ? "7 10" : "9 13"}
              animate={{ strokeDashoffset: [0, -56] }}
              transition={{ duration: selected ? 2.8 : 4.8, ease: "linear", repeat: Infinity }}
            />
            <motion.path
              d={path}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={selected ? 0.22 : 0}
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ pathLength: [0.04, 1, 0.04], opacity: selected ? [0.12, 0.28, 0.12] : 0 }}
              transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity }}
            />
            {selected ? (
              <>
                <circle r="3.2" fill={color} opacity="0.9">
                  <animateMotion dur="4s" repeatCount="indefinite" path={path} />
                </circle>
                <circle r="2.2" fill="#ffffff" opacity="0.8">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path={path} />
                </circle>
              </>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
