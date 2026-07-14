export type DeskStatus = "active" | "review" | "sync" | "watch";

export interface DeskPosition {
  x: number;
  y: number;
}

export interface Desk {
  id: string;
  name: string;
  role: string;
  status: DeskStatus;
  model: string;
  focus: string;
  clearance: string;
  efficiency: number;
  queue: number;
  position: DeskPosition;
}

export interface RoomPosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Room {
  id: string;
  name: string;
  code: string;
  tone: string;
  mission: string;
  signal: string;
  status: string;
  workflows: number;
  activeAgents: number;
  readiness: string;
  position: RoomPosition;
  desks: Desk[];
}

export interface WorkflowLink {
  id: string;
  from: string;
  to: string;
  label: string;
  state: "stable" | "elevated" | "critical";
}
