import { createStudioRegistry, getEntityLabel } from "@/lib/studio-selectors";
import type {
  DigitalEmployee,
  EnterpriseTimelineEvent,
  EntityReference,
  StudioSnapshot,
  Task,
  Workflow,
} from "@/types/studio";

export interface InspectorDetail {
  label: string;
  value: string;
  reference?: EntityReference;
}

export interface InspectorWorkflow {
  id: string;
  name: string;
  status: string;
  stage: string;
  sourceRoom: string;
  destinationRoom: string;
  employees: string[];
  throughput: string;
}

export interface InspectorTask {
  id: string;
  title: string;
  status: string;
  priority: string;
  employee: string | null;
  workflow: string | null;
}

export interface MissionInspectorModel {
  id: string;
  name: string;
  entityType: string;
  status: string;
  purpose: string;
  containingRoom: string | null;
  workflows: InspectorWorkflow[];
  tasks: InspectorTask[];
  events: EnterpriseTimelineEvent[];
  details: InspectorDetail[];
  metadata: InspectorDetail[];
}

function uniqueById<T extends { id: string }>(items: T[]) {
  return [...new Map(items.map((item) => [item.id, item])).values()];
}

function workflowStage(workflow: Workflow) {
  if (workflow.state === "critical") return "Escalation gate";
  if (workflow.state === "elevated") return "Review lane";
  return "Active transfer";
}

function workflowsForEmployee(employeeId: string, snapshot: StudioSnapshot) {
  return snapshot.workflows.filter(
    (workflow) =>
      workflow.ownerEmployeeId === employeeId ||
      workflow.relatedEmployeeIds.includes(employeeId),
  );
}

function tasksForWorkflows(workflows: Workflow[], snapshot: StudioSnapshot) {
  const workflowIds = new Set(workflows.map((workflow) => workflow.id));
  const taskIds = new Set(workflows.flatMap((workflow) => workflow.activeTaskIds));
  return snapshot.tasks.filter(
    (task) =>
      taskIds.has(task.id) ||
      (task.workflowId !== null && workflowIds.has(task.workflowId)),
  );
}

function presentWorkflow(
  workflow: Workflow,
  registry: ReturnType<typeof createStudioRegistry>,
): InspectorWorkflow {
  const sourceDepartment = registry.getDepartmentById(workflow.sourceDepartmentId);
  const destinationDepartment = registry.getDepartmentById(workflow.destinationDepartmentId);

  return {
    id: workflow.id,
    name: workflow.name,
    status: workflow.state,
    stage: workflowStage(workflow),
    sourceRoom: sourceDepartment
      ? registry.getRoomById(sourceDepartment.roomId)?.name ?? sourceDepartment.name
      : "Unavailable",
    destinationRoom: destinationDepartment
      ? registry.getRoomById(destinationDepartment.roomId)?.name ?? destinationDepartment.name
      : "Unavailable",
    employees: workflow.relatedEmployeeIds
      .map((employeeId) => registry.getEmployeeById(employeeId)?.displayName)
      .filter((name): name is string => Boolean(name))
      .slice(0, 4),
    throughput: workflow.throughput,
  };
}

function presentTask(
  task: Task,
  registry: ReturnType<typeof createStudioRegistry>,
): InspectorTask {
  return {
    id: task.id,
    title: task.name,
    status: task.state,
    priority: task.priority,
    employee: task.assignedEmployeeId
      ? registry.getEmployeeById(task.assignedEmployeeId)?.displayName ?? null
      : null,
    workflow: task.workflowId
      ? registry.getWorkflowById(task.workflowId)?.name ?? null
      : null,
  };
}

