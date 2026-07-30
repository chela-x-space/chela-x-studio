import assert from "node:assert/strict";
import test from "node:test";
import {
  createKernelOperationalViewModel,
  findOperationalEntity,
  reconcileOperationalSelection,
} from "./kernel-operational-view-model.ts";
import type { KernelOperationalProjection } from "../types/studio.ts";

function fixture(): KernelOperationalProjection {
  return {
    mode: "live",
    connection: "connected",
    contractVersion: "external.snapshot.v1",
    generationReference: "generation.7",
    authoritativeReferenceTime: null,
    runtime: {
      availability: "PARTIAL",
      items: [
        { id: "CX-RUN-2", agentId: null, presence: "Present", readiness: "Ready" },
        { id: "CX-RUN-1", agentId: "CX-AGT-1", presence: "Present", readiness: "Ready" },
      ],
    },
    workflows: {
      availability: "PARTIAL",
      items: [
        { id: "CX-WF-2", status: "Queued", taskIds: [] },
        { id: "CX-WF-1", status: "Running", taskIds: ["CX-TASK-2", "CX-TASK-1"] },
      ],
    },
    tasks: {
      availability: "PARTIAL",
      items: [
        { id: "CX-TASK-2", workflowId: "CX-WF-1", status: "Queued" },
        { id: "CX-TASK-1", workflowId: "CX-WF-1", status: "Running" },
      ],
    },
    agents: {
      availability: "PARTIAL",
      items: [{ id: "CX-AGT-1", runtimeId: "CX-RUN-1", status: "Registered" }],
    },
    decisions: "UNAVAILABLE",
    alerts: "UNAVAILABLE",
  };
}

test("builds deterministically ordered live sections from the Studio projection", () => {
  const model = createKernelOperationalViewModel(fixture());
  assert.deepEqual(model.sections.map((section) => section.entities.map((entity) => entity.id)), [
    ["CX-RUN-1", "CX-RUN-2"],
    ["CX-WF-1", "CX-WF-2"],
    ["CX-TASK-1", "CX-TASK-2"],
    ["CX-AGT-1"],
  ]);
  assert.equal(model.generation, "generation.7");
  assert.equal(model.authoritativeReferenceTime, null);
  assert.equal(model.decisions, "UNAVAILABLE");
});

test("preserves only supplied workflow-task and agent-runtime relationships", () => {
  const model = createKernelOperationalViewModel(fixture());
  assert.deepEqual(
    findOperationalEntity(model, { kind: "workflow", id: "CX-WF-1" })?.relationships,
    [
      { label: "Task reference", kind: "task", id: "CX-TASK-1" },
      { label: "Task reference", kind: "task", id: "CX-TASK-2" },
    ],
  );
  assert.deepEqual(
    findOperationalEntity(model, { kind: "agent", id: "CX-AGT-1" })?.relationships,
    [{ label: "Runtime reference", kind: "runtime", id: "CX-RUN-1" }],
  );
  assert.deepEqual(
    findOperationalEntity(model, { kind: "runtime", id: "CX-RUN-2" })?.relationships,
    [],
  );
});

test("preserves an existing selection and clears an entity absent after refresh", () => {
  const model = createKernelOperationalViewModel(fixture());
  const current = { kind: "task" as const, id: "CX-TASK-1" };
  assert.deepEqual(reconcileOperationalSelection(model, current), {
    selection: current,
    removedId: null,
  });

  const next = createKernelOperationalViewModel({
    ...fixture(),
    generationReference: "generation.8",
    tasks: { availability: "PARTIAL", items: [] },
  });
  assert.deepEqual(reconcileOperationalSelection(next, current), {
    selection: null,
    removedId: "CX-TASK-1",
  });
});
