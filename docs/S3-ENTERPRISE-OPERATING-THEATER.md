# CHELA-X Studio S3 Implementation Directive

## Closure and Verification

Milestone:

S3 — Enterprise Operating Theater

Final status:

- IMPLEMENTED
- VERIFIED
- CLOSED

Final implementation range:

`6f82717` through `ce6b1d8`

Closed capabilities:

- production baseline restoration
- Enterprise Time
- Enterprise Timeline
- Headquarters Focus Mode
- CHELA-X Core Reactor
- Mission Inspector
- responsive closure fixes
- accessibility closure fixes

Final validation:

- `npm run lint` passed with no warnings or errors
- production build passed
- strict TypeScript validation passed
- all 15 routes built successfully
- integrated regression validation passed
- 1200×800 responsive validation passed
- 1366×768 responsive validation passed
- 1920×1080 responsive validation passed
- accessibility validation passed

Scope boundary and known limitations:

- deterministic mock data only
- CHELA-X Kernel is not connected
- no live backend
- no real event streaming
- no authentication
- no persistence
- no real agent execution
- Kernel integration has not started
- S4 is not authorized

Governance:

- S3 closure does not authorize Kernel integration
- S3 closure does not authorize S4
- new work requires explicit human authorization
- architecture changes require the appropriate Architecture Decision Record

The authorization and implementation directive below is retained as the
historical scope under which S3 was delivered.

## Authorization

Status: HUMAN IMPLEMENTATION AUTHORIZED

Authorized milestone:

S3 — Enterprise Operating Theater

Implementation branch:

feature/s3-living-enterprise

## Product Objective

Transform the existing CHELA-X Studio headquarters from a primarily static
digital twin into an interactive AI Enterprise Operating Theater.

The result MUST feel like the live headquarters of an autonomous AI company,
not a conventional dashboard.

## Architectural Boundaries

1. Do not modify `/home/chela-x/chela-x-kernel`.
2. Do not connect directly to Kernel internals.
3. Continue using deterministic mock projection data.
4. Preserve all existing public routes.
5. Preserve existing entity IDs and relationships.
6. Do not replace the existing Top View architecture.
7. Extend existing components instead of duplicating them.
8. Do not add a backend, database, authentication, WebSocket server, or API.
9. Do not introduce a new state-management dependency.
10. Use existing React, Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Current Baseline

The repository already contains:

- Next.js 14 App Router
- multi-route application shell
- enterprise headquarters map
- rooms and workstations
- digital employees
- workflow route overlay
- entity routes
- mock enterprise data
- right-side inspector
- animated workflow paths
- animated employee status
- digital core entity
- mock mode indicators

Do not recreate these foundations.

## S3.1 — Interactive Headquarters Focus

Implement a deterministic room-focus experience on `/top-view`.

When a room is selected:

- preserve the existing selected-room behavior
- visually raise and emphasize the selected room
- reduce opacity and saturation of unrelated rooms
- keep related workflow rooms partially visible
- emphasize related workflows
- update the inspector with the selected room
- provide a visible `Return to Headquarters` action
- preserve room and employee click behavior
- preserve keyboard accessibility
- avoid causing the office grid to reflow unexpectedly

The interaction should feel like a camera focus, but MUST NOT use WebGL,
Three.js, Canvas, or a new rendering engine.

Use transform, opacity, scale, blur, and Framer Motion only.

## S3.2 — CHELA-X Core Reactor

Upgrade the existing CHELA-X Core presentation without changing its entity
semantics.

Add:

- concentric energy rings
- an animated central heartbeat
- workflow synchronization pulses
- load-sensitive reactor intensity
- queue-sensitive pulse frequency
- visual busy, healthy, warning, and critical states
- reduced-motion compatibility
- accessible status text outside decorative visuals

The reactor MUST remain selectable.

The reactor MUST remain the visual hub for workflow routes.

Do not replace it with a standalone unrelated component if the existing
`ai-core-room.tsx` can be extended safely.

## S3.3 — Enterprise Timeline

Add an enterprise event timeline to the lower operations area.

The timeline should display mock projection events such as:

- employee started task
- employee completed task
- workflow packet transferred
- decision approved
- alert raised
- revenue event recorded
- heartbeat received

Requirements:

- events must use stable IDs
- events must reference existing entity IDs where applicable
- show timestamp, event type, actor, target, and severity
- selecting an event should select or highlight its related room, employee,
  workflow, task, or decision when possible