function relevantEvents(
  reference: EntityReference,
  roomIds: string[],
  employeeIds: string[],
  workflowIds: string[],
  taskIds: string[],
  snapshot: StudioSnapshot,
) {
  const rooms = new Set(roomIds);
  const employees = new Set(employeeIds);
  const workflows = new Set(workflowIds);
  const tasks = new Set(taskIds);

  return snapshot.timelineEvents
    .filter(
      (event) =>
        (event.relatedRoomId !== undefined && rooms.has(event.relatedRoomId)) ||
        (event.relatedEmployeeId !== undefined && employees.has(event.relatedEmployeeId)) ||
        (event.relatedWorkflowId !== undefined && workflows.has(event.relatedWorkflowId)) ||
        (event.relatedTaskId !== undefined && tasks.has(event.relatedTaskId)) ||
        (reference.kind === "enterprise-core" && event.category === "runtime"),
    )
    .sort((left, right) => Date.parse(right.timestamp) - Date.parse(left.timestamp))
    .slice(0, 4);
}

function employeeTasks(employee: DigitalEmployee, snapshot: StudioSnapshot) {
  const taskIds = new Set([
    ...(employee.currentTaskId ? [employee.currentTaskId] : []),
    ...employee.queueTaskIds,
  ]);
  return snapshot.tasks.filter(
    (task) => task.assignedEmployeeId === employee.id || taskIds.has(task.id),
  );
}

