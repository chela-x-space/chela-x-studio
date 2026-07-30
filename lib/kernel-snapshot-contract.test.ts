import assert from "node:assert/strict";
import test from "node:test";
import {
  KernelSnapshotMappingError,
  mapKernelOperationalProjection,
  parseKernelExternalSnapshot,
} from "./kernel-snapshot-contract.ts";

const fixture = {
  contract_version: "external.snapshot.v1",
  generation: "snapshot.generation.local-0001",
  authoritative_reference_time: null,
  runtimes: {
    availability: "PARTIAL",
    items: [{
      runtime_id: "CX-RUN-000001",
      agent_id: "CX-AGT-000001",
      availability: "Registered",
      readiness: "Critical",
    }],
  },
  workflows: {
    availability: "PARTIAL",
    items: [{ workflow_id: "CX-WF-000001", status: "Running", task_ids: ["CX-TASK-000001"] }],
  },
  tasks: {
    availability: "PARTIAL",
    items: [{ task_id: "CX-TASK-000001", workflow_id: "CX-WF-000001", status: "authoritative.workflow-reference" }],
  },
  agents: {
    availability: "PARTIAL",
    items: [{ agent_id: "CX-AGT-000001", runtime_id: "CX-RUN-000001", status: "Registered" }],
  },
  decisions: { availability: "UNAVAILABLE", items: [] },
  alerts: { availability: "UNAVAILABLE", items: [] },
};

test("maps authoritative values without fabricating unavailable families or time", () => {
  const projection = mapKernelOperationalProjection(parseKernelExternalSnapshot(fixture));
  assert.equal(projection.generationReference, "snapshot.generation.local-0001");
  assert.equal(projection.runtime.items[0]?.id, "CX-RUN-000001");
  assert.equal(projection.authoritativeReferenceTime, null);
  assert.deepEqual(projection.workflows.items, [{
    id: "CX-WF-000001",
    status: "Running",
    taskIds: ["CX-TASK-000001"],
  }]);
  assert.deepEqual(projection.tasks.items, [{
    id: "CX-TASK-000001",
    workflowId: "CX-WF-000001",
    status: "authoritative.workflow-reference",
  }]);
  assert.deepEqual(projection.agents.items, [{
    id: "CX-AGT-000001",
    runtimeId: "CX-RUN-000001",
    status: "Registered",
  }]);
  assert.equal(projection.decisions, "UNAVAILABLE");
  assert.equal(projection.alerts, "UNAVAILABLE");
});

test("rejects malformed operational items instead of fabricating values", () => {
  assert.throws(
    () => parseKernelExternalSnapshot({
      ...fixture,
      tasks: {
        availability: "PARTIAL",
        items: [{ task_id: "CX-TASK-000001" }],
      },
    }),
    (error) =>
      error instanceof KernelSnapshotMappingError &&
      error.code === "INVALID_RESPONSE",
  );
});

test("rejects an incompatible snapshot without downgrade", () => {
  assert.throws(
    () => parseKernelExternalSnapshot({ ...fixture, contract_version: "external.snapshot.v2" }),
    (error) =>
      error instanceof KernelSnapshotMappingError &&
      error.code === "INCOMPATIBLE_VERSION",
  );
});

test("preserves explicit partial and missing sections", () => {
  const projection = mapKernelOperationalProjection(parseKernelExternalSnapshot({
    ...fixture,
    runtimes: { availability: "UNAVAILABLE", items: [] },
  }));
  assert.equal(projection.runtime.availability, "UNAVAILABLE");
  assert.deepEqual(projection.runtime.items, []);
});
