"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AICoreRoom } from "@/components/ai-core-room";
import { OfficeRoom } from "@/components/office-room";
import { WorkflowOverlay } from "@/components/workflow-overlay";
import type {
  DigitalEmployee,
  EnterpriseCore,
  EnterpriseSpeed,
  EnterpriseTimelineEvent,
  Room,
  Workflow,
  WorkflowRoute,
  Workstation,
} from "@/types/studio";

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
  isRuntimeRunning,
  runtimeSpeed,
  latestTimelineEvent,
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
  focusedRoomId,
  coreSelected,
  onClearFocus,
  onSelectRoom,
  onSelectWorkstation,
  onSelectEmployee,
  onSelectWorkflow,
  onSelectCore,
}: {
  core: EnterpriseCore;
  isRuntimeRunning: boolean;
  runtimeSpeed: EnterpriseSpeed;
  latestTimelineEvent: EnterpriseTimelineEvent | null;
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
  focusedRoomId: string | null;
  coreSelected: boolean;
  onClearFocus: () => void;
  onSelectRoom: (roomId: string) => void;
  onSelectWorkstation: (workstationId: string) => void;
  onSelectEmployee: (employeeId: string) => void;
  onSelectWorkflow: (workflowId: string) => void;
  onSelectCore: () => void;
}) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const roomRefs = useRef<Record<string, HTMLElement | null>>({});
  const coreRef = useRef<HTMLElement | null>(null);
  const [roomMetrics, setRoomMetrics] = useState<Record<string, RectMetric>>({});
  const [coreMetric, setCoreMetric] = useState<RectMetric | null>(null);
  const [surface, setSurface] = useState<SurfaceMetric>({ width: 0, height: 0 });
  const focusModeActive = focusedRoomId !== null;

  useEffect(() => {
    if (!focusModeActive) {
      return;
    }

    const exitOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClearFocus();
      }
    };

    window.addEventListener("keydown", exitOnEscape);
    return () => window.removeEventListener("keydown", exitOnEscape);
  }, [focusModeActive, onClearFocus]);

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

  const focusRelatedRoomIds = useMemo(() => {
    if (!focusedRoomId) {
      return [];
    }

    const departmentIds = new Set<string>();
    workflows.forEach((workflow) => {
      if (activeWorkflowIds.includes(workflow.id)) {
        departmentIds.add(workflow.sourceDepartmentId);
        departmentIds.add(workflow.destinationDepartmentId);
      }
    });

    return rooms
      .filter(
        (room) => room.id !== focusedRoomId && departmentIds.has(room.departmentId),
      )
      .map((room) => room.id);
  }, [activeWorkflowIds, focusedRoomId, rooms, workflows]);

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
        <div className="flex shrink-0 items-center gap-2">
          {focusModeActive ? (
            <button
              type="button"
              onClick={onClearFocus}
              className="rounded-2xl border border-cyan-300/24 bg-cyan-300/[0.08] px-3 py-2 text-[0.65rem] uppercase tracking-[0.16em] text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-300/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/65"
              aria-label="Return to full headquarters view"
            >
              Back to Headquarters
              <span className="ml-2 text-studio-mist/65">Esc</span>
            </button>
          ) : null}
          <div
            className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2 text-right text-[11px]"
            aria-live="polite"
          >
            <div className="uppercase tracking-[0.24em] text-studio-mist/60">
              {focusModeActive ? "Room Focus" : "Selected"}
            </div>
            <div className="mt-1 max-w-[18ch] truncate text-white" title={selectedRoomLabel || core.name}>
              {selectedRoomLabel || core.name}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={shellRef}
        className="office-shell relative flex-1 overflow-hidden rounded-[calc(var(--panel-radius)-0.2rem)] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(86,224,255,0.12),transparent_30%),linear-gradient(180deg,#07101a,#050b14)] p-[var(--room-gap)]"
      >
        <div className="office-corridor absolute inset-[var(--room-gap)] rounded-[calc(var(--panel-radius)-0.5rem)]" />
        <div className="office-corridor-vertical absolute bottom-[var(--room-gap)] left-[31.8%] top-[var(--room-gap)] w-[calc(var(--room-gap)*1.55)] -translate-x-1/2 rounded-full" />
        <div className="office-corridor-vertical absolute bottom-[var(--room-gap)] right-[31.8%] top-[var(--room-gap)] w-[calc(var(--room-gap)*1.55)] translate-x-1/2 rounded-full" />
        <div className="office-corridor-horizontal absolute left-[10%] right-[10%] top-[18.4%] h-[calc(var(--room-gap)*1.2)] -translate-y-1/2 rounded-full opacity-80" />
        <div className="office-corridor-horizontal absolute left-[10%] right-[10%] top-1/2 h-[calc(var(--room-gap)*1.5)] -translate-y-1/2 rounded-full" />
        <div className="office-corridor-horizontal absolute bottom-[16%] left-[10%] right-[10%] h-[calc(var(--room-gap)*1.28)] rounded-full opacity-70" />
        <div className="office-connector-hub absolute left-[31.8%] top-1/2 h-[clamp(2.4rem,3vw,3rem)] w-[clamp(2.4rem,3vw,3rem)] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="office-connector-hub absolute right-[31.8%] top-1/2 h-[clamp(2.4rem,3vw,3rem)] w-[clamp(2.4rem,3vw,3rem)] translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="office-connector-hub absolute left-1/2 top-[18.4%] h-[clamp(2.1rem,2.6vw,2.7rem)] w-[clamp(2.1rem,2.6vw,2.7rem)] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="office-connector-hub absolute left-1/2 bottom-[16%] h-[clamp(2.2rem,2.8vw,2.8rem)] w-[clamp(2.2rem,2.8vw,2.8rem)] -translate-x-1/2 translate-y-1/2 rounded-full" />
        <div className="office-floor-light absolute left-[13%] top-[14%] h-px w-[18%]" />
        <div className="office-floor-light absolute right-[13%] top-[14%] h-px w-[18%]" />
        <div className="office-floor-light absolute left-[14%] bottom-[13%] h-px w-[16%]" />
        <div className="office-floor-light absolute right-[14%] bottom-[13%] h-px w-[16%]" />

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

        <div
          className={`office-building relative z-10 grid h-full min-h-0 grid-cols-[1fr_1fr_0.24fr_1.06fr_1.06fr_0.24fr_1fr_1fr] grid-rows-[1fr_1fr_1fr_1fr_1.06fr] gap-[var(--room-gap)] [grid-template-areas:'ceo_ceo_voida_strategy_strategy_voidb_news_news''ceo_ceo_voida_core_core_voidb_aiLab_aiLab''image_image_voida_core_core_voidb_video_video''content_content_voida_core_core_voidb_data_data''audit_audit_voida_revenue_revenue_voidb_data_data'] ${
            focusModeActive ? "office-building--focused" : ""
          }`}
        >
          <AICoreRoom
            core={core}
            isRuntimeRunning={isRuntimeRunning}
            runtimeSpeed={runtimeSpeed}
            latestEvent={latestTimelineEvent}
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
              focusModeActive={focusModeActive}
              focused={focusedRoomId === room.id}
              focusRelated={focusRelatedRoomIds.includes(room.id)}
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
