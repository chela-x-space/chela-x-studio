"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import { BottomOperationsPanel } from "@/components/bottom-operations-panel";
import { OfficeMap } from "@/components/office-map";
import { RightRail } from "@/components/right-rail";
import { Sidebar } from "@/components/sidebar";
import { TopStatusBar } from "@/components/top-status-bar";
import { mockStudioDataSource } from "@/lib/mock-studio-data-source";
import { useEnterpriseClock } from "@/lib/enterprise-clock";
import { resolveTimelineEventReference } from "@/lib/enterprise-timeline";
import { createStudioRegistry } from "@/lib/studio-selectors";
import type { ActiveRightRailTab, EntityReference, ViewportMode } from "@/types/studio";

function dedupe(values: string[]) {
  return [...new Set(values)];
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
  const [highlightedWorkflowId, setHighlightedWorkflowId] = useState<string | null>(null);
  const [activeRightRailTab, setActiveRightRailTab] = useState<ActiveRightRailTab>("flow");
  const [viewportMode, setViewportMode] = useState<ViewportMode>("desktop");
  const enterpriseClock = useEnterpriseClock();

  useEffect(() => {
    setSelectedEntity(validInitialSelection);
  }, [validInitialSelection]);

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

  return (
    <div className={embedded ? "h-full min-h-[980px]" : "h-screen overflow-hidden bg-[#040913] p-[var(--shell-gap)] text-white"}>
      <div
        className={`mx-auto grid h-full gap-[var(--shell-gap)] ${
          embedded
            ? "min-w-[1180px] grid-cols-[minmax(0,1fr)_var(--rail-width)] grid-rows-[var(--topbar-height)_minmax(0,1fr)_var(--bottom-height)]"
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
          />
        </div>

        <div className={`min-h-0 min-w-0 ${embedded ? "col-start-1 row-start-2" : "xl:col-start-2 xl:row-start-2"}`}>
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

        <div className={`min-h-0 min-w-0 ${embedded ? "col-start-2 row-start-2" : "xl:col-start-3 xl:row-start-2"}`}>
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

        <div className={`min-h-0 min-w-0 ${embedded ? "col-span-2 row-start-3" : "xl:col-start-2 xl:col-span-2 xl:row-start-3"}`}>
          <BottomOperationsPanel
            snapshot={snapshot}
            registry={registry}
            selectedEntity={resolvedSelection}
            selectedEntityData={resolvedSelectedEntityData}
            resolveTimelineReference={(event) =>
              resolveTimelineEventReference(event, snapshot)
            }
            onSelectEntity={(reference) => {
              startTransition(() => {
                setSelectedEntity(reference);
                setHighlightedWorkflowId(reference.kind === "workflow" ? reference.id : null);
                if (reference.kind === "workflow") {
                  setActiveRightRailTab("flow");
                }
              });
            }}
          />
        </div>
      </div>
      <div className="sr-only">{viewportMode}</div>
    </div>
  );
}
