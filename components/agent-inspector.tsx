import { motion } from "framer-motion";
import { createStudioRegistry, getEntityLabel } from "@/lib/studio-selectors";
import type { EntityReference } from "@/types/studio";

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3">
      <div className="text-[10px] uppercase tracking-[0.26em] text-studio-mist/60">{label}</div>
      <div className="mt-2 overflow-wrap-anywhere text-sm text-white">{value}</div>
    </div>
  );
}

function EntityButton({
  label,
  value,
  reference,
  onSelectEntity,
}: {
  label: string;
  value: string;
  reference: EntityReference | null;
  onSelectEntity: (reference: EntityReference) => void;
}) {
  if (!reference) {
    return <Metric label={label} value={value} />;
  }

  return (
    <button
      type="button"
      onClick={() => onSelectEntity(reference)}
      className="min-w-0 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-3 text-left transition hover:border-cyan-300/28 hover:bg-cyan-300/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
    >
      <div className="text-[10px] uppercase tracking-[0.26em] text-studio-mist/60">{label}</div>
      <div className="mt-2 overflow-wrap-anywhere text-sm text-white">{value}</div>
    </button>
  );
}

export function EntityInspector({
  selectedEntity,
  selectedEntityData,
  registry,
  onSelectEntity,
}: {
  selectedEntity: EntityReference | null;
  selectedEntityData: unknown | null;
  registry: ReturnType<typeof createStudioRegistry>;
  onSelectEntity: (reference: EntityReference) => void;
}) {
  if (!selectedEntity || !selectedEntityData) {
    return (
      <motion.div
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="studio-panel rounded-[var(--panel-radius)] p-4"
      >
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">Inspector</div>
        <div className="mt-3 font-display text-[clamp(1rem,1vw,1.35rem)] text-white">Unavailable</div>
        <p className="mt-3 text-sm leading-6 text-studio-mist">
          The selected entity reference could not be resolved from the current mock snapshot.
        </p>
      </motion.div>
    );
  }

  const entityType = getEntityLabel(selectedEntity.kind);

  if (selectedEntity.kind === "enterprise-core") {
    const core = selectedEntityData as ReturnType<typeof registry.getSelectedEntity> & {
      id: string;
      name: string;
      lifecycle: string;
      health: string;
      load: string;
      eventThroughput: string;
      queueDepth: number;
      decisionTraffic: string;
      lastHeartbeatReference: string;
      connectedDepartmentIds: string[];
    };

    return (
      <motion.div
        key={core.id}
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="studio-panel rounded-[var(--panel-radius)] border-cyan-300/14 bg-cyan-300/[0.04] p-4"
      >
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">{entityType}</div>
            <div className="mt-3 truncate font-display text-[clamp(1rem,1vw,1.35rem)] text-white">{core.name}</div>
            <div className="mt-1 truncate text-sm text-cyan-100">{core.id}</div>
          </div>
          <div className="rounded-2xl border border-white/8 bg-black/20 px-3 py-2 text-right">
            <div className="text-[10px] uppercase tracking-[0.24em] text-studio-mist/60">Status</div>
            <div className="mt-1 text-sm text-white">{core.lifecycle}</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <Metric label="Health" value={core.health} />
          <Metric label="Load" value={core.load} />
          <Metric label="Throughput" value={core.eventThroughput} />
          <Metric label="Queue Depth" value={String(core.queueDepth)} />
          <Metric label="Decision Traffic" value={core.decisionTraffic} />
          <Metric label="Last Heartbeat" value={core.lastHeartbeatReference} />
        </div>
      </motion.div>
    );
  }

  if (selectedEntity.kind === "digital-employee") {
    const employee = selectedEntityData as {
      id: string;
      displayName: string;
      jobTitle: string;
      departmentId: string;
      roomId: string;
      workstationId: string;
      lifecycleState: string;
      operationalState: string;
      health: string;
      successRate: number;
      currentTaskId: string | null;
      lastDecisionId: string | null;
      delegationTargetId: string | null;
      modelReference: string;
      queueTaskIds: string[];
    };
    const department = registry.getDepartmentById(employee.departmentId);
    const room = registry.getRoomById(employee.roomId);
    const currentTask = employee.currentTaskId ? registry.getTaskById(employee.currentTaskId) : undefined;
    const lastDecision = employee.lastDecisionId ? registry.getDecisionById(employee.lastDecisionId) : undefined;

    return (
      <motion.div
        key={employee.id}
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="studio-panel rounded-[var(--panel-radius)] border-cyan-300/14 bg-cyan-300/[0.04] p-4"
      >
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">{entityType}</div>
            <div className="mt-3 truncate font-display text-[clamp(1rem,1vw,1.35rem)] text-white">{employee.displayName}</div>
            <div className="mt-1 truncate text-sm text-cyan-100">{employee.jobTitle}</div>
          </div>
          <div className="rounded-2xl border border-white/8 bg-black/20 px-3 py-2 text-right">
            <div className="text-[10px] uppercase tracking-[0.24em] text-studio-mist/60">ID</div>
            <div className="mt-1 max-w-[14ch] truncate text-sm text-white">{employee.id}</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <EntityButton
            label="Department"
            value={department?.name ?? "Unavailable"}
            reference={department ? { kind: "department", id: department.id } : null}
            onSelectEntity={onSelectEntity}
          />
          <EntityButton
            label="Room"
            value={room?.name ?? "Unavailable"}
            reference={room ? { kind: "room", id: room.id } : null}
            onSelectEntity={onSelectEntity}
          />
          <Metric label="Lifecycle" value={employee.lifecycleState} />
          <Metric label="Status" value={employee.operationalState} />
          <Metric label="Health" value={employee.health} />
          <Metric label="Success Rate" value={`${employee.successRate}%`} />
          <Metric label="Model" value={employee.modelReference} />
          <Metric label="Queue Depth" value={String(employee.queueTaskIds.length)} />
          <Metric label="Current Task" value={currentTask?.name ?? "Unavailable"} />
          <Metric label="Last Decision" value={lastDecision?.name ?? "Unavailable"} />
        </div>
      </motion.div>
    );
  }

  if (selectedEntity.kind === "workflow") {
    const workflow = selectedEntityData as {
      id: string;
      name: string;
      state: string;
      priority: string;
      sourceDepartmentId: string;
      destinationDepartmentId: string;
      throughput: string;
      health: string;
      ownerEmployeeId: string | null;
      activeTaskIds: string[];
    };
    const source = registry.getDepartmentById(workflow.sourceDepartmentId);
    const destination = registry.getDepartmentById(workflow.destinationDepartmentId);
    const owner = workflow.ownerEmployeeId ? registry.getEmployeeById(workflow.ownerEmployeeId) : undefined;

    return (
      <motion.div
        key={workflow.id}
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="studio-panel rounded-[var(--panel-radius)] p-4"
      >
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">{entityType}</div>
            <div className="mt-3 truncate font-display text-[clamp(1rem,1vw,1.35rem)] text-white">{workflow.name}</div>
            <div className="mt-1 truncate text-sm text-cyan-100">{workflow.id}</div>
          </div>
          <div className="rounded-2xl border border-white/8 bg-black/20 px-3 py-2 text-right">
            <div className="text-[10px] uppercase tracking-[0.24em] text-studio-mist/60">Status</div>
            <div className="mt-1 text-sm text-white">{workflow.state}</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <EntityButton
            label="Source"
            value={source?.name ?? "Unavailable"}
            reference={source ? { kind: "department", id: source.id } : null}
            onSelectEntity={onSelectEntity}
          />
          <EntityButton
            label="Destination"
            value={destination?.name ?? "Unavailable"}
            reference={destination ? { kind: "department", id: destination.id } : null}
            onSelectEntity={onSelectEntity}
          />
          <Metric label="Priority" value={workflow.priority} />
          <Metric label="Health" value={workflow.health} />
          <Metric label="Throughput" value={workflow.throughput} />
          <Metric label="Owner" value={owner?.displayName ?? "Unavailable"} />
          <Metric label="Active Tasks" value={String(workflow.activeTaskIds.length)} />
          <Metric label="Core Routing" value="Corridor → CHELA-X Core → Corridor" />
        </div>
      </motion.div>
    );
  }

  if (selectedEntity.kind === "room") {
    const room = selectedEntityData as {
      id: string;
      name: string;
      departmentId: string;
      health: string;
      lifecycle: string;
      inspectorSummary: string;
      taskList: string[];
      activeEmployeeIds: string[];
    };
    const department = registry.getDepartmentById(room.departmentId);

    return (
      <motion.div
        key={room.id}
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="studio-panel rounded-[var(--panel-radius)] p-4"
      >
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">{entityType}</div>
        <div className="mt-3 truncate font-display text-[clamp(1rem,1vw,1.35rem)] text-white">{room.name}</div>
        <p className="mt-3 text-sm leading-6 text-studio-mist">{room.inspectorSummary}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Metric label="ID" value={room.id} />
          <Metric label="Status" value={room.lifecycle} />
          <Metric label="Health" value={room.health} />
          <Metric label="Employees" value={String(room.activeEmployeeIds.length)} />
          <EntityButton
            label="Department"
            value={department?.name ?? "Unavailable"}
            reference={department ? { kind: "department", id: department.id } : null}
            onSelectEntity={onSelectEntity}
          />
          <Metric label="Activity" value={room.taskList[0] ?? "Unavailable"} />
        </div>
      </motion.div>
    );
  }

  if (selectedEntity.kind === "department") {
    const department = selectedEntityData as {
      id: string;
      name: string;
      health: string;
      lifecycle: string;
      roomId: string;
      mission: string;
      workflowIds: string[];
      employeeIds: string[];
    };
    const room = registry.getRoomById(department.roomId);

    return (
      <motion.div
        key={department.id}
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="studio-panel rounded-[var(--panel-radius)] p-4"
      >
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">{entityType}</div>
        <div className="mt-3 truncate font-display text-[clamp(1rem,1vw,1.35rem)] text-white">{department.name}</div>
        <p className="mt-3 text-sm leading-6 text-studio-mist">{department.mission}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Metric label="ID" value={department.id} />
          <Metric label="Status" value={department.lifecycle} />
          <Metric label="Health" value={department.health} />
          <Metric label="Employees" value={String(department.employeeIds.length)} />
          <Metric label="Workflows" value={String(department.workflowIds.length)} />
          <EntityButton
            label="Room"
            value={room?.name ?? "Unavailable"}
            reference={room ? { kind: "room", id: room.id } : null}
            onSelectEntity={onSelectEntity}
          />
        </div>
      </motion.div>
    );
  }

  if (selectedEntity.kind === "workstation") {
    const workstation = selectedEntityData as {
      id: string;
      name: string;
      roomId: string;
      assignedEmployeeId: string | null;
      lifecycle: string;
      statusLight: string;
    };
    const room = registry.getRoomById(workstation.roomId);
    const employee = workstation.assignedEmployeeId
      ? registry.getEmployeeById(workstation.assignedEmployeeId)
      : undefined;

    return (
      <motion.div
        key={workstation.id}
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="studio-panel rounded-[var(--panel-radius)] p-4"
      >
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">{entityType}</div>
        <div className="mt-3 truncate font-display text-[clamp(1rem,1vw,1.35rem)] text-white">{workstation.name}</div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Metric label="ID" value={workstation.id} />
          <Metric label="Lifecycle" value={workstation.lifecycle} />
          <Metric label="Status Light" value={workstation.statusLight} />
          <EntityButton
            label="Room"
            value={room?.name ?? "Unavailable"}
            reference={room ? { kind: "room", id: room.id } : null}
            onSelectEntity={onSelectEntity}
          />
          <EntityButton
            label="Employee"
            value={employee?.displayName ?? "Unavailable"}
            reference={employee ? { kind: "digital-employee", id: employee.id } : null}
            onSelectEntity={onSelectEntity}
          />
        </div>
      </motion.div>
    );
  }

  if (selectedEntity.kind === "decision") {
    const decision = selectedEntityData as {
      id: string;
      name: string;
      status: string;
      ownerId: string;
      relatedWorkflowId: string | null;
      departmentId: string;
    };
    const owner = registry.getEmployeeById(decision.ownerId);
    const workflow = decision.relatedWorkflowId ? registry.getWorkflowById(decision.relatedWorkflowId) : undefined;
    const department = registry.getDepartmentById(decision.departmentId);

    return (
      <motion.div
        key={decision.id}
        initial={{ opacity: 0.65, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="studio-panel rounded-[var(--panel-radius)] p-4"
      >
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">{entityType}</div>
        <div className="mt-3 truncate font-display text-[clamp(1rem,1vw,1.35rem)] text-white">{decision.name}</div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Metric label="ID" value={decision.id} />
          <Metric label="Status" value={decision.status} />
          <EntityButton
            label="Owner"
            value={owner?.displayName ?? "Unavailable"}
            reference={owner ? { kind: "digital-employee", id: owner.id } : null}
            onSelectEntity={onSelectEntity}
          />
          <EntityButton
            label="Workflow"
            value={workflow?.name ?? "Unavailable"}
            reference={workflow ? { kind: "workflow", id: workflow.id } : null}
            onSelectEntity={onSelectEntity}
          />
          <EntityButton
            label="Department"
            value={department?.name ?? "Unavailable"}
            reference={department ? { kind: "department", id: department.id } : null}
            onSelectEntity={onSelectEntity}
          />
        </div>
      </motion.div>
    );
  }

  const alert = selectedEntityData as {
    id: string;
    title: string;
    detail: string;
    level: string;
    sourceEntityId: string;
  };

  return (
    <motion.div
      key={alert.id}
      initial={{ opacity: 0.65, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="studio-panel rounded-[var(--panel-radius)] p-4"
    >
      <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">{entityType}</div>
      <div className="mt-3 truncate font-display text-[clamp(1rem,1vw,1.35rem)] text-white">{alert.title}</div>
      <p className="mt-3 text-sm leading-6 text-studio-mist">{alert.detail}</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Metric label="ID" value={alert.id} />
        <Metric label="Level" value={alert.level} />
        <Metric label="Source" value={alert.sourceEntityId} />
      </div>
    </motion.div>
  );
}
