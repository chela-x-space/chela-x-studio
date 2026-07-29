import type {
  KernelOperationalProjection,
  KernelSectionAvailability,
} from "../types/studio";

export const SUPPORTED_EXTERNAL_SNAPSHOT_VERSION = "external.snapshot.v1";

export interface KernelSnapshotSectionDto<T> {
  availability: KernelSectionAvailability;
  items: T[];
}

export interface KernelRuntimeSummaryDto {
  runtime_id: string;
  agent_id: string | null;
  availability: string;
  readiness: string;
}

export interface KernelWorkflowSummaryDto {
  workflow_id: string;
  status: string;
  task_ids: string[];
}

export interface KernelTaskSummaryDto {
  task_id: string;
  workflow_id: string | null;
  status: string;
}

export interface KernelAgentSummaryDto {
  agent_id: string;
  runtime_id: string | null;
  status: string;
}

export interface KernelExternalSnapshotDto {
  contract_version: string;
  generation: string;
  authoritative_reference_time: string | null;
  runtimes: KernelSnapshotSectionDto<KernelRuntimeSummaryDto>;
  workflows: KernelSnapshotSectionDto<KernelWorkflowSummaryDto>;
  tasks: KernelSnapshotSectionDto<KernelTaskSummaryDto>;
  agents: KernelSnapshotSectionDto<KernelAgentSummaryDto>;
  decisions: KernelSnapshotSectionDto<string>;
  alerts: KernelSnapshotSectionDto<string>;
}

export class KernelSnapshotMappingError extends Error {
  readonly code:
    | "INCOMPATIBLE_VERSION"
    | "INVALID_RESPONSE"
    | "REJECTED_INTAKE"
    | "DISCONNECTED";

  constructor(
    code:
      | "INCOMPATIBLE_VERSION"
      | "INVALID_RESPONSE"
      | "REJECTED_INTAKE"
      | "DISCONNECTED",
    message: string,
  ) {
    super(message);
    this.name = "KernelSnapshotMappingError";
    this.code = code;
  }
}

const availabilityValues: readonly KernelSectionAvailability[] = [
  "AVAILABLE",
  "PARTIAL",
  "UNAVAILABLE",
];

function isAvailability(value: unknown): value is KernelSectionAvailability {
  return typeof value === "string" &&
    availabilityValues.includes(value as KernelSectionAvailability);
}

function validateSection(value: unknown): value is KernelSnapshotSectionDto<unknown> {
  if (!value || typeof value !== "object") {
    return false;
  }
  const section = value as { availability?: unknown; items?: unknown };
  return isAvailability(section.availability) && Array.isArray(section.items);
}

export function parseKernelExternalSnapshot(value: unknown): KernelExternalSnapshotDto {
  if (!value || typeof value !== "object") {
    throw new KernelSnapshotMappingError("INVALID_RESPONSE", "Kernel snapshot response is invalid.");
  }
  const candidate = value as Record<string, unknown>;
  if (
    typeof candidate.contract_version !== "string" ||
    typeof candidate.generation !== "string" ||
    ![
      candidate.runtimes,
      candidate.workflows,
      candidate.tasks,
      candidate.agents,
      candidate.decisions,
      candidate.alerts,
    ].every(validateSection)
  ) {
    throw new KernelSnapshotMappingError("INVALID_RESPONSE", "Kernel snapshot response is incomplete.");
  }
  if (candidate.contract_version !== SUPPORTED_EXTERNAL_SNAPSHOT_VERSION) {
    throw new KernelSnapshotMappingError(
      "INCOMPATIBLE_VERSION",
      `Unsupported Kernel snapshot contract ${candidate.contract_version}.`,
    );
  }
  return candidate as unknown as KernelExternalSnapshotDto;
}

export function mapKernelOperationalProjection(
  snapshot: KernelExternalSnapshotDto,
): KernelOperationalProjection {
  const runtime = snapshot.runtimes.items[0] ?? null;
  return {
    mode: "live",
    connection: "connected",
    contractVersion: snapshot.contract_version,
    generationReference: snapshot.generation,
    authoritativeReferenceTime: snapshot.authoritative_reference_time,
    runtime: {
      availability: snapshot.runtimes.availability,
      id: runtime?.runtime_id ?? null,
      agentId: runtime?.agent_id ?? null,
      presence: runtime?.availability ?? null,
      readiness: runtime?.readiness ?? null,
    },
    workflows: {
      availability: snapshot.workflows.availability,
      ids: snapshot.workflows.items.map((item) => item.workflow_id),
    },
    tasks: {
      availability: snapshot.tasks.availability,
      ids: snapshot.tasks.items.map((item) => item.task_id),
    },
    agents: {
      availability: snapshot.agents.availability,
      ids: snapshot.agents.items.map((item) => item.agent_id),
    },
    decisions: snapshot.decisions.availability,
    alerts: snapshot.alerts.availability,
  };
}
