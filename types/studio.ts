export type DeskStatus = "active" | "review" | "sync" | "watch";

export type DigitalEmployeeState =
  | "running"
  | "idle"
  | "thinking"
  | "warning"
  | "error"
  | "offline";

export type DepartmentVariant =
  | "executive"
  | "strategy"
  | "news"
  | "ai-lab"
  | "image"
  | "video"
  | "content"
  | "data"
  | "audit"
  | "revenue";

export type RouteCategory =
  | "decision"
  | "news"
  | "image"
  | "video"
  | "audit"
  | "revenue";

export type AnchorSide = "top" | "right" | "bottom" | "left";

export type WorkflowState = "stable" | "elevated" | "critical";
export type WorkflowPriority = "low" | "medium" | "high" | "urgent";
export type LifecycleState = "online" | "busy" | "warning" | "degraded" | "offline";
export type AlertLevel = "advisory" | "warning" | "critical";
export type ActivitySeverity = "info" | "success" | "warning" | "critical";
export type EnterpriseEventCategory = "runtime" | "workflow" | "task" | "decision" | "alert";
export type EnterpriseSpeed = 1 | 2 | 5 | 10;
export type TaskState = "queued" | "running" | "review" | "blocked" | "complete";
export type ViewportMode = "desktop" | "compact";
export type ActiveRightRailTab = "flow" | "activity" | "alerts" | "decisions";

export type SelectedEntityKind =
  | "department"
  | "room"
  | "workstation"
  | "digital-employee"
  | "workflow"
  | "enterprise-core"
  | "decision"
  | "alert";

export type EntityKind =
  | "enterprise"
  | SelectedEntityKind
  | "task"
  | "activity-event";

export interface EntityReference {
  kind: SelectedEntityKind;
  id: string;
}

export interface DeskPosition {
  x: number;
  y: number;
}

export interface EnterpriseOverview {
  enterpriseId: string;
  enterpriseName: string;
  enterpriseHealth: string;
  systemLoad: string;
  activeEmployees: number;
  runningWorkflows: number;
  decisionsPending: number;
  revenueToday: string;
  disclosureLabel: string;
}

export interface Enterprise {
  id: string;
  name: string;
  lifecycle: LifecycleState;
  health: string;
  primaryDepartmentIds: string[];
  roomIds: string[];
  workflowIds: string[];
  activeAlertIds: string[];
  overview: EnterpriseOverview;
}

export interface DepartmentPresentation {
  shortLabel: string;
  variant: DepartmentVariant;
  glow: string;
  floorTint: string;
  wallTint: string;
}

export interface Department {
  id: string;
  name: string;
  shortName: string;
  lifecycle: LifecycleState;
  health: string;
  roomId: string;
  employeeIds: string[];
  workflowIds: string[];
  mission: string;
  inspectorSummary: string;
  presentation: DepartmentPresentation;
}

export interface Room {
  id: string;
  departmentId: string;
  name: string;
  lifecycle: LifecycleState;
  health: string;
  gridArea: string;
  shortLabel: string;
  activityState: string;
  activeEmployeeIds: string[];
  workstationIds: string[];
  activeTaskIds: string[];
  mission: string;
  inspectorSummary: string;
  taskList: string[];
  presentation: DepartmentPresentation;
}

export interface Workstation {
  id: string;
  roomId: string;
  departmentId: string;
  name: string;
  label: string;
  lifecycle: LifecycleState;
  assignedEmployeeId: string | null;
  statusLight: DigitalEmployeeState;
  position: DeskPosition;
}

export interface DigitalEmployee {
  id: string;
  displayName: string;
  shortName: string;
  jobTitle: string;
  departmentId: string;
  roomId: string;
  workstationId: string;
  agentCategory: string;
  lifecycleState: LifecycleState;
  operationalState: DigitalEmployeeState;
  health: string;
  currentTaskId: string | null;
  queueTaskIds: string[];
  successRate: number;
  lastDecisionId: string | null;
  delegationTargetId: string | null;
  modelReference: string;
  performance24h: number[];
  presentationVariant: DepartmentVariant;
}

