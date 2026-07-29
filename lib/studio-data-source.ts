import type {
  ActivityEvent,
  Alert,
  Department,
  EnterpriseCore,
  EnterpriseTimelineEvent,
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
  getTimelineEvents(): readonly EnterpriseTimelineEvent[];
  getEnterpriseCore(): EnterpriseCore;
}
