import type {
  ActivityEvent,
  Alert,
  Decision,
  Department,
  DigitalEmployee,
  EntityReference,
  Room,
  SelectedEntityKind,
  StudioSnapshot,
  Task,
  Workflow,
  WorkflowRoute,
  Workstation,
} from "@/types/studio";

interface StudioRegistry {
  departmentsById: Map<string, Department>;
  roomsById: Map<string, Room>;
  workstationsById: Map<string, Workstation>;
  employeesById: Map<string, DigitalEmployee>;
  workflowsById: Map<string, Workflow>;
  workflowRoutesById: Map<string, WorkflowRoute>;
  tasksById: Map<string, Task>;
  decisionsById: Map<string, Decision>;
  alertsById: Map<string, Alert>;
  activitiesById: Map<string, ActivityEvent>;
  getDepartmentById: (id: string) => Department | undefined;
  getRoomById: (id: string) => Room | undefined;
  getWorkstationById: (id: string) => Workstation | undefined;
  getEmployeeById: (id: string) => DigitalEmployee | undefined;
  getWorkflowById: (id: string) => Workflow | undefined;
  getTaskById: (id: string) => Task | undefined;
  getDecisionById: (id: string) => Decision | undefined;
  getAlertById: (id: string) => Alert | undefined;
  getEmployeesForRoom: (roomId: string) => DigitalEmployee[];
  getWorkstationsForRoom: (roomId: string) => Workstation[];
  getTasksForEmployee: (employeeId: string) => Task[];
  getWorkflowsForDepartment: (departmentId: string) => Workflow[];
  getActivitiesForEntity: (entityId: string) => ActivityEvent[];
  getRouteForWorkflow: (workflowId: string) => WorkflowRoute | undefined;
  getSelectedEntity: (reference: EntityReference | null) => unknown | null;
  getRelatedEntities: (reference: EntityReference | null) => {
    roomIds: string[];
    employeeIds: string[];
    workflowIds: string[];
    departmentIds: string[];
  };
}

function buildMap<T extends { id: string }>(items: readonly T[]) {
  return new Map(items.map((item) => [item.id, item] as const));
}

