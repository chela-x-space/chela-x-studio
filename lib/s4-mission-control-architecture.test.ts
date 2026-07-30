import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const liveComponent = readFileSync(
  new URL("../components/live-mission-control.tsx", import.meta.url),
  "utf8",
);
const topViewRoute = readFileSync(
  new URL("../app/top-view/page.tsx", import.meta.url),
  "utf8",
);

test("live React components consume the operational view model, not raw Kernel DTO fields", () => {
  assert.match(liveComponent, /createKernelOperationalViewModel/);
  for (const dtoField of [
    "runtime_id",
    "workflow_id",
    "task_id",
    "agent_id",
    "contract_version",
    "authoritative_reference_time",
  ]) {
    assert.doesNotMatch(liveComponent, new RegExp(dtoField));
  }
  assert.doesNotMatch(liveComponent, /KernelExternalSnapshotDto/);
});

test("Top View labels and isolates presentation demo identities from live Kernel state", () => {
  assert.match(liveComponent, /Live Kernel State/);
  assert.match(topViewRoute, /Presentation Demo · Non-authoritative/);
  assert.match(topViewRoute, /They are not mapped to Kernel entities/);
  assert.match(topViewRoute, /presentationOnly/);
  assert.doesNotMatch(topViewRoute, /agt-|wf-|employeeId=.*CX-/);
});

test("Mission Control owns one shared refresh controller for every live panel", () => {
  assert.equal(
    liveComponent.match(/new KernelSnapshotRefreshController/g)?.length,
    1,
  );
  assert.match(
    liveComponent,
    /Every operational panel below uses the same accepted generation/,
  );
  assert.match(liveComponent, /No presentation demo fallback has been substituted/);
});
