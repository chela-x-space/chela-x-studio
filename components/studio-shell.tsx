"use client";

import { startTransition, useCallback, useEffect, useMemo, useState } from "react";
import { BottomOperationsPanel } from "@/components/bottom-operations-panel";
import type { KernelOperationalState } from "@/components/kernel-operational-status";
import { OfficeMap } from "@/components/office-map";
import { RightRail } from "@/components/right-rail";
import { Sidebar } from "@/components/sidebar";
import { TopStatusBar } from "@/components/top-status-bar";
import { mockStudioDataSource } from "@/lib/mock-studio-data-source";
import { KernelSnapshotDataSource } from "@/lib/kernel-snapshot-data-source";
import { KernelSnapshotMappingError } from "@/lib/kernel-snapshot-contract";
import { useEnterpriseClock } from "@/lib/enterprise-clock";
import { resolveTimelineEventReference } from "@/lib/enterprise-timeline";
import { createStudioRegistry } from "@/lib/studio-selectors";
import type {
  ActiveRightRailTab,
  EnterpriseTimelineEvent,
  EntityReference,
  StudioSnapshot,
  ViewportMode,
} from "@/types/studio";

function dedupe(values: string[]) {
  return [...new Set(values)];
}

const kernelSnapshotDataSource = new KernelSnapshotDataSource(
  mockStudioDataSource,
  "/api/kernel-snapshot",
);

function focusRoomForReference(
  reference: EntityReference,
  snapshot: StudioSnapshot,
): string | null {
  if (reference.kind === "room") {
    return snapshot.rooms.some((room) => room.id === reference.id) ? reference.id : null;
  }

  if (reference.kind === "workstation") {
    return (
      snapshot.workstations.find((workstation) => workstation.id === reference.id)?.roomId ??
      null
    );
  }

  if (reference.kind === "digital-employee") {
    return (
      snapshot.digitalEmployees.find((employee) => employee.id === reference.id)?.roomId ??
      null
    );
  }

  return null;
}