export function createStudioRegistry(snapshot: StudioSnapshot): StudioRegistry {
  const departmentsById = buildMap(snapshot.departments);
  const roomsById = buildMap(snapshot.rooms);
  const workstationsById = buildMap(snapshot.workstations);
  const employeesById = buildMap(snapshot.digitalEmployees);
  const workflowsById = buildMap(snapshot.workflows);
  const workflowRoutesById = buildMap(snapshot.workflowRoutes);
  const tasksById = buildMap(snapshot.tasks);
  const decisionsById = buildMap(snapshot.decisions);
  const alertsById = buildMap(snapshot.alerts);
  const activitiesById = buildMap(snapshot.activities);

  const getDepartmentById = (id: string) => departmentsById.get(id);
  const getRoomById = (id: string) => roomsById.get(id);
  const getWorkstationById = (id: string) => workstationsById.get(id);
  const getEmployeeById = (id: string) => employeesById.get(id);
  const getWorkflowById = (id: string) => workflowsById.get(id);
  const getTaskById = (id: string) => tasksById.get(id);
  const getDecisionById = (id: string) => decisionsById.get(id);
  const getAlertById = (id: string) => alertsById.get(id);

  const getEmployeesForRoom = (roomId: string) =>
    snapshot.digitalEmployees.filter((employee) => employee.roomId === roomId);
  const getWorkstationsForRoom = (roomId: string) =>
    snapshot.workstations.filter((workstation) => workstation.roomId === roomId);
  const getTasksForEmployee = (employeeId: string) =>
    snapshot.tasks.filter((task) => task.assignedEmployeeId === employeeId);
  const getWorkflowsForDepartment = (departmentId: string) =>
    snapshot.workflows.filter(
      (workflow) =>
        workflow.sourceDepartmentId === departmentId || workflow.destinationDepartmentId === departmentId,
    );
  const getActivitiesForEntity = (entityId: string) =>
    snapshot.activities.filter(
      (activity) =>
        activity.sourceEntityId === entityId || activity.relatedEntityIds.includes(entityId),
    );
  const getRouteForWorkflow = (workflowId: string) =>
    snapshot.workflowRoutes.find((route) => route.workflowId === workflowId);

  const getSelectedEntity = (reference: EntityReference | null) => {
    if (!reference) {
      return null;
    }

    switch (reference.kind) {
      case "department":
        return getDepartmentById(reference.id) ?? null;
      case "room":
        return getRoomById(reference.id) ?? null;
      case "workstation":
        return getWorkstationById(reference.id) ?? null;
      case "digital-employee":
        return getEmployeeById(reference.id) ?? null;
      case "workflow":
        return getWorkflowById(reference.id) ?? null;
      case "enterprise-core":
        return snapshot.enterpriseCore.id === reference.id ? snapshot.enterpriseCore : null;
      case "decision":
        return getDecisionById(reference.id) ?? null;
      case "alert":
        return getAlertById(reference.id) ?? null;
    }
  };

  const getRelatedEntities = (reference: EntityReference | null) => {
    const roomIds = new Set<string>();
    const employeeIds = new Set<string>();
    const workflowIds = new Set<string>();
    const departmentIds = new Set<string>();

    if (!reference) {
      return { roomIds: [], employeeIds: [], workflowIds: [], departmentIds: [] };
    }

    const entity = getSelectedEntity(reference);

    if (!entity) {
      return { roomIds: [], employeeIds: [], workflowIds: [], departmentIds: [] };
    }

    switch (reference.kind) {
      case "enterprise-core":
        snapshot.enterpriseCore.connectedDepartmentIds.forEach((id) => departmentIds.add(id));
        snapshot.enterpriseCore.activeWorkflowIds.forEach((id) => workflowIds.add(id));
        snapshot.rooms.forEach((room) => roomIds.add(room.id));
        snapshot.digitalEmployees.forEach((employee) => employeeIds.add(employee.id));
        break;
      case "department": {
        const department = entity as Department;
        departmentIds.add(department.id);
        roomIds.add(department.roomId);
        department.employeeIds.forEach((id) => employeeIds.add(id));
        department.workflowIds.forEach((id) => workflowIds.add(id));
        break;
      }
      case "room": {
        const room = entity as Room;
        roomIds.add(room.id);
        departmentIds.add(room.departmentId);
        room.activeEmployeeIds.forEach((id) => employeeIds.add(id));
        getWorkflowsForDepartment(room.departmentId).forEach((workflow) => workflowIds.add(workflow.id));
        break;
      }
      case "workstation": {
        const workstation = entity as Workstation;
        roomIds.add(workstation.roomId);
        departmentIds.add(workstation.departmentId);
        if (workstation.assignedEmployeeId) {
          employeeIds.add(workstation.assignedEmployeeId);
          getTasksForEmployee(workstation.assignedEmployeeId).forEach((task) => {
            if (task.workflowId) {
              workflowIds.add(task.workflowId);
            }
          });
        }
        break;
      }
      case "digital-employee": {
        const employee = entity as DigitalEmployee;
        roomIds.add(employee.roomId);
        departmentIds.add(employee.departmentId);
        employeeIds.add(employee.id);
        snapshot.workflows.forEach((workflow) => {
          if (workflow.relatedEmployeeIds.includes(employee.id) || workflow.ownerEmployeeId === employee.id) {
            workflowIds.add(workflow.id);
          }
        });
        break;
      }
      case "workflow": {
        const workflow = entity as Workflow;
        workflowIds.add(workflow.id);
        departmentIds.add(workflow.sourceDepartmentId);
        departmentIds.add(workflow.destinationDepartmentId);
        workflow.relatedEmployeeIds.forEach((id) => employeeIds.add(id));
        const sourceRoomId = departmentsById.get(workflow.sourceDepartmentId)?.roomId;
        const destinationRoomId = departmentsById.get(workflow.destinationDepartmentId)?.roomId;
        if (sourceRoomId) roomIds.add(sourceRoomId);
        if (destinationRoomId) roomIds.add(destinationRoomId);
        break;
      }
      case "decision": {
        const decision = entity as Decision;
        departmentIds.add(decision.departmentId);
        if (decision.relatedWorkflowId) {
          workflowIds.add(decision.relatedWorkflowId);
        }
        employeeIds.add(decision.ownerId);
        break;
      }
      case "alert": {
        const alert = entity as Alert;
        alert.relatedEntityIds.forEach((id) => {
          if (roomsById.has(id)) roomIds.add(id);
          if (employeesById.has(id)) employeeIds.add(id);
          if (workflowsById.has(id)) workflowIds.add(id);
          if (departmentsById.has(id)) departmentIds.add(id);
        });
        if (workflowsById.has(alert.sourceEntityId)) workflowIds.add(alert.sourceEntityId);
        if (employeesById.has(alert.sourceEntityId)) employeeIds.add(alert.sourceEntityId);
        break;
      }
    }

    return {
      roomIds: [...roomIds],
      employeeIds: [...employeeIds],
      workflowIds: [...workflowIds],
      departmentIds: [...departmentIds],
    };
  };

  return {
    departmentsById,
    roomsById,
    workstationsById,
    employeesById,
    workflowsById,
    workflowRoutesById,
    tasksById,
    decisionsById,
    alertsById,
    activitiesById,
    getDepartmentById,
    getRoomById,
    getWorkstationById,
    getEmployeeById,
    getWorkflowById,
    getTaskById,
    getDecisionById,
    getAlertById,
    getEmployeesForRoom,
    getWorkstationsForRoom,
    getTasksForEmployee,
    getWorkflowsForDepartment,
    getActivitiesForEntity,
    getRouteForWorkflow,
    getSelectedEntity,
    getRelatedEntities,
  };
}

export function getEntityLabel(kind: SelectedEntityKind) {
  switch (kind) {
    case "department":
      return "Department";
    case "room":
      return "Room";
    case "workstation":
      return "Workstation";
    case "digital-employee":
      return "Digital Employee";
    case "workflow":
      return "Workflow";
    case "enterprise-core":
      return "Enterprise Core";
    case "decision":
      return "Decision";
    case "alert":
      return "Alert";
  }
}
