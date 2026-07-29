import assert from "node:assert/strict";
import test from "node:test";
import { studioSnapshot } from "../data/studio-data.ts";
import {
  KernelSnapshotDataSource,
  type KernelSnapshotFetch,
} from "./kernel-snapshot-data-source.ts";
import { KernelSnapshotMappingError } from "./kernel-snapshot-contract.ts";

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
    items: [{
      workflow_id: "CX-WF-000001",
      status: "Running",
      task_ids: ["CX-TASK-000001"],
    }],
  },
  tasks: {
    availability: "PARTIAL",
    items: [{
      task_id: "CX-TASK-000001",
      workflow_id: "CX-WF-000001",
      status: "authoritative.workflow-reference",
    }],
  },
  agents: {
    availability: "PARTIAL",
    items: [{
      agent_id: "CX-AGT-000001",
      runtime_id: "CX-RUN-000001",
      status: "Registered",
    }],
  },
  decisions: { availability: "UNAVAILABLE", items: [] },
  alerts: { availability: "UNAVAILABLE", items: [] },
};

const presentationSource = {
  getSnapshot: () => studioSnapshot,
};

test("maps a successful live response while preserving the presentation model", async () => {
  const fetchSnapshot: KernelSnapshotFetch = async () =>
    Response.json(fixture);
  const source = new KernelSnapshotDataSource(
    presentationSource,
    "/api/kernel-snapshot",
    fetchSnapshot,
  );

  const snapshot = await source.getSnapshot();
  assert.equal(snapshot.enterprise, studioSnapshot.enterprise);
  assert.equal(
    snapshot.kernelOperational?.generationReference,
    "snapshot.generation.local-0001",
  );
  assert.equal(snapshot.kernelOperational?.decisions, "UNAVAILABLE");
  assert.equal(snapshot.kernelOperational?.authoritativeReferenceTime, null);
});

test("rejected intake never returns a presentation snapshot", async () => {
  const source = new KernelSnapshotDataSource(
    presentationSource,
    "/api/kernel-snapshot",
    async () => new Response(null, { status: 409 }),
  );

  await assert.rejects(
    source.getSnapshot(),
    (error) =>
      error instanceof KernelSnapshotMappingError &&
      error.code === "REJECTED_INTAKE",
  );
});

test("disconnection never falls back to mock success", async () => {
  const source = new KernelSnapshotDataSource(
    presentationSource,
    "/api/kernel-snapshot",
    async () => {
      throw new Error("offline");
    },
  );

  await assert.rejects(
    source.getSnapshot(),
    (error) =>
      error instanceof KernelSnapshotMappingError &&
      error.code === "DISCONNECTED",
  );
});