export function StudioShell({
  embedded = false,
  initialSelection = null,
}: {
  embedded?: boolean;
  initialSelection?: EntityReference | null;
}) {
  const snapshot = useMemo(() => mockStudioDataSource.getSnapshot(), []);
  const registry = useMemo(() => createStudioRegistry(snapshot), [snapshot]);
  const defaultSelection = useMemo<EntityReference>(
    () =>
      snapshot.rooms[0]
        ? { kind: "room", id: snapshot.rooms[0].id }
        : { kind: "enterprise-core", id: snapshot.enterpriseCore.id },
    [snapshot.enterpriseCore.id, snapshot.rooms],
  );
  const validInitialSelection = useMemo(
    () =>
      initialSelection && registry.getSelectedEntity(initialSelection)
        ? initialSelection
        : defaultSelection,
    [defaultSelection, initialSelection, registry],
  );

  const [selectedEntity, setSelectedEntity] = useState<EntityReference | null>(validInitialSelection);
  const [focusedRoomId, setFocusedRoomId] = useState<string | null>(null);
  const [highlightedWorkflowId, setHighlightedWorkflowId] = useState<string | null>(null);
  const [activeRightRailTab, setActiveRightRailTab] = useState<ActiveRightRailTab>("flow");
  const [viewportMode, setViewportMode] = useState<ViewportMode>("desktop");
  const [kernelState, setKernelState] = useState<KernelOperationalState>({
    status: "loading",
  });
  const enterpriseClock = useEnterpriseClock();
  const latestTimelineEvent = useMemo(
    () =>
      snapshot.timelineEvents.reduce<EnterpriseTimelineEvent | null>(
        (latest, event) =>
          !latest || Date.parse(event.timestamp) > Date.parse(latest.timestamp)
            ? event
            : latest,
        null,
      ),
    [snapshot.timelineEvents],
  );

  useEffect(() => {
    setSelectedEntity(validInitialSelection);
  }, [validInitialSelection]);

  useEffect(() => {
    let active = true;

    kernelSnapshotDataSource
      .getSnapshot()
      .then((liveSnapshot) => {
        if (active && liveSnapshot.kernelOperational) {
          setKernelState({
            status: "connected",
            projection: liveSnapshot.kernelOperational,
          });
        }
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }
        if (error instanceof KernelSnapshotMappingError) {
          const status =
            error.code === "INCOMPATIBLE_VERSION"
              ? "incompatible"
              : error.code === "REJECTED_INTAKE"
                ? "rejected"
                : "disconnected";
          setKernelState({ status, message: error.message });
          return;
        }
        setKernelState({
          status: "disconnected",
          message: "CHELA-X Kernel snapshot is unavailable.",
        });
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const syncViewport = () => {
      setViewportMode(window.innerWidth >= 1280 ? "desktop" : "compact");
    };

    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  const resolvedSelectedEntityData = useMemo(() => {
    return registry.getSelectedEntity(selectedEntity) ?? registry.getSelectedEntity(defaultSelection);
  }, [defaultSelection, registry, selectedEntity]);

  const resolvedSelection = useMemo(() => {
    return registry.getSelectedEntity(selectedEntity) ? selectedEntity : defaultSelection;
  }, [defaultSelection, registry, selectedEntity]);

  const relatedEntities = useMemo(
    () => registry.getRelatedEntities(resolvedSelection),
    [registry, resolvedSelection],
  );

  const selectedWorkstationId = useMemo(() => {
    if (!resolvedSelection) {
      return null;
    }

    if (resolvedSelection.kind === "workstation") {
      return resolvedSelection.id;
    }

    if (resolvedSelection.kind === "digital-employee") {
      return registry.getEmployeeById(resolvedSelection.id)?.workstationId ?? null;
    }

    return null;
  }, [registry, resolvedSelection]);

  const selectedEmployeeId =
    resolvedSelection?.kind === "digital-employee" ? resolvedSelection.id : null;

  const selectedRoomIds = useMemo(() => {
    if (!resolvedSelection) {
      return [];
    }

    switch (resolvedSelection.kind) {
      case "room":
        return [resolvedSelection.id];
      case "department": {
        const roomId = registry.getDepartmentById(resolvedSelection.id)?.roomId;
        return roomId ? [roomId] : [];
      }
      case "workstation": {
        const roomId = registry.getWorkstationById(resolvedSelection.id)?.roomId;
        return roomId ? [roomId] : [];
      }
      case "digital-employee": {
        const roomId = registry.getEmployeeById(resolvedSelection.id)?.roomId;
        return roomId ? [roomId] : [];
      }
      case "workflow":
      case "decision":
      case "alert":
        return relatedEntities.roomIds;
      case "enterprise-core":
        return [];
    }
  }, [registry, relatedEntities.roomIds, resolvedSelection]);

  const relatedRoomIds = useMemo(() => {
    if (!resolvedSelection) {
      return [];
    }

    if (
      resolvedSelection.kind === "workflow" ||
      resolvedSelection.kind === "decision" ||
      resolvedSelection.kind === "alert" ||
      resolvedSelection.kind === "enterprise-core"
    ) {
      return relatedEntities.roomIds;
    }

    return [];
  }, [relatedEntities.roomIds, resolvedSelection]);

  const activeWorkflowIds = useMemo(() => {
    if (!resolvedSelection) {
      return highlightedWorkflowId ? [highlightedWorkflowId] : [];
    }

    if (resolvedSelection.kind === "enterprise-core") {
      return snapshot.enterpriseCore.activeWorkflowIds;
    }

    if (resolvedSelection.kind === "workflow") {
      return [resolvedSelection.id];
    }

    const fromSelection = relatedEntities.workflowIds;
    if (fromSelection.length > 0) {
      return dedupe(fromSelection);
    }

    return highlightedWorkflowId ? [highlightedWorkflowId] : [];
  }, [highlightedWorkflowId, relatedEntities.workflowIds, resolvedSelection, snapshot.enterpriseCore.activeWorkflowIds]);

  const dimmedWorkflowIds = useMemo(() => {
    if (activeWorkflowIds.length === 0) {
      return [];
    }

    return snapshot.workflows
      .map((workflow) => workflow.id)
      .filter((workflowId) => !activeWorkflowIds.includes(workflowId));
  }, [activeWorkflowIds, snapshot.workflows]);

  const rooms = snapshot.rooms;
  const workstations = snapshot.workstations;
  const workstationsByRoom = useMemo(() => {
    const map = new Map<string, typeof workstations>();
    rooms.forEach((room) => {
      map.set(
        room.id,
        workstations.filter((workstation) => workstation.roomId === room.id),
      );
    });
    return map;
  }, [rooms, workstations]);

  const employeesById = registry.employeesById;
  const clearRoomFocus = useCallback(() => setFocusedRoomId(null), []);
  const synchronizeSelection = useCallback((reference: EntityReference) => {
    startTransition(() => {
      setSelectedEntity(reference);
      setFocusedRoomId(focusRoomForReference(reference, snapshot));
      setHighlightedWorkflowId(reference.kind === "workflow" ? reference.id : null);
      if (reference.kind === "workflow") {
        setActiveRightRailTab("flow");
      }
    });
  }, [snapshot]);

  return (
    <div className={embedded ? "h-full min-h-[980px]" : "h-screen overflow-hidden bg-[#040913] p-[var(--shell-gap)] text-white"}>
      <div
        className={`mx-auto grid h-full gap-[var(--shell-gap)] ${
          embedded
            ? "min-w-0 grid-cols-[minmax(0,1fr)_minmax(17rem,19rem)] grid-rows-[auto_minmax(0,1fr)_var(--bottom-height)]"
            : "studio-app-grid max-w-[1880px]"
        }`}
      >
        {!embedded ? (
          <div className="min-w-0 xl:row-span-3">
            <Sidebar />
          </div>
        ) : null}

        <div className={`min-w-0 ${embedded ? "col-span-2 row-start-1" : "xl:col-start-2 xl:col-span-2 xl:row-start-1"}`}>
          <TopStatusBar
            enterpriseClock={enterpriseClock}
            overview={snapshot.enterprise.overview}
            core={snapshot.enterpriseCore}
            kernelState={kernelState}
          />
        </div>

        <div className={`min-h-0 min-w-0 ${embedded ? "col-start-1 row-start-2" : "xl:col-start-2 xl:row-start-2"}`}>
          <OfficeMap
            core={snapshot.enterpriseCore}
            isRuntimeRunning={enterpriseClock.isRunning}
            runtimeSpeed={enterpriseClock.speed}
            latestTimelineEvent={latestTimelineEvent}
            rooms={snapshot.rooms}
            workflows={snapshot.workflows}
            routes={snapshot.workflowRoutes}
            workstationsByRoom={workstationsByRoom}
            employeesById={employeesById}
            selectedRoomIds={selectedRoomIds}
            relatedRoomIds={relatedRoomIds}
            selectedWorkstationId={selectedWorkstationId}
            selectedEmployeeId={selectedEmployeeId}
            relatedEmployeeIds={relatedEntities.employeeIds}
            activeWorkflowIds={activeWorkflowIds}
            dimmedWorkflowIds={dimmedWorkflowIds}
            focusedRoomId={focusedRoomId}
            coreSelected={resolvedSelection?.kind === "enterprise-core"}
            onClearFocus={clearRoomFocus}
            onSelectRoom={(roomId) => synchronizeSelection({ kind: "room", id: roomId })}
            onSelectWorkstation={(workstationId) =>
              synchronizeSelection({ kind: "workstation", id: workstationId })
            }
            onSelectEmployee={(employeeId) =>
              synchronizeSelection({ kind: "digital-employee", id: employeeId })
            }
            onSelectWorkflow={(workflowId) =>
              synchronizeSelection({ kind: "workflow", id: workflowId })
            }
            onSelectCore={() =>
              synchronizeSelection({
                kind: "enterprise-core",
                id: snapshot.enterpriseCore.id,
              })
            }
          />
        </div>

        <div className={`min-h-0 min-w-0 ${embedded ? "col-start-2 row-start-2" : "xl:col-start-3 xl:row-start-2"}`}>
          <RightRail
            snapshot={snapshot}
            registry={registry}
            selectedEntity={resolvedSelection}
            clock={enterpriseClock}
            activeTab={activeRightRailTab}
            activeWorkflowIds={activeWorkflowIds}
            onChangeTab={setActiveRightRailTab}
            onSelectEntity={synchronizeSelection}
          />
        </div>

        <div className={`min-h-0 min-w-0 ${embedded ? "col-span-2 row-start-3" : "xl:col-start-2 xl:col-span-2 xl:row-start-3"}`}>
          <BottomOperationsPanel
            snapshot={snapshot}
            registry={registry}
            selectedEntity={resolvedSelection}
            selectedEntityData={resolvedSelectedEntityData}
            resolveTimelineReference={(event) =>
              resolveTimelineEventReference(event, snapshot)
            }
            onSelectEntity={synchronizeSelection}
          />
        </div>
      </div>
      <div className="sr-only">{viewportMode}</div>
    </div>
  );
}
