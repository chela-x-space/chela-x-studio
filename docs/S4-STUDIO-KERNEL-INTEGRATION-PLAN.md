# CHELA-X Studio to Kernel Integration Plan

## Planning Status

Status: S4 READ-ONLY INTEGRATION COMPLETE

Implementation authorization: AUTHORIZED READ-ONLY PHASE COMPLETED

Architecture Freeze: ACTIVE

The Human Authority authorized the first read-only S4 vertical slice after
ADR-0006 was amended. That slice is implemented through the accepted
K15-to-K14 boundary and exposes a coherent, versioned external snapshot.
This status does not authorize commands, mutations, or production deployment.

## Read-Only Mission Control Closure Record

The authorized S4 read-only integration is complete:

- `/top-view` is the live Mission Control route and displays runtime,
  workflow, task, and agent entities from one accepted coherent Kernel
  snapshot generation
- deterministic Kernel-ID ordering and supplied-only relationships are
  derived in a read-only operational view model after DTO validation and
  Studio projection mapping
- runtime, workflow, task, and agent sections are `PARTIAL` for the current
  external contract; decisions and alerts are `UNAVAILABLE`
- Enterprise Time is `UNAVAILABLE` because the current snapshot supplies no
  authoritative reference time
- selection is keyboard-safe, route-addressable, preserved while the entity
  remains present, and cleared with an explicit latest-snapshot explanation
  when the entity disappears
- loading, refreshing, connected, connected-partial, degraded-stale,
  recovered, incompatible, rejected, and disconnected semantics remain
  controlled by the serialized 15-second refresh lifecycle
- the retained stale generation remains visible during failure and recovery
  atomically publishes the next validated snapshot
- S3 rooms, workstations, employee names, visual identities, geometry,
  Enterprise Time controls, and presentation workflows remain in a visibly
  labeled non-authoritative demo area with no Kernel identity mapping
- no live failure falls back to mock operational success

Production build, lint, strict type checking, unit/integration tests, and a
headless browser Kernel stop/restart exercise pass. The browser exercise
confirmed live entities, workflow selection, the supplied workflow-task
relationship, stale generation retention, recovered state, selection
preservation, and live/demo separation without browser console errors.

Remaining capabilities are explicitly blocked outside this read-only phase:
commands and mutations, production authentication and authorization, event
streaming and snapshot history, authoritative rooms/workstations/employee
presentation identity, Enterprise Time controls, decisions, alerts, and
deployment. Command/write integration is not complete and was not started.

## Read-Only Bootstrap Refresh Record

The next authorized read-only phase completes deterministic refresh and
recovery for the bounded operational snapshot established by the first
slice:

- runtime identity, presence, and readiness remain live
- workflow status and authoritative task references are now displayed
- task status and authoritative workflow references are now displayed
- agent status and authoritative runtime references are now displayed
- each section remains explicitly `PARTIAL` or `UNAVAILABLE`
- snapshots refresh serially every 15 seconds, scheduled only after the
  previous request settles
- a temporary failure retains the last validated generation only with an
  explicit `Degraded · stale` state
- a successful read after failure is explicitly marked `Recovered`
- stopped or obsolete requests cannot publish over the active lifecycle
- incompatible and rejected reads remain controlled failures with no mock
  fallback

The authoritative `CX-*` identities do not match the S3 demo entity
identities. They are therefore shown as a separate live operational
projection rather than being merged into rooms, employees, workflows, or
tasks. This prevents fabricated identity mappings and mixed-authority
relationships.

Formal Phase 3 Top View migration remains incomplete because frozen
contracts do not provide authoritative headquarters rooms, workstations,
display names, or presentation relationships. Route migration, events,
Enterprise Time, and commands remain separately gated.

## First Live Slice Record

The first slice provides:

- exact-match `external.snapshot.v1` compatibility
- one coherent snapshot generation
- accepted-only K15 admission and K14 handoff
- partial runtime, workflow, task, and agent summaries from existing
  authoritative reads
- explicit unavailable decision and alert sections
- a same-origin Studio boundary client and typed `StudioSnapshot` mapping
- visible loading, connected/partial, incompatible, rejected, and
  disconnected states
- no silent fallback from failed live mode to mock success

The existing S3 headquarters entities remain explicitly presentation/demo
data and are not relabeled as authoritative Kernel entities. Snapshot
history, incremental streaming, command/write operations, production
authentication, deployment, and remaining route migration are outside this
slice and require separate human authorization.

## Objective