export interface Workflow {
  id: string;
  name: string;
  category: RouteCategory;
  state: WorkflowState;
  priority: WorkflowPriority;
  sourceDepartmentId: string;
  destinationDepartmentId: string;
  ownerEmployeeId: string | null;
  activeTaskIds: string[];
  relatedEmployeeIds: string[];
  health: string;
  throughput: string;
  visibility: "primary" | "secondary";
}

export interface WorkflowRoute {
  id: string;
  workflowId: string;
  fromRoomId: string;
  toRoomId: string;
  fromSide: AnchorSide;
  toSide: AnchorSide;
  corridorWaypoints: Array<{
    x: number;
    y: number;
  }>;
  colorToken: RouteCategory;
  visualPriority: WorkflowPriority;
  defaultVisibility: "primary" | "secondary";
}

export interface Task {
  id: string;
  name: string;
  summary: string;
  assignedEmployeeId: string | null;
  workflowId: string | null;
  state: TaskState;
  priority: WorkflowPriority;
}

export interface Decision {
  id: string;
  name: string;
  ownerId: string;
  status: "Pending" | "Approved" | "Escalated";
  subjectId: string;
  subjectKind: Exclude<EntityKind, "enterprise" | "activity-event">;
  relatedWorkflowId: string | null;
  departmentId: string;
}

export interface Alert {
  id: string;
  title: string;
  detail: string;
  level: AlertLevel;
  sourceEntityId: string;
  sourceEntityKind: EntityKind;
  relatedEntityIds: string[];
}

export interface ActivityEvent {
  id: string;
  category:
    | "agent-state"
    | "workflow-state"
    | "task-update"
    | "decision"
    | "delegation"
    | "alert"
    | "core-health";
  sourceEntityId: string;
  sourceEntityKind: EntityKind;
  timestamp: string;
  severity: ActivitySeverity;
  message: string;
  relatedEntityIds: string[];
}

export interface EnterpriseTimelineEvent {
  id: string;
  category: EnterpriseEventCategory;
  severity: ActivitySeverity;
  title: string;
  description: string;
  timestamp: string;
  relatedRoomId?: string;
  relatedEmployeeId?: string;
  relatedWorkflowId?: string;
  relatedTaskId?: string;
}

export interface EnterpriseCore {
  id: string;
  name: string;
  lifecycle: LifecycleState;
  health: string;
  load: string;
  eventThroughput: string;
  queueDepth: number;
  activeWorkflowIds: string[];
  decisionTraffic: string;
  alertLevel: AlertLevel;
  lastHeartbeatReference: string;
  connectedDepartmentIds: string[];
}

export interface StudioSnapshot {
  enterprise: Enterprise;
  enterpriseCore: EnterpriseCore;
  departments: Department[];
  rooms: Room[];
  workstations: Workstation[];
  digitalEmployees: DigitalEmployee[];
  workflows: Workflow[];
  workflowRoutes: WorkflowRoute[];
  tasks: Task[];
  decisions: Decision[];
  alerts: Alert[];
  activities: ActivityEvent[];
  timelineEvents: EnterpriseTimelineEvent[];
  kernelOperational?: KernelOperationalProjection;
}

export type KernelSectionAvailability = "AVAILABLE" | "PARTIAL" | "UNAVAILABLE";

export interface KernelOperationalProjection {
  mode: "live";
  connection: "connected";
  contractVersion: string;
  generationReference: string;
  authoritativeReferenceTime: string | null;
  runtime: {
    availability: KernelSectionAvailability;
    items: Array<{
      id: string;
      agentId: string | null;
      presence: string;
      readiness: string;
    }>;
  };
  workflows: {
    availability: KernelSectionAvailability;
    items: Array<{
      id: string;
      status: string;
      taskIds: string[];
    }>;
  };
  tasks: {
    availability: KernelSectionAvailability;
    items: Array<{
      id: string;
      workflowId: string | null;
      status: string;
    }>;
  };
  agents: {
    availability: KernelSectionAvailability;
    items: Array<{
      id: string;
      runtimeId: string | null;
      status: string;
    }>;
  };
  decisions: KernelSectionAvailability;
  alerts: KernelSectionAvailability;
}