- event entries should animate in gently
- no random values during render
- data must be deterministic
- do not use setInterval to manufacture uncontrolled state changes

If a lightweight simulation clock is needed, isolate it behind explicit user
controls.

## S3.4 — Mission Inspector

Extend the current right rail rather than creating a competing inspector.

Inspector modes:

- Enterprise
- Core
- Room
- Employee
- Workflow
- Event

Room mode should include:

- room health
- employee count
- running employee count
- queue depth
- active task count
- related workflows
- alerts
- department purpose

Employee mode should include:

- identity
- job title
- operational state
- health
- current task
- queue depth
- department
- related workflows
- last event
- mock memory activity indicator

Workflow mode should include:

- source
- destination
- owner
- priority
- state
- active tasks
- route health
- latest transfer event

Do not expose fake chain-of-thought or hidden reasoning.

Use labels such as:

- Activity
- Current operation
- Planning state
- Last projection event

Do not label any UI section as private reasoning or chain-of-thought.

## S3.5 — Enterprise Time Controls

Add simulation controls to the top status area:

- Paused
- 1x
- 2x
- 5x
- 10x

Requirements:

- default 1x
- explicit user control only
- deterministic elapsed enterprise time
- no uncontrolled random mutation
- pausing stops simulated timeline progression
- current real clock may continue separately
- mock mode must remain clearly visible
- controls must be keyboard accessible
- selected speed must be visibly indicated

The first implementation may change only the displayed enterprise clock and
timeline cursor. It does not need to mutate business entities automatically.

## Visual Direction

Preserve the existing dark enterprise visual language.

Desired qualities:

- cinematic
- precise
- dense but readable
- futuristic without looking like a generic AI dashboard
- restrained glow
- clear information hierarchy
- operational rather than decorative
- responsive at desktop widths
- usable at 1366×768 and 1920×1080

Avoid:

- excessive neon
- excessive blur
- giant empty hero areas
- glassmorphism on every surface
- random animation
- bouncing elements
- unnecessary gradients
- unreadable small text
- layout jumps
- excessive vertical scrolling

## Expected Files

Prefer modifying existing files where appropriate:

- app/top-view/page.tsx
- components/office-map.tsx
- components/office-room.tsx
- components/ai-core-room.tsx
- components/right-rail.tsx
- components/top-status-bar.tsx
- components/bottom-operations-panel.tsx
- components/workflow-overlay.tsx
- data/studio-data.ts
- types/studio.ts
- app/globals.css

New components are allowed only when they have a clear responsibility.

Possible new files:

- components/enterprise-timeline.tsx
- components/enterprise-time-control.tsx
- components/mission-inspector.tsx
- lib/enterprise-clock.ts

Do not create duplicate versions such as `office-map-v2.tsx`.

## Implementation Sequence

Execute in this order:

1. Inspect current types and selection state.
2. Add any required additive types.
3. Implement enterprise time controls.
4. Implement the event timeline.
5. Extend selection synchronization.
6. Implement room focus styling.
7. Upgrade the core reactor.
8. Extend the right rail inspector.
9. Verify accessibility.
10. Run all validation gates.
11. Update documentation.
12. Commit in small coherent commits.

## Required Commits

Create coherent commits similar to:

1. `feat(studio): add enterprise time controls`
2. `feat(studio): add enterprise event timeline`
3. `feat(studio): add headquarters focus mode`
4. `style(studio): upgrade CHELA-X core reactor`
5. `feat(studio): extend mission inspector`
6. `docs(studio): document operating theater interactions`

Do not force these exact boundaries if repository structure requires a safer
division, but avoid one giant commit.

## Validation Gates

Run:

```text
npm run lint
npm run build
git diff --check
git status --short
```

Also verify manually:

```text
/
/top-view
/dashboard
/agents
/workflows
/tasks
/decisions
/policies
/audit
/revenue
/reports
/settings
```

All existing routes must continue to compile.

## Completion Report

Return:

1. Files created
2. Files modified
3. Features implemented
4. Existing behavior preserved
5. Validation results
6. Commit hashes and messages
7. Known limitations
8. Recommended next step

## Stop Conditions

Stop and report instead of improvising when:

- implementation would require changing Kernel
- existing data relationships are unclear
- a breaking type change appears necessary
- an existing architecture document conflicts with this directive
- build failures are unrelated to the implementation
- repository contains uncommitted user changes