When implementation is explicitly authorized, CHELA-X Studio will consume
the existing CHELA-X Kernel through the frozen architecture:

```text
Studio
  ↓
Gateway / Adapter
  ↓
CHELA-X Kernel
  ↓
Runtime
  ↓
Agents
```

The integration must preserve the Studio, Kernel, K1–K15 APIs, existing
contracts, routes, entity relationships, and visual behavior. The Gateway /
Adapter is the translation boundary already anticipated by the Studio data
source architecture; it is not a new domain or orchestration layer.

## Source-of-Truth Rules

- CHELA-X Kernel is authoritative for runtime and agent operational state.
- The frozen K1–K15 contract catalog is authoritative for requests,
  responses, events, errors, ordering, and control acknowledgements.
- Studio types and stable entity relationships are authoritative for
  presentation requirements, not for Kernel semantics.
- `StudioDataSource` remains the Studio-facing read boundary.
- `studio-selectors` remains the relationship and selection derivation
  boundary.
- Studio components must not import Kernel internals or interpret raw Kernel
  payloads directly.
- The adapter may normalize existing contracts into `StudioSnapshot`; it
  must not add Kernel capabilities or change contract meaning.
- Unknown or absent contract behavior must be resolved against the
  authoritative K1–K15 specification before implementation, never inferred
  in Studio.

The Studio repository does not contain the K1–K15 definitions. Before any
implementation begins, the authorized team must obtain the frozen contract
catalog and produce a traceability matrix from every consumed K identifier
to its request, response, event, error, ordering, and version semantics. That
review is verification of existing contracts, not API design.

## Pre-Implementation Gates

All five gates are blocking and must be completed in order:

1. **Authoritative Kernel contract inventory:** obtain the frozen K1–K15
   catalog from its authoritative source and confirm contract ownership,
   availability, and completeness without inspecting or changing Kernel as
   part of this planning commit.
2. **Studio-to-Kernel semantic mapping:** map every required Studio field,
   relationship, runtime state, control, and event behavior to an existing
   contract, explicitly recording unsupported or ambiguous requirements.
3. **Architecture review:** verify the proposed mapping uses only the frozen
   `Studio → Gateway / Adapter → Kernel → Runtime → Agents` architecture and
   requires no new layer or responsibility shift.
4. **ADR determination:** record whether the verified mapping requires an
   Architecture Decision Record. If an ADR is required, it must be reviewed
   and approved separately before implementation authorization; this plan
   does not supply or approve that decision.
5. **Human implementation authorization:** obtain explicit authorization for
   the bounded implementation scope after the preceding evidence is
   accepted. Approval of this planning document alone is not implementation
   authorization.

## 1. Current Studio Capabilities

S3 provides a deterministic, frontend-only Enterprise Operating Theater:

- multi-route Next.js application shell
- stable enterprise entity IDs and typed relationships
- read-only `StudioDataSource` contract
- deterministic `MockStudioDataSource`
- route-level read queries in `studio-queries`
- memoized selector registry for entity lookup and related-entity derivation
- canonical selected-entity state
- Enterprise Time with pause, resume, and 1×, 2×, 5×, and 10× controls
- newest-first Enterprise Timeline
- room, workstation, employee, workflow, decision, alert, and Core selection
- Headquarters Focus Mode
- workflow route overlay
- runtime-synchronized Core Reactor
- contextual Mission Inspector
- global loading, error, empty, and not-found presentation
- explicit `Kernel disconnected · mock data mode` disclosure

The current snapshot contains:

- enterprise overview
- enterprise Core
- departments
- rooms
- workstations
- Digital Employees
- workflows and presentation routes
- tasks
- decisions
- alerts
- activity events
- Enterprise Timeline events

## 2. Integration Points

### Data-source composition

The primary replacement seam is `StudioDataSource`. An authorized
implementation should provide a Kernel-backed adapter conforming to that
Studio-facing contract and select the active data source at the application
composition boundary.

The implementation must remove direct mock-adapter assumptions from
consumers such as `StudioShell` and `studio-queries`, but it must preserve
their responsibilities:

- components render Studio types
- queries compose route views
- selectors resolve relationships
- the adapter translates Kernel contracts

### Snapshot projection

Kernel data must be projected into one internally consistent
`StudioSnapshot`. Components must not independently fetch overlapping
entities because that could display different runtime revisions in the map,
timeline, and inspector.

### Event ingestion

Kernel runtime events must enter through the same Gateway / Adapter boundary,
be normalized into existing Studio activity and timeline event shapes, and
then update the shared snapshot projection.

