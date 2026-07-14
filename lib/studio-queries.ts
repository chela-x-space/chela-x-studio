import { mockStudioDataSource } from "@/lib/mock-studio-data-source";
import { createStudioRegistry } from "@/lib/studio-selectors";
import type {
  ActivityEvent,
  Alert,
  Decision,
  Department,
  DigitalEmployee,
  EnterpriseCore,
  EnterpriseOverview,
  StudioSnapshot,
  Task,
  Workflow,
} from "@/types/studio";

export interface PolicyRecord {
  id: string;
  name: string;
  effect: string;
  scope: string;
  status: "Active" | "Reviewing" | "Advisory";
  relatedDepartmentIds: string[];
  evaluationReference: string;
}

export interface RevenueSummary {
  today: string;
  periodSummary: string;
  byDepartment: Array<{ departmentId: string; departmentName: string; value: string }>;
  byWorkflow: Array<{ workflowId: string; workflowName: string; value: string }>;
  trend: number[];
}

export interface ReportRecord {
  id: string;
  name: string;
  status: "Ready" | "Generating" | "Draft";
  createdAt: string;
  scope: string;
}

export interface DashboardSnapshot {
  overview: EnterpriseOverview;
  core: EnterpriseCore;
  departments: Department[];
  employees: DigitalEmployee[];
  workflows: Workflow[];
  tasks: Task[];
  decisions: Decision[];
  alerts: Alert[];
  activities: ActivityEvent[];
  revenue: RevenueSummary;
}

function getContext() {
  const snapshot = mockStudioDataSource.getSnapshot();
  const registry = createStudioRegistry(snapshot);
  return { snapshot, registry };
}

export function getStudioSnapshot(): StudioSnapshot {
  return mockStudioDataSource.getSnapshot();
}

export function getStudioRegistry() {
  return createStudioRegistry(getStudioSnapshot());
}

export function getEnterpriseOverview() {
  return mockStudioDataSource.getEnterpriseOverview();
}

export function getEnterpriseCore() {
  return mockStudioDataSource.getEnterpriseCore();
}

export function getDepartments() {
  return mockStudioDataSource.getDepartments();
}

export function getRooms() {
  return mockStudioDataSource.getRooms();
}

export function getAgents() {
  return mockStudioDataSource.getDigitalEmployees();
}

export function getAgentById(agentId: string) {
  return getStudioRegistry().getEmployeeById(agentId);
}

export function getWorkflows() {
  return mockStudioDataSource.getWorkflows();
}

export function getWorkflowById(workflowId: string) {
  return getStudioRegistry().getWorkflowById(workflowId);
}

export function getTasks() {
  return mockStudioDataSource.getTasks();
}

export function getTaskById(taskId: string) {
  return getStudioRegistry().getTaskById(taskId);
}

export function getDecisions() {
  return mockStudioDataSource.getDecisions();
}

export function getDecisionById(decisionId: string) {
  return getStudioRegistry().getDecisionById(decisionId);
}

export function getAlerts() {
  return mockStudioDataSource.getAlerts();
}

export function getActivities() {
  return mockStudioDataSource.getActivities();
}

export function getDashboardSnapshot(): DashboardSnapshot {
  return {
    overview: getEnterpriseOverview(),
    core: getEnterpriseCore(),
    departments: [...getDepartments()],
    employees: [...getAgents()],
    workflows: [...getWorkflows()],
    tasks: [...getTasks()],
    decisions: [...getDecisions()],
    alerts: [...getAlerts()],
    activities: [...getActivities()],
    revenue: getRevenueSummary(),
  };
}

export function getPolicies(): PolicyRecord[] {
  const departments = getDepartments();

  return [
    {
      id: "pol-governance-001",
      name: "Executive Approval Escalation",
      effect: "Requires CEO Office review for urgent multi-department approvals.",
      scope: "Strategy, Revenue, Audit",
      status: "Active",
      relatedDepartmentIds: ["dep-ceo", "dep-strategy", "dep-revenue", "dep-audit"],
      evaluationReference: "POL-EVAL-EXEC-14",
    },
    {
      id: "pol-editorial-002",
      name: "Editorial Verification Gate",
      effect: "Routes high-risk news outputs through Audit before publication.",
      scope: "News, Content, Audit",
      status: "Reviewing",
      relatedDepartmentIds: ["dep-news", "dep-content", "dep-audit"],
      evaluationReference: "POL-EVAL-NEWS-08",
    },
    {
      id: "pol-model-003",
      name: "Model Output Safety Band",
      effect: "Adds image and video guardrails during elevated alert conditions.",
      scope: departments
        .filter((department) =>
          ["dep-ai-lab", "dep-image", "dep-video"].includes(department.id),
        )
        .map((department) => department.shortName)
        .join(", "),
      status: "Advisory",
      relatedDepartmentIds: ["dep-ai-lab", "dep-image", "dep-video"],
      evaluationReference: "POL-EVAL-MM-05",
    },
  ];
}

