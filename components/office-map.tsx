"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AICoreRoom } from "@/components/ai-core-room";
import { OfficeRoom } from "@/components/office-room";
import { WorkflowOverlay } from "@/components/workflow-overlay";
import type { DigitalEmployee, EnterpriseCore, Room, Workflow, WorkflowRoute, Workstation } from "@/types/studio";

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

interface WorkflowTerminalTarget {
  from: { x: number; y: number } | null;
  to: { x: number; y: number } | null;
}

export function OfficeMap({
  core,
  rooms,
  workflows,
  routes,
  workstationsByRoom,
  employeesById,
  selectedRoomIds,
  relatedRoomIds,
  selectedWorkstationId,
  selectedEmployeeId,
  relatedEmployeeIds,
  activeWorkflowIds,
  dimmedWorkflowIds,
  coreSelected,
  onSelectRoom,
  onSelectWorkstation,
  onSelectEmployee,
  onSelectWorkflow,
  onSelectCore,
}: {
  core: EnterpriseCore;
  rooms: Room[];
  workflows: Workflow[];
  routes: WorkflowRoute[];
  workstationsByRoom: Map<string, Workstation[]>;
  employeesById: Map<string, DigitalEmployee>;
  selectedRoomIds: string[];
  relatedRoomIds: string[];
  selectedWorkstationId: string | null;
  selectedEmployeeId: string | null;
  relatedEmployeeIds: string[];
  activeWorkflowIds: string[];
  dimmedWorkflowIds: string[];
  coreSelected: boolean;
  onSelectRoom: (roomId: string) => void;
  onSelectWorkstation: (workstationId: string) => void;
  onSelectEmployee: (employeeId: string) => void;
  onSelectWorkflow: (workflowId: string) => void;
  onSelectCore: () => void;
}) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const roomRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const coreRef = useRef<HTMLDivElement | null>(null);
  const [roomMetrics, setRoomMetrics] = useState<Record<string, RectMetric>>({});
  const [coreMetric, setCoreMetric] = useState<RectMetric | null>(null);
  const [surface, setSurface] = useState<SurfaceMetric>({ width: 0, height: 0 });

  useEffect(() => {
    const container = shellRef.current;

    if (!container) {
      return;
    }

    const measure = () => {
      const containerRect = container.getBoundingClientRect();
      const nextMetrics: Record<string, RectMetric> = {};
      setSurface({
        width: containerRect.width,
        height: containerRect.height,
      });

      if (coreRef.current) {
        const rect = coreRef.current.getBoundingClientRect();
        setCoreMetric({
          left: rect.left - containerRect.left,
          top: rect.top - containerRect.top,
          width: rect.width,
          height: rect.height,
        });
      }

      rooms.forEach((room) => {
        const node = roomRefs.current[room.id];

        if (!node) {
          return;
        }

        const rect = node.getBoundingClientRect();
        nextMetrics[room.id] = {
          left: rect.left - containerRect.left,
          top: rect.top - containerRect.top,
          width: rect.width,
          height: rect.height,
        };
      });

      setRoomMetrics(nextMetrics);
    };

    const observer = new ResizeObserver(() => measure());
    observer.observe(container);
    if (coreRef.current) {
      observer.observe(coreRef.current);
    }

    rooms.forEach((room) => {
      const node = roomRefs.current[room.id];
      if (node) {
        observer.observe(node);
      }
    });

    const frame = requestAnimationFrame(measure);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [rooms]);

  const selectedRoomLabel = useMemo(
    () =>
      selectedRoomIds
        .map((roomId) => rooms.find((room) => room.id === roomId)?.name)
        .filter(Boolean)
        .join(" · "),
    [rooms, selectedRoomIds],
  );

  const terminalTargetsByWorkflow = useMemo(() => {
    const targets: Record<string, WorkflowTerminalTarget> = {};

    workflows.forEach((workflow) => {
      const sourceRoom = rooms.find((room) => room.departmentId === workflow.sourceDepartmentId);
      const destinationRoom = rooms.find((room) => room.departmentId === workflow.destinationDepartmentId);
      const sourceEmployee = workflow.ownerEmployeeId ? employeesById.get(workflow.ownerEmployeeId) ?? null : null;
      const sourceWorkstation = sourceEmployee
        ? (workstationsByRoom.get(sourceEmployee.roomId) ?? []).find(
            (workstation) => workstation.id === sourceEmployee.workstationId,
          ) ?? null
        : sourceRoom
          ? (workstationsByRoom.get(sourceRoom.id) ?? [])[0] ?? null
          : null;
      const destinationEmployee =
        workflow.relatedEmployeeIds
          .map((employeeId) => employeesById.get(employeeId) ?? null)
          .find((employee) => employee?.departmentId === workflow.destinationDepartmentId) ?? null;
      const destinationWorkstation = destinationEmployee
        ? (workstationsByRoom.get(destinationEmployee.roomId) ?? []).find(
            (workstation) => workstation.id === destinationEmployee.workstationId,
          ) ?? null
        : destinationRoom
          ? (workstationsByRoom.get(destinationRoom.id) ?? [])[0] ?? null
          : null;

      targets[workflow.id] = {
        from: sourceWorkstation?.position ?? null,
        to: destinationWorkstation?.position ?? null,
      };
    });

    return targets;
  }, [employeesById, rooms, workflows, workstationsByRoom]);

  return (
    <section className="studio-panel flex h-full min-h-0 min-w-0 flex-col rounded-[var(--panel-radius)] p-4">
      <div className="mb-3 flex min-w-0 items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
            Office Map
          </div>
          <div className="mt-1.5 truncate font-display text-[clamp(0.95rem,0.95vw,1.2rem)] text-white">
            Enterprise Headquarters
          </div>
        </div>
        <div className="shrink-0 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2 text-right text-[11px]">
          <div className="uppercase tracking-[0.24em] text-studio-mist/60">Selected</div>
          <div className="mt-1 max-w-[18ch] truncate text-white" title={selectedRoomLabel || core.name}>
            {selectedRoomLabel || core.name}
          </div>
        </div>
      </div>

      <div
        ref={shellRef}
        className="office-shell relative flex-1 overflow-hidden rounded-[calc(var(--panel-radius)-0.2rem)] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(86,224,255,0.12),transparent_30%),linear-gradient(180deg,#07101a,#050b14)] p-[var(--room-gap)]"
      >
        <div className="office-corridor absolute inset-[var(--room-gap)] rounded-[calc(var(--panel-radius)-0.5rem)]" />
        <div className="office-corridor-vertical absolute bottom-[var(--room-gap)] left-[22.5%] top-[var(--room-gap)] w-[calc(var(--room-gap)*1.55)] -translate-x-1/2 rounded-full" />
        <div className="office-corridor-vertical absolute bottom-[var(--room-gap)] left-1/2 top-[var(--room-gap)] w-[calc(var(--room-gap)*1.65)] -translate-x-1/2 rounded-full" />
        <div className="office-corridor-vertical absolute bottom-[var(--room-gap)] right-[22.5%] top-[var(--room-gap)] w-[calc(var(--room-gap)*1.55)] translate-x-1/2 rounded-full" />
        <div className="office-corridor-horizontal absolute left-[var(--room-gap)] right-[var(--room-gap)] top-1/2 h-[calc(var(--room-gap)*1.65)] -translate-y-1/2 rounded-full" />
        <div className="office-corridor-horizontal absolute bottom-[18%] left-[10%] right-[10%] h-[calc(var(--room-gap)*1.3)] rounded-full opacity-60" />

        <WorkflowOverlay
          workflows={workflows}
          routes={routes}
          terminalTargetsByWorkflow={terminalTargetsByWorkflow}
          roomMetrics={roomMetrics}
          coreMetric={coreMetric}
          surface={surface}
          activeWorkflowIds={activeWorkflowIds}
          dimmedWorkflowIds={dimmedWorkflowIds}
          onSelectWorkflow={onSelectWorkflow}
        />

        <div className="office-building relative z-10 grid h-full min-h-0 grid-cols-[1.02fr_0.18fr_1.05fr_0.18fr_1.02fr] grid-rows-[1fr_1fr_1fr_1fr_1.08fr] gap-[var(--room-gap)] [grid-template-areas:'ceo_spine_strategy_bridge_news''ceo_spine_core_bridge_aiLab''image_spine_core_bridge_video''content_spine_core_bridge_data''audit_audit_south_revenue_revenue']">
          <AICoreRoom
            core={core}
            selected={coreSelected}
            registerRef={(node) => {
              coreRef.current = node;
            }}
            onSelect={onSelectCore}
          />

          {rooms.map((room) => (
            <OfficeRoom
              key={room.id}
              room={room}
              workstations={workstationsByRoom.get(room.id) ?? []}
              employeesById={employeesById}
              selected={selectedRoomIds.includes(room.id)}
              related={!selectedRoomIds.includes(room.id) && relatedRoomIds.includes(room.id)}
              selectedWorkstationId={selectedWorkstationId}
              selectedEmployeeId={selectedEmployeeId}
              relatedEmployeeIds={relatedEmployeeIds}
              onSelectRoom={onSelectRoom}
              onSelectWorkstation={onSelectWorkstation}
              onSelectEmployee={onSelectEmployee}
              registerRef={(roomId, node) => {
                roomRefs.current[roomId] = node;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