### Runtime controls

Enterprise Time controls may issue only operations already defined by the
frozen K1–K15 contracts. The UI must reflect acknowledged Kernel state; it
must not treat a local click as successful runtime mutation before an
authoritative acknowledgement.

## 3. Required Existing Kernel API Surface

The exact K1–K15 identifiers, paths, field names, and transport are not
restated or guessed here. The existing frozen contracts must collectively
provide the following information for Studio integration:

The capability descriptions below are Studio requirements, not names assigned
to Kernel capabilities or K1–K15 contracts.

| Required capability | Studio use | Contract verification required |
| --- | --- | --- |
| Gateway and Kernel availability | connection disclosure and recovery | health semantics, version compatibility, retry guidance |
| Enterprise projection or equivalent reads | initial `StudioSnapshot` bootstrap | revision identity, completeness, pagination, timestamps |
| Runtime status | top status, Core Reactor, Mission Inspector | lifecycle, health, load, queue, heartbeat freshness |
| Runtime time state | Enterprise Time | authoritative timestamp, running/paused state, speed, acknowledgement semantics |
| Runtime events | Timeline, related events, reactor ripple | stable event ID, category, severity, timestamp, ordering cursor |
| Department and room relationships | Headquarters and focus | stable IDs and containment relationships |
| Agent/employee state | workstations, employees, inspector | identity, assignment, lifecycle, operational state, health |
| Workflow state | overlay, inspector, route pages | source, destination, owner, state, priority, health, active tasks |
| Task state | inspector and task routes | assignment, workflow relationship, state, priority |
| Decision state | inspector and decision routes | owner, subject, workflow relationship, status |
| Alert and activity state | rails, audit, inspector | severity/level, source, related entities, timestamp |
| Runtime control operations, if already defined | pause, resume, speed | authorization, idempotency, rejection, acknowledgement |

Before implementation, each row must be mapped to the authoritative K1–K15
contract or marked unsupported. Unsupported capabilities must produce an
explicit unavailable/read-only Studio state; they must not be synthesized by
adding an API.

## 4. Event Flow Expectations

The expected flow is:

```text
Kernel runtime or agent transition
  ↓
existing K1–K15 event contract
  ↓
Gateway / Adapter validation and normalization
  ↓
ordered Studio event plus snapshot revision
  ↓
selectors and canonical selection reconciliation
  ↓
Timeline, Headquarters, Reactor, Inspector, and routes
```

Event handling must follow the frozen contract:

- preserve the Kernel event ID as the stable identity
- preserve the authoritative timestamp
- honor the contract's ordering cursor or sequence
- process duplicate delivery idempotently
- never sort solely by client arrival time
- map contract severity and category exhaustively
- retain valid related entity IDs
- avoid manufacturing activity when no Kernel event exists
- bound retained timeline history according to the existing contract and
  approved Studio presentation needs

If a sequence gap is detected, the adapter should stop claiming a fully live
projection, request recovery using existing contract behavior, and retain the
last coherent view until resynchronization succeeds.

## 5. Runtime Synchronization Model

### Bootstrap

1. Establish Gateway / Adapter compatibility with the frozen contract
   version.
2. Read the authoritative enterprise projection and runtime status.
3. Validate required IDs and relationships.
4. Publish one coherent Studio snapshot.
5. Start consuming subsequent events from the snapshot revision or cursor
   defined by the existing contract.

### Steady state

- Apply ordered events to the shared projection.
- Publish immutable snapshot revisions to Studio consumers.
- Derive all component views from the same revision.
- Track connection state and last confirmed Kernel heartbeat separately from
  domain lifecycle labels.

### Enterprise Time

Kernel time state becomes authoritative when connected. The Studio may
interpolate display time between authoritative updates for smooth rendering,
using the last acknowledged Kernel timestamp, running/paused state, speed,
and local monotonic time.

- periodic synchronization corrects display drift
- paused state does not advance locally
- reconnect replaces local interpolation anchors with authoritative values
- clock corrections must avoid presenting a false continuous history
- control state remains pending until Kernel acknowledgement
- rejected or unavailable controls restore the last acknowledged state and
  present the error

The current local enterprise clock remains the mock-mode implementation until
authorized migration reaches this target.

## 6. Entity Synchronization

The current stable ID model must be preserved:

- Kernel IDs map deterministically to existing Studio entity IDs.
- The adapter must not generate a new ID on each refresh.
- Relationships remain ID edges rather than nested duplicate entities.
- A snapshot is publishable only when required referential integrity checks
  pass.
