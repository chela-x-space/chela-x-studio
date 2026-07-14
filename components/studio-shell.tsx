"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import { BottomOperationsPanel } from "@/components/bottom-operations-panel";
import { OfficeMap } from "@/components/office-map";
import { RightRail } from "@/components/right-rail";
import { Sidebar } from "@/components/sidebar";
import { TopStatusBar } from "@/components/top-status-bar";
import { mockStudioDataSource } from "@/lib/mock-studio-data-source";
import { createStudioRegistry } from "@/lib/studio-selectors";
import type { ActiveRightRailTab, EntityReference, ViewportMode } from "@/types/studio";

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

function dedupe(values: string[]) {
  return [...new Set(values)];
}

export function StudioShell() {
  const snapshot = useMemo(() => mockStudioDataSource.getSnapshot(), []);
  const registry = useMemo(() => createStudioRegistry(snapshot), [snapshot]);
  const defaultSelection = useMemo<EntityReference>(
    () =>
      snapshot.rooms[0]
        ? { kind: "room", id: snapshot.rooms[0].id }
        : { kind: "enterprise-core", id: snapshot.enterpriseCore.id },
    [snapshot.enterpriseCore.id, snapshot.rooms],
  );

  const [selectedEntity, setSelectedEntity] = useState<EntityReference | null>(defaultSelection);
  const [highlightedWorkflowId, setHighlightedWorkflowId] = useState<string | null>(null);
  const [activeRightRailTab, setActiveRightRailTab] = useState<ActiveRightRailTab>("flow");
  const [viewportMode, setViewportMode] = useState<ViewportMode>("desktop");
  const [currentTime, setCurrentTime] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => setCurrentTime(formatTime(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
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

  const workstationsByRoom = useMemo(() => {
    const map = new Map<string, typeof snapshot.workstations>();
    snapshot.rooms.forEach((room) => {
      map.set(
        room.id,
        snapshot.workstations.filter((workstation) => workstation.roomId === room.id),
      );
    });
    return map;
  }, [snapshot.rooms, snapshot.workstations]);

  const employeesById = registry.employeesById;

  return (
    <main className="h-screen overflow-hidden bg-[#040913] p-[var(--shell-gap)] text-white">
      <div className="studio-app-grid mx-auto grid h-full max-w-[1880px] gap-[var(--shell-gap)]">
        <div className="min-w-0 xl:row-span-3">
          <Sidebar />
        </div>

        <div className="min-w-0 xl:col-start-2 xl:col-span-2 xl:row-start-1">
          <TopStatusBar
            currentTime={currentTime}
            overview={snapshot.enterprise.overview}
            core={snapshot.enterpriseCore}
          />
        </div>

        <div className="min-h-0 min-w-0 xl:col-start-2 xl:row-start-2">
          <OfficeMap
            core={snapshot.enterpriseCore}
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
            coreSelected={resolvedSelection?.kind === "enterprise-core"}
            onSelectRoom={(roomId) => {
              startTransition(() => {
                setSelectedEntity({ kind: "room", id: roomId });
                setHighlightedWorkflowId(null);
              });
            }}
            onSelectWorkstation={(workstationId) => {
              startTransition(() => {
                setSelectedEntity({ kind: "workstation", id: workstationId });
                setHighlightedWorkflowId(null);
              });
            }}
            onSelectEmployee={(employeeId) => {
              startTransition(() => {
                setSelectedEntity({ kind: "digital-employee", id: employeeId });
                setHighlightedWorkflowId(null);
              });
            }}
            onSelectWorkflow={(workflowId) => {
              startTransition(() => {
                setSelectedEntity({ kind: "workflow", id: workflowId });
                setHighlightedWorkflowId(workflowId);
                setActiveRightRailTab("flow");
              });
            }}
            onSelectCore={() => {
              startTransition(() => {
                setSelectedEntity({ kind: "enterprise-core", id: snapshot.enterpriseCore.id });
                setHighlightedWorkflowId(null);
              });
            }}
          />
        </div>

        <div className="min-h-0 min-w-0 xl:col-start-3 xl:row-start-2">
          <RightRail
            snapshot={snapshot}
            registry={registry}
            selectedEntity={resolvedSelection}
            selectedEntityData={resolvedSelectedEntityData}
            activeTab={activeRightRailTab}
            activeWorkflowIds={activeWorkflowIds}
            onChangeTab={setActiveRightRailTab}
            onSelectEntity={(reference) => {
              startTransition(() => {
                setSelectedEntity(reference);
                setHighlightedWorkflowId(reference.kind === "workflow" ? reference.id : null);
              });
            }}
          />
        </div>

        <div className="min-h-0 min-w-0 xl:col-start-2 xl:col-span-2 xl:row-start-3">
          <BottomOperationsPanel
            snapshot={snapshot}
            registry={registry}
            selectedEntity={resolvedSelection}
            selectedEntityData={resolvedSelectedEntityData}
          />
        </div>
      </div>
      <div className="sr-only">{viewportMode}</div>
    </main>
  );
}
