"use client";

import { motion } from "framer-motion";
import { routeColor } from "@/components/studio-icon";
import type { AnchorSide, Workflow, WorkflowRoute } from "@/types/studio";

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

interface TerminalPoint {
  x: number;
  y: number;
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

function roomRelativePoint(rect: RectMetric, point: TerminalPoint) {
  return {
    x: rect.left + (point.x / 100) * rect.width,
    y: rect.top + (point.y / 100) * rect.height,
  };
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
  workflows,
  routes,
  terminalTargetsByWorkflow,
  roomMetrics,
  coreMetric,
  surface,
  activeWorkflowIds,
  dimmedWorkflowIds,
  onSelectWorkflow,
}: {
  workflows: Workflow[];
  routes: WorkflowRoute[];
  terminalTargetsByWorkflow: Record<string, { from: TerminalPoint | null; to: TerminalPoint | null }>;
  roomMetrics: Record<string, RectMetric>;
  coreMetric: RectMetric | null;
  surface: SurfaceMetric;
  activeWorkflowIds: string[];
  dimmedWorkflowIds: string[];
  onSelectWorkflow: (workflowId: string) => void;
}) {
  return (
    <svg className="absolute inset-0 z-0 h-full w-full" aria-hidden="true">
      {routes.map((route) => {
        const workflow = workflows.find((item) => item.id === route.workflowId);
        const fromRect = roomMetrics[route.fromRoomId];
        const toRect = roomMetrics[route.toRoomId];

        if (!workflow || !fromRect || !toRect || !coreMetric || surface.width === 0 || surface.height === 0) {
          return null;
        }

        const active = activeWorkflowIds.includes(workflow.id);
        const dimmed = dimmedWorkflowIds.includes(workflow.id) && !active;

        if (route.defaultVisibility === "secondary" && !active) {
          return null;
        }

        const start = anchorPoint(fromRect, route.fromSide);
        const end = anchorPoint(toRect, route.toSide);
        const startPort = portPoint(start, route.fromSide);
        const endPort = portPoint(end, route.toSide);
        const sourceDesk = terminalTargetsByWorkflow[workflow.id]?.from
          ? roomRelativePoint(fromRect, terminalTargetsByWorkflow[workflow.id].from as TerminalPoint)
          : start;
        const destinationDesk = terminalTargetsByWorkflow[workflow.id]?.to
          ? roomRelativePoint(toRect, terminalTargetsByWorkflow[workflow.id].to as TerminalPoint)
          : end;
        const sourceHubSide = hubSide(fromRect, coreMetric);
        const targetHubSide = hubSide(toRect, coreMetric);
        const hubCenter = centerPoint(coreMetric);
        const sourceLeg = legPoints(startPort, sourceHubSide, coreMetric);
        const targetLeg = legPoints(endPort, targetHubSide, coreMetric).reverse();
        const path = linePath([
          sourceDesk,
          start,
          startPort,
          ...sourceLeg,
          hubCenter,
          ...targetLeg,
          endPort,
          end,
          destinationDesk,
        ]);
        const color = routeColor(route.colorToken);
        const widthBoost = workflow.state === "critical" ? 0.8 : workflow.state === "elevated" ? 0.35 : 0;
        const coreHaloRadius = active ? 12 : 7.5;

        return (
          <g key={route.id}>
            <path
              d={path}
              fill="none"
              stroke={color}
              strokeOpacity={dimmed ? 0.08 : active ? 0.28 : 0.14}
              strokeWidth={(active ? 3.6 : 2) + widthBoost}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <motion.path
              d={path}
              fill="none"
              stroke={color}
              strokeOpacity={dimmed ? 0.12 : active ? 0.8 : 0.32}
              strokeWidth={(active ? 2.1 : 1.1) + widthBoost * 0.45}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={workflow.state === "critical" ? "7 10" : "9 13"}
              animate={{ strokeDashoffset: [0, -56] }}
              transition={{ duration: active ? 2.8 : 4.8, ease: "linear", repeat: Infinity }}
            />
            {active ? (
              <>
                <circle cx={hubCenter.x} cy={hubCenter.y} r={coreHaloRadius} fill={color} opacity="0.16" />
                <circle cx={hubCenter.x} cy={hubCenter.y} r={coreHaloRadius * 0.52} fill="#ffffff" opacity="0.18" />
                <motion.path
                  d={path}
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity={0.22}
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  animate={{ pathLength: [0.04, 1, 0.04], opacity: [0.12, 0.28, 0.12] }}
                  transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity }}
                />
                <circle r="3.2" fill={color} opacity="0.9">
                  <animateMotion dur="4s" repeatCount="indefinite" path={path} />
                </circle>
                <circle r="2.2" fill="#ffffff" opacity="0.8">
                  <animateMotion dur="2.4s" repeatCount="indefinite" path={path} />
                </circle>
                <circle cx={destinationDesk.x} cy={destinationDesk.y} r="3.4" fill={color} opacity="0.72" />
                <circle cx={sourceDesk.x} cy={sourceDesk.y} r="2.6" fill="#ffffff" opacity="0.55" />
              </>
            ) : null}
            <path
              d={path}
              fill="none"
              stroke="transparent"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="cursor-pointer"
              onClick={() => onSelectWorkflow(workflow.id)}
            />
          </g>
        );
      })}
    </svg>
  );
}