- Optional or temporarily absent relationships use existing unavailable or
  empty-state presentation.
- Removed entities are reconciled without crashing current selection.
- If the selected entity disappears, existing safe fallback behavior applies
  and the user receives a concise state-change explanation.

Presentation-only metadata such as room grid areas, room visual variants,
workflow route color tokens, corridor waypoints, and employee presentation
variants remains Studio-owned unless an existing frozen contract explicitly
owns it. Operational lifecycle, health, assignment, workflow, task, decision,
alert, event, and runtime values come from Kernel.

## 7. Component Data Mapping

| Studio target | Authoritative data | Preserved Studio responsibility |
| --- | --- | --- |
| Enterprise Time | runtime time, running/paused, speed, control acknowledgement | formatting, interpolation, controls, accessibility |
| Enterprise Timeline | ordered Kernel events and relationships | newest-first presentation, severity labels, selection activation |
| Headquarters | departments, rooms, assignments, lifecycle and health | spatial layout, focus mode, visual presentation |
| Core Reactor | runtime health, load, queue, heartbeat, runtime state, latest event | CSS animation, ripple, reduced-motion presentation |
| Mission Inspector | selected entity plus related workflows, tasks, events, runtime state | deterministic derivation and section rendering |
| Workflow Overlay | workflow state, endpoints, active tasks, related employees | corridor geometry, highlighting, interaction |
| Employees | agent identity, assignment, lifecycle, operational state, health, tasks | workstation placement and employee presentation |
| Runtime Status | connection, compatibility, heartbeat, runtime lifecycle and time | labels, disclosure, error and recovery presentation |

No component should receive raw K1–K15 payloads. Components continue receiving
typed Studio projections and existing controller/view-model inputs.

## 8. Error Presentation Strategy

Errors must identify scope and preserve truthful state:

- **Compatibility failure:** block live mode and show that the Kernel
  contract version is unsupported.
- **Initial load failure:** use the existing full-page error presentation
  with retry.
- **Connection interruption:** retain the last coherent snapshot, mark it
  stale, show Kernel disconnected/reconnecting status, and disable unsafe
  controls.
- **Partial entity failure:** keep valid data visible and show unavailable
  text only for the affected optional section.
- **Control rejection:** announce the rejected pause/resume/speed action,
  restore authoritative state, and keep keyboard focus on the initiating
  control.
- **Invalid event or relationship:** reject the invalid update at the
  adapter boundary, retain the last coherent revision, and surface a concise
  projection error without exposing internal payloads.

Status must use text in addition to color. Error details shown to users must
not expose secrets, internal stack traces, or hidden agent reasoning.

## 9. Loading States

Loading is divided into explicit stages:

1. connecting to Gateway / Adapter
2. validating Kernel compatibility
3. loading the initial enterprise projection
4. synchronizing the event cursor
5. ready

Existing global loading components should be reused. On Top View, the initial
headquarters should not claim live status until a coherent snapshot is
published. Route transitions may show existing route loading states while
using the most recent coherent projection where safe.

Controls remain disabled when their authoritative runtime state or capability
is unknown. Loading indicators must be labeled, keyboard-neutral, and
reduced-motion safe.

## 10. Recovery Behavior

Recovery must use behavior already supported by the frozen contracts:

- retry transient connection failures with bounded backoff
- provide a user-triggered retry
- resume from the last confirmed cursor when supported
- otherwise obtain a fresh authoritative snapshot before resuming events
- discard incomplete candidate projections
- deduplicate replayed events by stable ID
- reconcile selection against the recovered snapshot
- reset Enterprise Time interpolation from recovered authoritative state
- clear stale status only after snapshot and event continuity are confirmed

Automatic fallback to mock data after a live connection failure is not
allowed because it could misrepresent simulated data as runtime truth. Mock
mode must be an explicit build/configuration choice with persistent
disclosure.

## 11. Mock-Data Replacement Strategy

Migration should be incremental and reversible:

### Phase 0 — Contract traceability

- obtain the authoritative K1–K15 catalog
- map required capabilities to existing contracts
- document compatibility, ordering, error, and control semantics
- stop if a required capability would require an API or architecture change

### Phase 1 — Adapter conformance

- define the authorized Kernel-backed implementation of `StudioDataSource`
- translate contract payloads to existing Studio types
- add contract fixtures and mapping validation
- keep `MockStudioDataSource` as the deterministic test/demo implementation

