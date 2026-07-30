import assert from "node:assert/strict";
import test from "node:test";
import { KernelSnapshotMappingError } from "./kernel-snapshot-contract.ts";
import {
  KernelSnapshotRefreshController,
  type KernelRefreshScheduler,
} from "./kernel-snapshot-refresh.ts";
import type { KernelOperationalProjection } from "../types/studio.ts";

function projection(generationReference: string): KernelOperationalProjection {
  return {
    mode: "live",
    connection: "connected",
    contractVersion: "external.snapshot.v1",
    generationReference,
    authoritativeReferenceTime: null,
    runtime: {
      availability: "PARTIAL",
      items: [{
        id: "CX-RUN-000001",
        agentId: "CX-AGT-000001",
        presence: "Registered",
        readiness: "Critical",
      }],
    },
    workflows: {
      availability: "PARTIAL",
      items: [{
        id: "CX-WF-000001",
        status: "Running",
        taskIds: ["CX-TASK-000001"],
      }],
    },
    tasks: {
      availability: "PARTIAL",
      items: [{
        id: "CX-TASK-000001",
        workflowId: "CX-WF-000001",
        status: "Running",
      }],
    },
    agents: {
      availability: "PARTIAL",
      items: [{
        id: "CX-AGT-000001",
        runtimeId: "CX-RUN-000001",
        status: "Registered",
      }],
    },
    decisions: "UNAVAILABLE",
    alerts: "UNAVAILABLE",
  };
}

test("serializes refreshes and schedules only after completion", async () => {
  let resolveRequest = (_value: KernelOperationalProjection): void => {
    throw new Error("request was not initialized");
  };
  let calls = 0;
  const scheduled: Array<() => void> = [];
  const scheduler: KernelRefreshScheduler = {
    schedule: (callback) => {
      scheduled.push(callback);
      return callback;
    },
    cancel: () => undefined,
  };
  const source = {
    getOperationalProjection: () => {
      calls += 1;
      return new Promise<KernelOperationalProjection>((resolve) => {
        resolveRequest = resolve;
      });
    },
  };
  const controller = new KernelSnapshotRefreshController(
    source,
    15_000,
    scheduler,
  );

  controller.start();
  const sameRequest = controller.refresh();
  assert.equal(calls, 1);
  assert.equal(scheduled.length, 0);
  resolveRequest(projection("generation.1"));
  await sameRequest;
  assert.equal(controller.getState().status, "connected");
  assert.equal(scheduled.length, 1);
  controller.stop();
});

test("retains a validated snapshot as degraded and recovers explicitly", async () => {
  const outcomes: Array<
    KernelOperationalProjection | KernelSnapshotMappingError
  > = [
    projection("generation.1"),
    new KernelSnapshotMappingError("DISCONNECTED", "Kernel offline."),
    projection("generation.2"),
  ];
  const source = {
    getOperationalProjection: async () => {
      const outcome = outcomes.shift();
      if (outcome instanceof Error) {
        throw outcome;
      }
      assert.ok(outcome);
      return outcome;
    },
  };
  const controller = new KernelSnapshotRefreshController(source);

  await controller.refresh();
  assert.equal(controller.getState().status, "connected");
  await controller.refresh();
  const degraded = controller.getState();
  assert.equal(degraded.status, "degraded");
  if (degraded.status === "degraded") {
    assert.equal(degraded.projection.generationReference, "generation.1");
  }
  await controller.refresh();
  const recovered = controller.getState();
  assert.equal(recovered.status, "recovered");
  if (recovered.status === "recovered") {
    assert.equal(recovered.projection.generationReference, "generation.2");
  }
});

test("surfaces incompatible and rejected refresh failures without mock fallback", async () => {
  for (const [code, expected] of [
    ["INCOMPATIBLE_VERSION", "incompatible"],
    ["REJECTED_INTAKE", "rejected"],
  ] as const) {
    const controller = new KernelSnapshotRefreshController({
      getOperationalProjection: async () => {
        throw new KernelSnapshotMappingError(code, "Controlled failure.");
      },
    });
    await controller.refresh();
    assert.equal(controller.getState().status, expected);
  }
});

test("ignores an obsolete response after stop", async () => {
  let resolveRequest = (_value: KernelOperationalProjection): void => {
    throw new Error("request was not initialized");
  };
  const controller = new KernelSnapshotRefreshController({
    getOperationalProjection: () =>
      new Promise<KernelOperationalProjection>((resolve) => {
        resolveRequest = resolve;
      }),
  });

  const request = controller.refresh();
  controller.stop();
  resolveRequest(projection("generation.obsolete"));
  await request;
  assert.equal(controller.getState().status, "loading");
});

test("can restart immediately after an aborted obsolete request", async () => {
  let calls = 0;
  const controller = new KernelSnapshotRefreshController({
    getOperationalProjection: async (signal) => {
      calls += 1;
      if (calls === 1) {
        await new Promise<void>((_resolve, reject) => {
          signal?.addEventListener("abort", () => reject(new Error("aborted")));
        });
      }
      return projection("generation.restarted");
    },
  });

  controller.start();
  controller.stop();
  controller.start();
  await controller.refresh();
  assert.equal(calls, 2);
  assert.equal(controller.getState().status, "connected");
  controller.stop();
});