export function buildMissionInspectorModel(
  reference: EntityReference | null,
  snapshot: StudioSnapshot,
  registry: ReturnType<typeof createStudioRegistry>,
): MissionInspectorModel | null {
  if (!reference || !registry.getSelectedEntity(reference)) {
    return null;
  }

  let name = reference.id;
  let status = "Available";
  let purpose = "Operational enterprise entity.";
  let containingRoom: string | null = null;
  let workflows: Workflow[] = [];
  let tasks: Task[] = [];
  let roomIds: string[] = [];
  let employeeIds: string[] = [];
  let details: InspectorDetail[] = [];
  let metadata: InspectorDetail[] = [{ label: "Entity ID", value: reference.id }];

  if (reference.kind === "room") {
    const room = registry.getRoomById(reference.id);
    if (!room) return null;
    const department = registry.getDepartmentById(room.departmentId);
    name = room.name;
    status = room.lifecycle;
    purpose = room.inspectorSummary;
    containingRoom = room.name;
    roomIds = [room.id];
    employeeIds = room.activeEmployeeIds;
    workflows = snapshot.workflows.filter(
      (workflow) =>
        workflow.sourceDepartmentId === room.departmentId ||
        workflow.destinationDepartmentId === room.departmentId,
    );
    tasks = snapshot.tasks.filter(
      (task) =>
        room.activeTaskIds.includes(task.id) ||
        (task.assignedEmployeeId !== null &&
          room.activeEmployeeIds.includes(task.assignedEmployeeId)),
    );
    details = [
      { label: "Room Function", value: room.mission },
      { label: "Active Employees", value: String(room.activeEmployeeIds.length) },
      { label: "Active Workflows", value: String(workflows.length) },
      { label: "Operational State", value: room.activityState },
    ];
    metadata.push(
      { label: "Health", value: room.health },
      {
        label: "Department",
        value: department?.name ?? "Unavailable",
        reference: department ? { kind: "department", id: department.id } : undefined,
      },
    );
  } else if (reference.kind === "digital-employee") {
    const employee = registry.getEmployeeById(reference.id);
    if (!employee) return null;
    const room = registry.getRoomById(employee.roomId);
    const currentTask = employee.currentTaskId
      ? registry.getTaskById(employee.currentTaskId)
      : undefined;
    name = employee.displayName;
    status = employee.operationalState;
    purpose = employee.jobTitle;
    containingRoom = room?.name ?? null;
    roomIds = [employee.roomId];
    employeeIds = [employee.id];
    workflows = workflowsForEmployee(employee.id, snapshot);
    tasks = employeeTasks(employee, snapshot);
    details = [
      { label: "Role", value: employee.jobTitle },
      { label: "Current Assignment", value: currentTask?.name ?? "No current assignment" },
      {
        label: "Room",
        value: room?.name ?? "Unavailable",
        reference: room ? { kind: "room", id: room.id } : undefined,
      },
      { label: "Current Status", value: employee.operationalState },
      {
        label: "Related Workflow",
        value: workflows[0]?.name ?? "No related workflow",
        reference: workflows[0] ? { kind: "workflow", id: workflows[0].id } : undefined,
      },
    ];
    metadata.push(
      { label: "Health", value: employee.health },
      { label: "Model", value: employee.modelReference },
      { label: "Queue Depth", value: String(employee.queueTaskIds.length) },
    );
  } else if (reference.kind === "workstation") {
    const workstation = registry.getWorkstationById(reference.id);
    if (!workstation) return null;
    const room = registry.getRoomById(workstation.roomId);
    const employee = workstation.assignedEmployeeId
      ? registry.getEmployeeById(workstation.assignedEmployeeId)
      : undefined;
    name = workstation.name;
    status = workstation.statusLight;
    purpose = employee
      ? `Operational workstation assigned to ${employee.displayName}.`
      : "Unassigned enterprise workstation.";
    containingRoom = room?.name ?? null;
    roomIds = [workstation.roomId];
    employeeIds = employee ? [employee.id] : [];
    workflows = employee ? workflowsForEmployee(employee.id, snapshot) : [];
    tasks = employee ? employeeTasks(employee, snapshot) : [];
    details = [
      { label: "Workstation", value: workstation.name },
      {
        label: "Room",
        value: room?.name ?? "Unavailable",
        reference: room ? { kind: "room", id: room.id } : undefined,
      },
      {
        label: "Assigned Employee",
        value: employee?.displayName ?? "Unassigned",
        reference: employee
          ? { kind: "digital-employee", id: employee.id }
          : undefined,
      },
      { label: "Operational Status", value: workstation.statusLight },
    ];
    metadata.push({ label: "Lifecycle", value: workstation.lifecycle });
  } else if (reference.kind === "workflow") {
    const workflow = registry.getWorkflowById(reference.id);
    if (!workflow) return null;
    const sourceDepartment = registry.getDepartmentById(workflow.sourceDepartmentId);
    const destinationDepartment = registry.getDepartmentById(workflow.destinationDepartmentId);
    const sourceRoom = sourceDepartment
      ? registry.getRoomById(sourceDepartment.roomId)
      : undefined;
    const destinationRoom = destinationDepartment
      ? registry.getRoomById(destinationDepartment.roomId)
      : undefined;
    name = workflow.name;
    status = workflow.state;
    purpose = `${sourceRoom?.name ?? "Source"} to ${destinationRoom?.name ?? "destination"} operational route.`;
    workflows = [workflow];
    tasks = tasksForWorkflows(workflows, snapshot);
    roomIds = [sourceRoom?.id, destinationRoom?.id].filter(
      (id): id is string => Boolean(id),
    );
    employeeIds = workflow.relatedEmployeeIds;
    details = [
      { label: "Workflow Description", value: purpose },
      { label: "Current Stage", value: workflowStage(workflow) },
      { label: "Involved Rooms", value: roomIds.map((id) => registry.getRoomById(id)?.name).filter(Boolean).join(" → ") },
      {
        label: "Involved Employees",
        value:
          workflow.relatedEmployeeIds
            .map((id) => registry.getEmployeeById(id)?.displayName)
            .filter(Boolean)
            .slice(0, 4)
            .join(", ") || "No assigned employees",
      },
      { label: "Status", value: workflow.state },
    ];
    metadata.push(
      { label: "Priority", value: workflow.priority },
      { label: "Route Health", value: workflow.health },
      { label: "Throughput", value: workflow.throughput },
    );
  } else if (reference.kind === "enterprise-core") {
    const core = snapshot.enterpriseCore;
    name = core.name;
    status = core.lifecycle;
    purpose = "Runtime coordination and workflow routing hub for the enterprise.";
    workflows = snapshot.workflows.filter((workflow) =>
      core.activeWorkflowIds.includes(workflow.id),
    );
    tasks = tasksForWorkflows(workflows, snapshot);
    roomIds = snapshot.rooms.map((room) => room.id);
    employeeIds = snapshot.digitalEmployees.map((employee) => employee.id);
    const latestEvent = [...snapshot.timelineEvents].sort(
      (left, right) => Date.parse(right.timestamp) - Date.parse(left.timestamp),
    )[0];
    details = [
      { label: "Reactor Status", value: core.lifecycle },
      { label: "Latest Enterprise Event", value: latestEvent?.title ?? "No enterprise events" },
      { label: "Active Workflow Count", value: String(workflows.length) },
      { label: "Active Task Count", value: String(tasks.length) },
    ];
    metadata.push(
      { label: "Health", value: core.health },
      { label: "Load", value: core.load },
      { label: "Queue Depth", value: String(core.queueDepth) },
    );
  } else if (reference.kind === "department") {
    const department = registry.getDepartmentById(reference.id);
    if (!department) return null;
    const room = registry.getRoomById(department.roomId);
    name = department.name;
    status = department.lifecycle;
    purpose = department.mission;
    containingRoom = room?.name ?? null;
    roomIds = [department.roomId];
    employeeIds = department.employeeIds;
    workflows = snapshot.workflows.filter(
      (workflow) =>
        workflow.sourceDepartmentId === department.id ||
        workflow.destinationDepartmentId === department.id,
    );
    tasks = snapshot.tasks.filter(
      (task) =>
        task.assignedEmployeeId !== null &&
        department.employeeIds.includes(task.assignedEmployeeId),
    );
    details = [
      { label: "Mission", value: department.mission },
      { label: "Employees", value: String(department.employeeIds.length) },
      { label: "Workflows", value: String(workflows.length) },
    ];
    metadata.push({ label: "Health", value: department.health });
  } else if (reference.kind === "decision") {
    const decision = registry.getDecisionById(reference.id);
    if (!decision) return null;
    const employee = registry.getEmployeeById(decision.ownerId);
    const workflow = decision.relatedWorkflowId
      ? registry.getWorkflowById(decision.relatedWorkflowId)
      : undefined;
    name = decision.name;
    status = decision.status;
    purpose = "Enterprise decision and approval record.";
    workflows = workflow ? [workflow] : [];
    tasks = tasksForWorkflows(workflows, snapshot);
    employeeIds = employee ? [employee.id] : [];
    roomIds = employee ? [employee.roomId] : [];
    details = [
      {
        label: "Owner",
        value: employee?.displayName ?? "Unavailable",
        reference: employee
          ? { kind: "digital-employee", id: employee.id }
          : undefined,
      },
      {
        label: "Related Workflow",
        value: workflow?.name ?? "No related workflow",
        reference: workflow ? { kind: "workflow", id: workflow.id } : undefined,
      },
    ];
  } else {
    const alert = registry.getAlertById(reference.id);
    if (!alert) return null;
    name = alert.title;
    status = alert.level;
    purpose = alert.detail;
    const related = registry.getRelatedEntities(reference);
    roomIds = related.roomIds;
    employeeIds = related.employeeIds;
    workflows = related.workflowIds
      .map((id) => registry.getWorkflowById(id))
      .filter((workflow): workflow is Workflow => Boolean(workflow));
    tasks = tasksForWorkflows(workflows, snapshot);
    details = [
      { label: "Alert Detail", value: alert.detail },
      { label: "Source Entity", value: alert.sourceEntityId },
    ];
  }

  const workflowIds = workflows.map((workflow) => workflow.id);
  const taskIds = tasks.map((task) => task.id);

  return {
    id: reference.id,
    name,
    entityType: getEntityLabel(reference.kind),
    status,
    purpose,
    containingRoom,
    workflows: uniqueById(workflows)
      .slice(0, 3)
      .map((workflow) => presentWorkflow(workflow, registry)),
    tasks: uniqueById(tasks)
      .filter((task) => task.state !== "complete")
      .slice(0, 4)
      .map((task) => presentTask(task, registry)),
    events: relevantEvents(
      reference,
      roomIds,
      employeeIds,
      workflowIds,
      taskIds,
      snapshot,
    ),
    details,
    metadata,
  };
}