### Phase 2 — Read-only bootstrap

- select the data source at the application composition boundary
- migrate route queries from the hard-coded mock singleton
- publish one coherent Kernel-backed snapshot
- keep runtime controls unavailable until their contract path is verified

### Phase 3 — Top View reads

- feed Headquarters, employees, workflows, Core, and Mission Inspector from
  the shared live projection
- verify canonical selection and focus behavior against stable Kernel IDs
- preserve presentation metadata locally

### Phase 4 — Ordered event synchronization

- consume the existing Kernel event contract
- update Timeline, related events, workflow overlay, and reactor ripple
- validate cursor recovery, duplicate delivery, and gap handling

### Phase 5 — Runtime time and controls

- synchronize Enterprise Time to acknowledged Kernel state
- enable pause/resume/speed only when existing contracts authorize them
- validate rejection, pending, reconnect, and drift-correction behavior

### Phase 6 — Route migration and mock isolation

- move all route-level reads to the selected adapter
- ensure live mode has no hidden mock operational values
- retain explicit mock mode for deterministic tests and demonstrations
- run full cross-route, responsive, accessibility, and recovery validation

Each phase requires its own authorization and green validation gate. No phase
implicitly authorizes the next.

## 12. Acceptance Criteria

An authorized integration is acceptable only when:

- Studio communicates only through the Gateway / Adapter
- no Kernel internals are imported
- no K1–K15 contract or architecture is redesigned
- every consumed capability is traceable to a frozen contract
- components receive Studio types rather than raw contract payloads
- one coherent snapshot revision drives all visible operational state
- stable IDs preserve routes, selection, focus, and relationships
- Timeline ordering, deduplication, and recovery follow contract semantics
- Enterprise Time reflects acknowledged Kernel state
- controls never claim success before acknowledgement
- disconnection and stale state are clearly disclosed
- live mode never silently falls back to mock operational data
- initial loading, retry, partial failure, and reconnect are verified
- all existing routes and S3 interactions remain backward compatible
- lint, strict TypeScript, production build, contract tests, integration
  tests, responsive checks, accessibility checks, and recovery tests pass
- Kernel integration and S4 receive explicit human authorization before code
  changes begin

## 13. Risks and Mitigations

| Risk | Impact | Planning mitigation |
| --- | --- | --- |
| K1–K15 semantics differ from Studio assumptions | incorrect projection or unauthorized API changes | complete traceability before implementation; stop on mismatch |
| Kernel and Studio IDs do not align | broken routes, focus, and inspector relationships | define deterministic mappings from existing contract identifiers |
| Independent reads expose mixed revisions | contradictory map, timeline, and inspector state | publish only coherent snapshot revisions |
| Event gaps, duplicates, or reordering | false operational history | use contract cursor/sequence and stable event IDs |
| Clock drift or optimistic controls | Studio misstates runtime state | anchor to acknowledgements and authoritative resynchronization |
| Reconnect overwrites newer state | regression after outage | recover from cursor or fresh snapshot according to contract |
| Silent mock fallback | simulated data presented as live | require explicit mode and persistent disclosure |
| Event volume overwhelms rendering | degraded Studio usability | bounded projection and existing timeline viewport; validate load |
| Partial or malformed relationships | inspector or overlay inconsistency | adapter validation and last-coherent-snapshot retention |
| Contract/version mismatch | unsafe runtime interpretation | compatibility gate before live mode |
| Sensitive Kernel errors reach UI | information disclosure | normalized user-safe error presentation |
| Scope expansion into commands or architecture | violates freeze and governance | phase gates and explicit human authorization |

## 14. Out of Scope

- later S4 phases beyond the bounded first read-only slice
- modifying frozen Gateway, Adapter, Kernel, Runtime, Agent, or K1–K15
  contracts
- changing K1–K15 APIs or contracts
- inventing event types or transport-specific domain contracts
- adding authentication or authorization
- adding persistence or a new event store
- adding WebSocket, SSE, polling, snapshot history, or event streaming
- changing routes, Studio architecture, entity kinds, or selection semantics
- changing Headquarters layout or S3 visual behavior
- implementing new runtime commands
- real agent execution
- production deployment
- CES or AI Engineering OS integration
- authorization for command/write integration or another milestone

## Governance Checkpoint

The bounded first read-only slice is implemented. No later S4 phase is
automatically authorized. Any command/write path, production authentication,
streaming, snapshot history, deployment work, architecture change, or frozen
contract change requires the applicable human authorization and governance
review.