export function getRevenueSummary(): RevenueSummary {
  const workflows = getWorkflows();
  const departments = getDepartments();

  return {
    today: "$124.8K",
    periodSummary: "Current period tracking 8.4% above simulated plan.",
    byDepartment: departments
      .filter((department) => ["dep-revenue", "dep-content", "dep-video", "dep-image"].includes(department.id))
      .map((department, index) => ({
        departmentId: department.id,
        departmentName: department.name,
        value: [`$48K`, `$31K`, `$28K`, `$17.8K`][index] ?? "$12K",
      })),
    byWorkflow: workflows.slice(0, 4).map((workflow, index) => ({
      workflowId: workflow.id,
      workflowName: workflow.name,
      value: [`$36K`, `$29K`, `$24K`, `$18K`][index] ?? "$12K",
    })),
    trend: [62, 66, 64, 69, 74, 78, 82, 88, 92, 95, 101, 108],
  };
}

export function getReports(): ReportRecord[] {
  return [
    {
      id: "rpt-enterprise-01",
      name: "Enterprise Health Digest",
      status: "Ready",
      createdAt: "2026-07-14 08:15",
      scope: "Enterprise",
    },
    {
      id: "rpt-ops-02",
      name: "Workflow Throughput Review",
      status: "Generating",
      createdAt: "2026-07-14 07:40",
      scope: "Operations",
    },
    {
      id: "rpt-audit-03",
      name: "Audit Escalation Snapshot",
      status: "Draft",
      createdAt: "2026-07-14 06:55",
      scope: "Audit & Compliance",
    },
  ];
}

export function getRelatedTasksForDecision(decisionId: string) {
  const decision = getDecisionById(decisionId);
  if (!decision?.relatedWorkflowId) {
    return [];
  }

  return getTasks().filter((task) => task.workflowId === decision.relatedWorkflowId);
}

export function getAgentDetail(agentId: string) {
  const { registry } = getContext();
  const agent = registry.getEmployeeById(agentId);

  if (!agent) {
    return null;
  }

  return {
    agent,
    department: registry.getDepartmentById(agent.departmentId),
    room: registry.getRoomById(agent.roomId),
    workstation: registry.getWorkstationById(agent.workstationId),
    currentTask: agent.currentTaskId ? registry.getTaskById(agent.currentTaskId) : null,
    queuedTasks: agent.queueTaskIds
      .map((taskId) => registry.getTaskById(taskId))
      .filter((task): task is Task => Boolean(task)),
    relatedWorkflows: getWorkflows().filter(
      (workflow) =>
        workflow.ownerEmployeeId === agent.id || workflow.relatedEmployeeIds.includes(agent.id),
    ),
    lastDecision: agent.lastDecisionId ? registry.getDecisionById(agent.lastDecisionId) : null,
    delegationTarget: agent.delegationTargetId
      ? registry.getEmployeeById(agent.delegationTargetId) ??
        registry.getDepartmentById(agent.delegationTargetId)
      : null,
    activities: registry.getActivitiesForEntity(agent.id),
  };
}

export function getWorkflowDetail(workflowId: string) {
  const { registry } = getContext();
  const workflow = registry.getWorkflowById(workflowId);

  if (!workflow) {
    return null;
  }

  return {
    workflow,
    sourceDepartment: registry.getDepartmentById(workflow.sourceDepartmentId),
    destinationDepartment: registry.getDepartmentById(workflow.destinationDepartmentId),
    owner: workflow.ownerEmployeeId ? registry.getEmployeeById(workflow.ownerEmployeeId) : null,
    route: registry.getRouteForWorkflow(workflow.id) ?? null,
    activeTasks: workflow.activeTaskIds
      .map((taskId) => registry.getTaskById(taskId))
      .filter((task): task is Task => Boolean(task)),
    relatedEmployees: workflow.relatedEmployeeIds
      .map((employeeId) => registry.getEmployeeById(employeeId))
      .filter((employee): employee is DigitalEmployee => Boolean(employee)),
    relatedDecisions: getDecisions().filter((decision) => decision.relatedWorkflowId === workflow.id),
    activities: registry.getActivitiesForEntity(workflow.id),
  };
}

export function getTaskDetail(taskId: string) {
  const { registry } = getContext();
  const task = registry.getTaskById(taskId);

  if (!task) {
    return null;
  }

  const relatedDecision = getDecisions().find(
    (decision) => decision.relatedWorkflowId && decision.relatedWorkflowId === task.workflowId,
  );

  return {
    task,
    assignedEmployee: task.assignedEmployeeId
      ? registry.getEmployeeById(task.assignedEmployeeId)
      : null,
    workflow: task.workflowId ? registry.getWorkflowById(task.workflowId) : null,
    relatedDecision: relatedDecision ?? null,
    activities: registry
      .getActivitiesForEntity(task.id)
      .concat(task.workflowId ? registry.getActivitiesForEntity(task.workflowId) : [])
      .slice(0, 6),
  };
}

export function getDecisionDetail(decisionId: string) {
  const { registry } = getContext();
  const decision = registry.getDecisionById(decisionId);

  if (!decision) {
    return null;
  }

  const relatedWorkflow = decision.relatedWorkflowId
    ? registry.getWorkflowById(decision.relatedWorkflowId)
    : null;
  const relatedTask = decision.relatedWorkflowId
    ? getTasks().find((task) => task.workflowId === decision.relatedWorkflowId) ?? null
    : null;

  return {
    decision,
    owner: registry.getEmployeeById(decision.ownerId) ?? null,
    relatedWorkflow,
    relatedTask,
    activities: registry.getActivitiesForEntity(decision.id),
  };
}
