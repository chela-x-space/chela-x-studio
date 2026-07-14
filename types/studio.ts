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

export interface DeskPosition {
  x: number;
  y: number;
}

export interface Desk {
  id: string;
  label: string;
  name: string;
  title: string;
  department: string;
  status: DeskStatus;
  model: string;
  currentTask: string;
  lifecycleState: string;
  health: string;
  successRate: number;
  queueDepth: number;
  lastDecision: string;
  delegationTarget: string;
  performance24h: number[];
  queue: string[];
  position: DeskPosition;
}

export interface Room {
  id: string;
  name: string;
  shortLabel: string;
  gridArea: string;
  glow: string;
  floorTint: string;
  wallTint: string;
  activityState: string;
  health: string;
  statusTone: "healthy" | "warning" | "critical" | "decision";
  activeAgents: number;
  activeTasks: number;
  mission: string;
  inspectorSummary: string;
  taskList: string[];
  desks: Desk[];
}

export interface WorkflowLink {
  id: string;
  label: string;
  from: string;
  to: string;
  category: RouteCategory;
  state: "stable" | "elevated" | "critical";
  visibility: "primary" | "secondary";
  throughput: string;
  fromSide: AnchorSide;
  toSide: AnchorSide;
  waypoints?: Array<{
    x: number;
    y: number;
  }>;
}

export interface ActivityItem {
  id: string;
  time: string;
  headline: string;
  department: string;
  tone: "info" | "warning" | "critical" | "success";
}

export interface AlertItem {
  id: string;
  title: string;
  detail: string;
  level: "advisory" | "warning" | "critical";
}

export interface DecisionItem {
  id: string;
  title: string;
  owner: string;
  status: "Pending" | "Approved" | "Escalated";
  department: string;
}
