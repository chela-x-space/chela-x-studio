import type {
  KernelOperationalProjection,
  KernelSectionAvailability,
} from "../types/studio.ts";

export type OperationalEntityKind = "runtime" | "workflow" | "task" | "agent";

export interface OperationalSelection {
  kind: OperationalEntityKind;
  id: string;
}

export interface OperationalEntity {
  kind: OperationalEntityKind;
  id: string;
  status: string;
  availability: KernelSectionAvailability;
  relationships: Array<{ label: string; kind: OperationalEntityKind; id: string }>;
  fields: Array<{ label: string; value: string | null }>;
}

export interface KernelOperationalViewModel {
  generation: string;
  contractVersion: string;
  authoritativeReferenceTime: string | null;
  sections: Array<{
    kind: OperationalEntityKind;
    label: string;
    availability: KernelSectionAvailability;
    entities: OperationalEntity[];
  }>;
  decisions: KernelSectionAvailability;
  alerts: KernelSectionAvailability;
}

const byId = <T extends { id: string }>(left: T, right: T) =>
  left.id.localeCompare(right.id);

export function createKernelOperationalViewModel(
  projection: KernelOperationalProjection,
): KernelOperationalViewModel {
  const runtimes = projection.runtime.items.map<OperationalEntity>((runtime) => ({
    kind: "runtime",
    id: runtime.id,
    status: runtime.readiness,
    availability: projection.runtime.availability,
    relationships: runtime.agentId
      ? [{ label: "Agent reference", kind: "agent", id: runtime.agentId }]
      : [],
    fields: [
      { label: "Presence", value: runtime.presence },
      { label: "Readiness", value: runtime.readiness },
      { label: "Agent reference", value: runtime.agentId },
    ],
  })).sort(byId);
  const workflows = projection.workflows.items.map<OperationalEntity>((workflow) => ({
    kind: "workflow",
    id: workflow.id,
    status: workflow.status,
    availability: projection.workflows.availability,
    relationships: [...workflow.taskIds].sort().map((id) => ({
      label: "Task reference",
      kind: "task" as const,
      id,
    })),
    fields: [
      { label: "Status", value: workflow.status },
      { label: "Current generation", value: projection.generationReference },
    ],
  })).sort(byId);
  const tasks = projection.tasks.items.map<OperationalEntity>((task) => ({
    kind: "task",
    id: task.id,
    status: task.status,
    availability: projection.tasks.availability,
    relationships: task.workflowId
      ? [{ label: "Workflow reference", kind: "workflow", id: task.workflowId }]
      : [],
    fields: [
      { label: "Status", value: task.status },
      { label: "Workflow reference", value: task.workflowId },
    ],
  })).sort(byId);
  const agents = projection.agents.items.map<OperationalEntity>((agent) => ({
    kind: "agent",
    id: agent.id,
    status: agent.status,
    availability: projection.agents.availability,
    relationships: agent.runtimeId
      ? [{ label: "Runtime reference", kind: "runtime", id: agent.runtimeId }]
      : [],
    fields: [
      { label: "Status", value: agent.status },
      { label: "Runtime reference", value: agent.runtimeId },
    ],
  })).sort(byId);

  return {
    generation: projection.generationReference,
    contractVersion: projection.contractVersion,
    authoritativeReferenceTime: projection.authoritativeReferenceTime,
    sections: [
      { kind: "runtime", label: "Runtimes", availability: projection.runtime.availability, entities: runtimes },
      { kind: "workflow", label: "Workflows", availability: projection.workflows.availability, entities: workflows },
      { kind: "task", label: "Tasks", availability: projection.tasks.availability, entities: tasks },
      { kind: "agent", label: "Agents", availability: projection.agents.availability, entities: agents },
    ],
    decisions: projection.decisions,
    alerts: projection.alerts,
  };
}

export function findOperationalEntity(
  model: KernelOperationalViewModel,
  selection: OperationalSelection | null,
): OperationalEntity | null {
  if (!selection) return null;
  return model.sections
    .find((section) => section.kind === selection.kind)
    ?.entities.find((entity) => entity.id === selection.id) ?? null;
}

export function reconcileOperationalSelection(
  model: KernelOperationalViewModel,
  selection: OperationalSelection | null,
): { selection: OperationalSelection | null; removedId: string | null } {
  if (!selection || findOperationalEntity(model, selection)) {
    return { selection, removedId: null };
  }
  return { selection: null, removedId: selection.id };
}
