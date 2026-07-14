import type {
  ActivityEvent,
  Alert,
  Department,
  EnterpriseCore,
  EnterpriseOverview,
  Room,
  StudioSnapshot,
  Task,
  Workflow,
  WorkflowRoute,
  Workstation,
  DigitalEmployee,
  Decision,
} from "@/types/studio";

export interface StudioDataSource {
  getSnapshot(): StudioSnapshot;
  getEnterpriseOverview(): EnterpriseOverview;
  getDepartments(): readonly Department[];
  getRooms(): readonly Room[];
  getWorkstations(): readonly Workstation[];
  getDigitalEmployees(): readonly DigitalEmployee[];
  getWorkflows(): readonly Workflow[];
  getWorkflowRoutes(): readonly WorkflowRoute[];
  getTasks(): readonly Task[];
  getDecisions(): readonly Decision[];
  getAlerts(): readonly Alert[];
  getActivities(): readonly ActivityEvent[];
  getEnterpriseCore(): EnterpriseCore;
}
