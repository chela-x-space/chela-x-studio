# S4 CHELA-X Kernel Contract Inventory

## Status

**READY FOR HUMAN ARCHITECTURE REVIEW**

S4 implementation authorization: **NOT GRANTED**

Architecture Freeze: **ACTIVE**

This inventory is the read-only Kernel contract analysis required by
`docs/S4-STUDIO-KERNEL-INTEGRATION-PLAN.md`. It records what exists at the
inspected Kernel revision; it does not design an API, select a transport,
connect Studio to Kernel, authorize S4, or authorize Kernel work.

## 1. Inspected Kernel Repository State

| Item | Recorded value |
| --- | --- |
| Repository | `/home/chela-x/chela-x-kernel` |
| Branch | `master` |
| Inspected HEAD | `7883267e19cb33d387c1102f0e54982a96967951` |
| HEAD subject | `docs(kernel): approve K15 architecture backlog` |
| Worktree | Clean at inventory start |

All Kernel paths in this document are relative to
`/home/chela-x/chela-x-kernel`. No Kernel file was modified.

## 2. Authoritative Governance Sources

| Source | Authority used by this inventory |
| --- | --- |
| `AGENTS.md` | Governing precedence, Architecture Freeze, dependency direction, and ADR requirement for architecture changes |
| `README.md` | Repository milestone summary and explicit statement that runtime execution is not implemented |
| `ARCHITECTURE.md` | Frozen dependency direction and prohibition on circular or lower-layer reverse dependencies |
| `ENGINEERING.md` | Engineering boundaries, validation expectations, and no inferred architecture |
| `DECISIONS.md` | Decision index and accepted ADR status |
| `CHANGELOG.md` | Historical milestone and contract-freeze record |
| `docs/API-FREEZE.md` | Authoritative K10-K14 freeze state and public API inventory |
| `docs/API.md` | Implemented public API groupings and conformance guarantees |
| `docs/TRACEABILITY.md` | Requirement-to-source evidence and K15 architecture-only status |
| `docs/VALIDATION.md` | Recorded implementation and native validation results |
| `docs/IMPLEMENTATION-PLAN.md` | Current K10-K15 milestone states and authorization boundaries |
| `docs/plans/K10-IMPLEMENTATION-PLAN.md` through `docs/plans/K15-IMPLEMENTATION-PLAN.md` | Milestone-specific planned boundaries; accepted/implemented status was taken only where corroborated by freeze and validation records |
| `docs/backlog/K10-BACKLOG.md` through `docs/backlog/K15-BACKLOG.md` | Backlog context only; proposed work was not treated as implemented |

The Rust re-exports in each crate `src/lib.rs` and their defining source files
were used as the authority for exact public type and capability names.

## 3. Relevant Accepted ADRs

| ADR | Status and relevance |
| --- | --- |
| `docs/ADR-0001-K12-APPLICATION-INTEGRATION-BOUNDARY.md` | **ACCEPTED.** Defines `kernel-application -> kernel-studio -> kernel-gateway -> kernel-domain`; external applications may not bypass K12, K11, or K10. It explicitly defers transport, runtime, browser, session persistence, authentication-provider integration, event subscription, and deployment decisions. |
| `docs/ADR-0002-K13-SERVICE-INTEGRATION-BOUNDARY.md` | **ACCEPTED.** Defines `kernel-service -> kernel-application`; K13 owns no persistent state, transport, runtime, scheduling, authentication provider, or deployment. |
| `docs/ADR-0003-K14-EXTERNAL-ADAPTER-BOUNDARY.md` | **ACCEPTED; K14 closed.** Defines `kernel-adapter -> kernel-service`, forbids lower-layer bypass, and keeps adapter contracts transport-neutral, runtime-free, and infrastructure-free. |
| `docs/ADR-0004-K15-EXTERNAL-INTAKE-TRUST-BOUNDARY.md` | **ACCEPTED architecture only.** Every externally originated request must cross K15 before K14. K15 is stateless and transport-, protocol-, and identity-provider-independent. Implementation is explicitly **NOT AUTHORIZED** and **NOT STARTED**. |

K10 and K11 are recorded as not requiring new ADRs for their completed,
additive implementation in `docs/IMPLEMENTATION-PLAN.md`. That historical
determination does not authorize the cross-repository S4 integration.

## 4. Milestone and Frozen Boundary Status

| Milestone | Boundary | Status | Evidence |
| --- | --- | --- | --- |
| K10 | API Gateway | Implemented, validated, frozen for K11 | `docs/API-FREEZE.md`; `crates/kernel-gateway/src/lib.rs` |
| K11 | Studio Integration | Implemented, validated, frozen for K12 | `docs/API-FREEZE.md`; `crates/kernel-studio/src/lib.rs` |
| K12 | Application Integration | Implemented, validated, frozen for K13 | `docs/API-FREEZE.md`; `crates/kernel-application/src/lib.rs` |
| K13 | Service Integration | Implemented, validated, frozen for K14 | `docs/API-FREEZE.md`; `crates/kernel-service/src/lib.rs` |
| K14 | External Adapter Boundary | Implemented, validated, closed, frozen for K15 | `docs/API-FREEZE.md`; `crates/kernel-adapter/src/lib.rs` |
| K15 | External Intake Trust Boundary | Architecture accepted; implementation not authorized or started | `docs/ADR-0004-K15-EXTERNAL-INTAKE-TRUST-BOUNDARY.md`; `docs/IMPLEMENTATION-PLAN.md` |

The required external dependency direction is:

```text
Untrusted external environment
  -> K15 External Intake Trust Boundary
  -> K14 kernel-adapter
  -> K13 kernel-service
  -> K12 kernel-application
  -> K11 kernel-studio
  -> K10 kernel-gateway
  -> kernel-domain
```

An external Studio must not call `kernel-domain`, `kernel-gateway`,
`kernel-studio`, `kernel-application`, or `kernel-service` directly. This
prohibition is explicit in ADR-0001 through ADR-0004.

## 5. Frozen Contract Inventory

### 5.1 K10 Gateway contracts

All items below are implemented and frozen according to
`docs/API-FREEZE.md`.

| Exact authoritative name | Defining path | Direction and Studio relevance | Important constraint |
| --- | --- | --- | --- |
| `GatewayApiVersion`, `GatewayOperationKind`, `GatewayOperationReference` | `crates/kernel-gateway/src/gateway_contract.rs` | Request compatibility and logical operation identity | Transport-neutral; no endpoint identity |
| `GatewayAuthenticationContext` | `crates/kernel-gateway/src/gateway_authentication.rs` | Carries authenticated principal, method/evidence, time, and optional credential/session references inward | It does not authenticate or select a provider |
| `GatewayAuthorizationBinding` | `crates/kernel-gateway/src/gateway_authorization.rs` | Carries an existing authorization request and decision | Requires an existing allow decision; does not implement policy |
| `GatewayRequestContext`, `GatewayRequestEnvelope` | `crates/kernel-gateway/src/gateway_request.rs` | Inbound command/query context with scope, correlation, time, auth, authorization, rate, and audit evidence | Command/query separation and exact ownership continuity are validated |
| `GatewayCommandPayload`, `GatewayCommandRequest`, `GatewayCommandResponse` | `crates/kernel-gateway/src/gateway_command.rs` | Commands for `WorkflowTransition`, `TaskTransition`, `Execution`, and `MemoryCapture`; corresponding decisions/outcomes or `Rejected` | No pause, resume, simulation-speed, or enterprise-clock command exists |
| `GatewayQueryPayload`, `GatewayQueryRequest`, `GatewayQueryResponse` | `crates/kernel-gateway/src/gateway_query.rs` | Queries for `RuntimeSnapshot`, `WorkflowState`, `TaskState`, `ExecutionSession`, `MemoryRetrieval`, `MemoryQuery`, and `GatewayStatus` | Queries are per governed target; no enterprise/room/decision/alert query exists |
| `GatewayResponseEnvelope` | `crates/kernel-gateway/src/gateway_response.rs` | Correlation-preserving command/query result envelope | Response kind must match request kind |
| `GatewayError`, `GatewayErrorCode`, `GatewayResult` | `crates/kernel-gateway/src/gateway_error.rs` | Typed rejection and disclosure boundary | Exact codes include authentication, authorization, scope, version, command/query, domain, internal, and rate-governance failures |
| `GatewayProtocol` | `crates/kernel-gateway/src/gateway_protocol.rs` | Capability reference values `Http`, `WebSocket`, `Ipc`, and `Internal` | A reference enum is not a transport implementation or selection |
| `GatewayRateGovernanceReference` | `crates/kernel-gateway/src/gateway_protocol.rs` | Preserves rate policy, decision, classification, window, and audit reference | No scheduler, limiter host, or retry timing implementation |
| `GatewayStatusSnapshot`, `GatewayAuditReference` | `crates/kernel-gateway/src/gateway.rs` | Gateway version, supported protocol/operation declarations, generated time, and evidence | Status is gateway capability status, not Runtime/Studio readiness |

### 5.2 K11 Studio contracts

All items below are implemented and frozen according to
`docs/API-FREEZE.md`.

| Exact authoritative name | Defining path | Direction and Studio relevance | Important constraint |
| --- | --- | --- | --- |
| `StudioApiVersion`, `StudioViewKind`, `StudioViewReference` | `crates/kernel-studio/src/studio.rs` | Logical Studio version and view identity | Views are `TopView`, `DigitalTwin`, `Runtime`, `Workflow`, `Task`, `EventTimeline`, `Memory`, `Audit`, `Revenue`, and `CommandConsole` |
| `StudioNavigationReference`, `StudioFilterReference`, `StudioSortReference`, `StudioTimeRange`, `StudioFilterContext` | `crates/kernel-studio/src/studio.rs` | Typed navigation, filtering, sorting, and time-range input | These do not define routes, polling, or subscriptions |
| `StudioSelectionContext` | `crates/kernel-studio/src/studio.rs` | Selection input for ownership, agent, runtime, workflow, task, execution, and memory record | No room, workstation, department, decision, alert, or Core selection field |
| `StudioAuditReference`, `StudioStatusSnapshot` | `crates/kernel-studio/src/studio.rs` | Studio evidence continuity and supported-view status | Requires evidence; status wraps `GatewayStatusSnapshot` |
| `StudioViewRequest`, `StudioViewResponse`, `StudioViewProjection` | `crates/kernel-studio/src/studio.rs` | Query-only view coordination and typed projection response | View queries must use K10 envelopes and preserve scope/correlation |
| `StudioRequestEnvelope`, `StudioResponseEnvelope` | `crates/kernel-studio/src/studio.rs` | Top-level view/command envelopes | Immutable contract values; no serialization or transport |
| `StudioCommandRequest`, `StudioCommandResponse` | `crates/kernel-studio/src/studio_command.rs` | Command-console coordination over one K10 command envelope | Only the four existing K10 command payloads are admitted |
| `StudioTopViewProjection`, `StudioAttentionState` | `crates/kernel-studio/src/studio_top_view.rs` | Ownership plus agent, runtime, workflow, task, and execution identifiers; `Nominal`, `NeedsAttention`, or `Critical` | Identifiers only; no names, rooms, assignments, or aggregate revision |
| `StudioDigitalTwinProjection` | `crates/kernel-studio/src/studio_digital_twin.rs` | Ownership-scoped runtime, workflow, task, and memory snapshots with `captured_at` | Not a headquarters spatial model |
| `StudioRuntimeProjection` | `crates/kernel-studio/src/studio_runtime.rs` | Selected runtime snapshots and current execution session IDs | No enterprise time, simulation speed, load, or queue fields |
| `StudioWorkflowProjection` | `crates/kernel-studio/src/studio_workflow.rs` | Workflow snapshot, current/completed/blocked steps, tasks, execution sessions, and optional failure code | No title, description, room endpoints, employee list, progress, priority, or route geometry |
| `StudioTaskProjection` | `crates/kernel-studio/src/studio_task.rs` | Task snapshot, optional priority/owner/assignee/workflow/execution/failure references | Informational projection; no K11 task command beyond K10 transition |
| `StudioEventTimelineProjection` | `crates/kernel-studio/src/studio_event.rs` | Ordered non-empty `EventReplayEntry<String>` list with optional correlation and audit reference | Payload is an opaque `String`; no Studio severity or alert schema |
| `StudioMemoryProjection` | `crates/kernel-studio/src/studio_memory.rs` | Ownership-scoped memory retrieval/query result | Not required for the current S3 operating theater |
| `StudioAuditProjection` | `crates/kernel-studio/src/studio_audit.rs` | Subject, operation/decision references, correlation, causation, time, evidence, and outcome | Read-only derived audit view |
| `StudioRevenueReferenceProjection` | `crates/kernel-studio/src/studio_revenue.rs` | Governed metric, period, source, currency, scope, and audit references | Reference-only; no calculation or payment behavior |
| `StudioError`, `StudioErrorCode`, `StudioResult` | `crates/kernel-studio/src/studio.rs` | Studio projection/request rejection model | Includes gateway rejection translation and correlation/audit mismatch classes |

### 5.3 K12-K14 coordination contracts

These layers are frozen wrappers that preserve the lower-layer semantics.
They do not add the missing Studio domain data.

| Milestone | Exact public inventory | Defining paths | Direction |
| --- | --- | --- | --- |
| K12 | `ApplicationApiVersion`, `ApplicationIdentity`, `ApplicationIdentityKind`, `ApplicationCapabilityReference`, `ApplicationCapabilityDeclaration`, `ApplicationRequestId`, `ApplicationAuditReference`, `ApplicationRequestContext`, `ApplicationSessionReference`, `ApplicationSessionStatusReference`, `ApplicationViewIntent`, `ApplicationCommandIntent`, `ApplicationQueryIntent`, `ApplicationIntentKind`, `ApplicationRequestEnvelope`, `ApplicationResponseKind`, `ApplicationResponseStatusReference`, `ApplicationResponsePayload`, `ApplicationResponseEnvelope`, `ApplicationError`, `ApplicationErrorCode`, `ApplicationResult`, `ApplicationDependencyCompatibilityReference`, `ApplicationStatusSnapshot`, `ApplicationValidationStatus` | `crates/kernel-application/src/lib.rs` and its named modules | Application intent wraps K11 and preserves K10 evidence |
| K13 | `ServiceApiVersion`, `ServiceIdentity`, `ServiceIdentityKind`, `ServiceCapabilityReference`, `ServiceCapabilityDeclaration`, `ServiceIntentKind`, `ServiceRequestId`, `ServiceRequestContext`, `ServiceCommandIntent`, `ServiceQueryIntent`, `ServiceResponseKind`, `ServiceResponseStatusReference`, `ServiceResponseEnvelope`, `ServiceError`, `ServiceErrorCode`, `ServiceResult`, `ServiceDependencyCompatibilityReference`, `ServiceStatusSnapshot`, `ServiceValidationStatus`, `SERVICE_COMMAND_CAPABILITY`, `SERVICE_QUERY_CAPABILITY` | `crates/kernel-service/src/lib.rs` and its named modules | Service intent wraps K12 only |
| K14 | `AdapterApiVersion`, `AdapterIdentity`, `AdapterIdentityKind`, `AdapterKind`, `AdapterCapabilityReference`, `AdapterCapabilityDeclaration`, `AdapterIntentKind`, `AdapterRequestId`, `AdapterRequestContext`, `AdapterCommandIntent`, `AdapterQueryIntent`, `AdapterRequestEnvelope`, `AdapterResponseKind`, `AdapterResponseStatusReference`, `AdapterResponseEnvelope`, `AdapterError`, `AdapterErrorCode`, `AdapterResult`, `AdapterCompatibilityReference`, `AdapterStatusSnapshot`, `AdapterValidationStatus`, `ADAPTER_COMMAND_CAPABILITY`, `ADAPTER_QUERY_CAPABILITY` | `crates/kernel-adapter/src/lib.rs` and its named modules | External representation wraps K13 only; `AdapterKind` is `ExternalSystem` or `ExternalAdapter` |

No canonical numeric/string API version value is frozen by these constructors;
the caller supplies a validated version reference. Evidence:
`crates/kernel-gateway/src/gateway_contract.rs`,
`crates/kernel-studio/src/studio.rs`,
`crates/kernel-application/src/application.rs`,
`crates/kernel-service/src/service.rs`, and
`crates/kernel-adapter/src/adapter.rs`.

### 5.4 Relevant domain contracts carried by K10/K11

| Concern | Exact authoritative names | Defining path | Studio-relevant content |
| --- | --- | --- | --- |
| IDs and timestamps | `AgentId`, `RuntimeId`, `WorkflowId`, `TaskInstanceId`, `TaskInstanceReference`, `DecisionId`, `EventId`, `CorrelationId`, `ExecutionSessionId`, `TimeReference`, `OwnershipPath` | `crates/kernel-domain/src/lib.rs` and re-exported defining modules | Stable typed identity, ownership, correlation, and timestamp references |
| Runtime | `RuntimeStateSnapshot`, `RuntimeHealth`, `PresenceState`, `HeartbeatFreshness`, `LeaseAssessment` | `crates/kernel-domain/src/runtime.rs` | Runtime/agent IDs, presence, health, heartbeat freshness, and lease assessment |
| Workflow | `WorkflowStateSnapshot`, `WorkflowState`, `StateSequence`, `WorkflowStepReference`, `WorkflowFailureCode` | `crates/kernel-domain/src/state.rs`; `crates/kernel-domain/src/workflow/` | Workflow identity, ownership, definition version, lifecycle, sequence, steps, and failure |
| Tasks | `TaskStateSnapshot`, `TaskState`, `TaskPriority`, `TaskOwner`, `TaskAssignee`, `TaskWorkflowReference`, `TaskFailureReference` | `crates/kernel-domain/src/task/`; re-exported by `crates/kernel-domain/src/lib.rs` | Task identity/state and optional operational relationships used by `StudioTaskProjection` |
| Decisions | `DecisionRecord`, `DecisionRecordSpec`, `DecisionStatus`, `DecisionType`, `DecisionOutcome`, `DecisionSubjectReference`, `DecisionOwnerReference` | `crates/kernel-domain/src/decision.rs` | A domain decision model exists, but K10 exposes no decision query and K11 exposes no decision projection |
| Events and ordering | `EventEnvelope`, `EventReplayEntry`, `EventReplayRequest`, `EventReplayStart`, `EventStreamId`, `StreamPosition`, `EventSequence`, `EventType`, `EventClassification`, `EventTrace`, `EventCausation` | `crates/kernel-domain/src/event.rs` | Stable event ID, type/category, schema version, occurred/recorded times, source, subject, payload, security classification, trace/correlation/causation, and stream sequence |
| Execution outcomes/recovery | `ExecutionOutcome`, `ExecutionTermination`, `ExecutionRetryEligibilityDecision`, `ExecutionRetryIneligibilityReason` | `crates/kernel-domain/src/execution_outcome.rs`; `crates/kernel-domain/src/execution_retry.rs` | Existing execution result and retry eligibility semantics; no hosted recovery loop |

`EventClassification` is an information classification
(`Public`, `Internal`, `Confidential`, `Restricted`, or `Critical`), not the
Studio timeline severity model (`info`, `success`, `warning`, `critical`).
The two must not be equated without an accepted semantic mapping.

## 6. Existing Checked-In Host Surface

The Kernel repository includes a separate Axum binary named
`chela-x-studio` under `apps/studio`. Its checked-in routes are:

| Route | Response DTO | Evidence |
| --- | --- | --- |
| `/health` | `HealthResponse` | `apps/studio/src/routes.rs`; `apps/studio/src/dto.rs` |
| `/api/studio/top-view` | `TopViewResponse` | `apps/studio/src/routes.rs`; `apps/studio/src/dto.rs` |
| `/api/studio/runtime` | `RuntimeResponse` | `apps/studio/src/routes.rs`; `apps/studio/src/dto.rs` |
| `/api/studio/workflow` | `WorkflowResponse` | `apps/studio/src/routes.rs`; `apps/studio/src/dto.rs` |

These handlers build deterministic host-local projections in
`apps/studio/src/projection_factory.rs`,
`apps/studio/src/runtime_projection_factory.rs`, and
`apps/studio/src/workflow_projection_factory.rs`. They do not read a live
runtime, expose the complete K11 view inventory, accept commands, stream
events, or implement a coherent enterprise snapshot. Their existence is
repository evidence, not a decision that S4 must use HTTP or these routes.

## 7. Studio Semantic Mapping

Classification meanings:

- **DIRECT**: a frozen contract supplies the required semantic value.
- **DERIVED**: deterministic projection from listed frozen inputs is enough.
- **PARTIAL**: some required semantics exist, but required fields or access
  paths do not.
- **NOT AVAILABLE**: no public consumable contract was found.
- **BLOCKED BY UNIMPLEMENTED MILESTONE**: the required external trust path
  depends on K15 implementation.
- **REQUIRES NEW ADR**: satisfying the need would change architecture or a
  frozen public contract.

| Studio concept | Classification | Authoritative inputs and deterministic projection |
| --- | --- | --- |
| `StudioSnapshot` | **PARTIAL** | K11 provides `StudioTopViewProjection` and `StudioDigitalTwinProjection` (`crates/kernel-studio/src/studio_top_view.rs`, `studio_digital_twin.rs`) plus per-runtime/workflow/task/event projections. No aggregate revision, atomic snapshot envelope, or complete host binding exists. A Studio-only aggregate can be derived only after consistency/revision semantics are architecturally resolved. |
| Enterprise Time | **NOT AVAILABLE; REQUIRES NEW ADR** | `TimeReference`, request/response times, `captured_at`, and event times exist (`crates/kernel-domain/src/request.rs`, `crates/kernel-studio/src/studio_digital_twin.rs`), but no authoritative enterprise clock, running/paused flag, speed, pause/resume, or speed command exists in K10/K11. |
| Enterprise Timeline | **PARTIAL** | `StudioEventTimelineProjection` supplies ordered `EventReplayEntry<String>` values (`crates/kernel-studio/src/studio_event.rs`). `EventEnvelope` supplies ID, category-bearing type, timestamps, source, subject, trace, correlation, and causation (`crates/kernel-domain/src/event.rs`). Studio severity, alert semantics, typed payload mapping, bounded history, and a host/event-delivery path are absent. |
| Headquarters rooms | **NOT AVAILABLE** | `OwnershipPath` can identify enterprise/workspace/project/organization-unit scope (`crates/kernel-domain/src/ownership.rs`), but no public room, workstation, spatial containment, or headquarters projection exists in K10/K11. Presentation geometry may remain Studio-only, but authoritative room entities cannot be claimed. |
| Digital employees | **PARTIAL** | `AgentId` and `RuntimeStateSnapshot` supply agent/runtime operational identity and state (`crates/kernel-domain/src/runtime.rs`); `StudioTopViewProjection` lists agent IDs (`crates/kernel-studio/src/studio_top_view.rs`). K11 does not project employee display identity, role, room/workstation assignment, or current task/workflow relationships. |
| Workflows | **PARTIAL** | `StudioWorkflowProjection` and `WorkflowStateSnapshot` supply identity, lifecycle, definition version, state sequence, stage references, task references, execution sessions, and failure (`crates/kernel-studio/src/studio_workflow.rs`; `crates/kernel-domain/src/state.rs`). Studio title, description, priority, progress, room endpoints, and involved employees are absent. |
| Tasks | **DIRECT for projected task state; PARTIAL for S3 presentation** | `StudioTaskProjection` supplies state plus optional priority, owner, assignee, workflow, execution, and failure references (`crates/kernel-studio/src/studio_task.rs`). No K11 host binding exists, and Studio title/presentation mappings require verified semantics. |
| Decisions | **NOT AVAILABLE** | `DecisionRecord` exists in `crates/kernel-domain/src/decision.rs`, but no `GatewayQueryPayload` decision query (`crates/kernel-gateway/src/gateway_query.rs`) and no K11 decision view/projection (`crates/kernel-studio/src/studio.rs`) exist. |
| Alerts | **NOT AVAILABLE** | No alert public type, query, or K11 projection was found in `crates/kernel-domain/src/lib.rs`, `crates/kernel-gateway/src/lib.rs`, or `crates/kernel-studio/src/lib.rs`. `StudioAttentionState` is an aggregate attention label, not an alert record. |
| Core Reactor | **DERIVED/PARTIAL** | Runtime presence/health/heartbeat/lease from `StudioRuntimeProjection` and `RuntimeStateSnapshot` plus latest event identity from `StudioEventTimelineProjection` can deterministically drive a limited visual projection (`crates/kernel-studio/src/studio_runtime.rs`, `studio_event.rs`; `crates/kernel-domain/src/runtime.rs`). Load, queue, enterprise time/speed, and authoritative live connection state are absent. |
| Mission Inspector | **DERIVED/PARTIAL** | Selected agent/runtime/workflow/task and ownership are supported by `StudioSelectionContext`; related K11 projections can populate runtime/workflow/task/event sections (`crates/kernel-studio/src/studio.rs` and projection modules). Room, workstation, department presentation, decision, alert, and complete entity metadata are unavailable. |
| Runtime status | **DIRECT/PARTIAL** | `RuntimeStateSnapshot` supplies presence, health, heartbeat freshness, and lease assessment; `StudioRuntimeProjection` supplies execution-session IDs (`crates/kernel-domain/src/runtime.rs`; `crates/kernel-studio/src/studio_runtime.rs`). `GatewayStatusSnapshot` is gateway status only (`crates/kernel-gateway/src/gateway.rs`). Connection readiness, load, queue, clock state, and control capability are absent. |

## 8. Data Unavailable From Current Public Contracts

The following S3 presentation needs have no complete frozen public contract:

- enterprise simulation clock state, speed, pause, resume, and acknowledgement
- coherent cross-view snapshot revision or atomic enterprise snapshot
- rooms, workstations, headquarters containment, and spatial relationships
- department view semantics beyond generic ownership organization-unit scope
- employee names/roles and room/workstation assignment
- workflow titles, descriptions, priorities, progress, room endpoints, and
  involved employee relationships
- task display titles through K11
- consumable decision query/projection through K10/K11
- alerts as stable entities
- Studio timeline severity and a typed event-to-Studio category mapping
- runtime load, queue depth, and a hosted connection/readiness state
- live event subscription, delivery cursor endpoint, retention, and reconnect
  protocol

These absences are not implementation defects in the frozen Kernel. They are
semantic gaps between current S3 presentation data and the frozen contract
surface.

## 9. Unimplemented Milestone Dependencies

K15 is the direct blocker for any externally originated live Studio request.
ADR-0004 requires all such requests to cross the External Intake Trust
Boundary before K14, but `docs/IMPLEMENTATION-PLAN.md`,
`docs/TRACEABILITY.md`, and
`docs/ADR-0004-K15-EXTERNAL-INTAKE-TRUST-BOUNDARY.md` record:

- implementation authorization: `NOT AUTHORIZED`
- implementation status: `NOT STARTED`
- production implementation evidence: `NONE`

S4 must not bypass K15 by calling K14 or a lower crate directly. K15
implementation would require separate human authorization and is not
authorized by this inventory.

## 10. Transport and Authentication Remain Unresolved

- `GatewayProtocol` values in
  `crates/kernel-gateway/src/gateway_protocol.rs` are transport-neutral
  capability references, not deployed listeners or a transport decision.
- K11-K14 contracts are explicitly runtime- and transport-free in
  `docs/API.md` and ADR-0001 through ADR-0003.
- The checked-in Axum `apps/studio` host is limited and host-local; this
  inventory does not select it.
- ADR-0004 is transport- and identity-provider-independent and does not
  implement authentication.
- `GatewayAuthenticationContext` and `GatewayAuthorizationBinding` preserve
  evidence but do not supply an identity provider or authentication flow.

Therefore HTTP, WebSocket, SSE, polling, IPC, serialization, deployment,
credentials, sessions, authentication provider, trust evidence acquisition,
and retry/reconnect timing remain undecided. No one of them is authorized or
recommended here.

## 11. Gap Classification

| Gap | Class | Determination |
| --- | --- | --- |
| Studio visual geometry, labels, formatting, focus state, and deterministic view composition | **A — Studio-only projection concern** | May remain Studio-owned if it does not claim missing Kernel semantics |
| Runtime/workflow/task reads using existing K10/K11 contracts | **B — existing contract usable without architecture change** | Frozen types exist; external invocation still requires the approved upper-layer path |
| Binding existing K11 task, event, digital-twin, audit, memory, revenue, and command projections in a host | **C — existing contract requires implementation only** | The contracts exist, but `apps/studio/src/routes.rs` binds only top-view, runtime, and workflow; implementation is not authorized |
| Enterprise clock/speed/control, rooms/workstations, consumable decisions, alerts, and complete Studio metadata | **D — missing public contract** | No matching K10/K11 public contract exists |
| Adding missing fields/queries/commands to K10/K11 | **E — frozen-contract change required** | `docs/API-FREEZE.md` requires an approved ADR, compatibility review, and explicit human authorization |
| Transport, event delivery, serialization, hosting, deployment, authentication provider, persistence, and reconnect runtime | **F — transport/deployment concern not yet decided** | Explicitly deferred by accepted ADRs |
| Externally originated Studio access to K14 and below | **G — blocked by K15** | K15 architecture is accepted but implementation is not authorized or started |

## 12. ADR Determination

**Determination: multiple ADRs are required before the complete S4 plan can
be implemented. No ADR is accepted by this document.**

1. A **cross-repository integration ADR** is required to define the approved
   Studio-to-Kernel composition boundary, ownership of the projection
   lifecycle, consistency/revision semantics, failure boundary, and the
   relationship to mandatory K15 -> K14 -> K13 -> K12 -> K11 flow. Evidence:
   ADR-0001 through ADR-0004 defer concrete external integration, runtime,
   transport, and hosting.
2. One or more **Kernel ADRs** are required if S4 needs authoritative
   enterprise time controls, room/workstation/department entities,
   decision/alert reads, Studio severity, or any other change to frozen
   K10/K11 contracts. Evidence: `docs/API-FREEZE.md` change policies.
3. A separate **transport/authentication/deployment ADR or ADR set** is
   required before choosing or implementing those concerns. Evidence:
   `docs/ADR-0001-K12-APPLICATION-INTEGRATION-BOUNDARY.md` deferred-decision
   list and `docs/ADR-0004-K15-EXTERNAL-INTAKE-TRUST-BOUNDARY.md`.
4. A **Studio-only ADR** is required only if the authorized solution changes
   the Studio data-source ownership, snapshot lifecycle, or another frozen
   Studio architectural responsibility. Pure deterministic mapping and
   presentation work need not create an ADR, subject to human architecture
   review.

Implementing only a narrow read-only subset of existing K11 projections may
avoid frozen-contract changes, but it still cannot bypass K15 or pre-empt the
cross-repository integration and transport decisions.

## 13. Recommended Pre-Implementation Gates

All gates are blocking:

1. Human architecture review accepts or corrects this inventory.
2. A field-level Studio-to-Kernel semantic matrix is approved, including
   explicit unavailable/read-only behavior for every missing field.
3. S4 scope is narrowed to existing contracts, or required Kernel contract
   gaps receive approved ADRs and separately authorized implementation.
4. The cross-repository integration ADR is accepted.
5. K15 implementation is separately authorized, implemented, and validated,
   or architecture authority explicitly provides another compliant external
   intake path without bypassing the accepted ADR.
6. Transport, serialization, authentication/trust evidence, event delivery,
   consistency/revision, recovery, and deployment decisions receive the
   required architecture approvals.
7. Exact version and capability values are inventoried from the deployed
   composition; constructors alone do not define canonical values.
8. Compatibility and conformance fixtures are approved across K14, K13, K12,
   K11, K10, and the Studio projection boundary.
9. Explicit human implementation authorization is recorded for a bounded
   phase. Approval of this inventory or the S4 plan is not authorization.

## 14. Explicit Non-Authorization

This document:

- does not authorize S4 implementation
- does not authorize Kernel, Gateway, Adapter, Service, or Application changes
- does not authorize K15 implementation
- does not authorize a frozen-contract change
- does not select HTTP, WebSocket, SSE, polling, IPC, or another transport
- does not define endpoints, payload schemas, event names, capability names,
  version values, authentication, persistence, or deployment
- does not authorize real event streaming, runtime execution, or agent
  execution
- does not connect Studio to Kernel
- does not mark any proposed architecture as accepted

New work requires explicit human authorization after the applicable
architecture and ADR gates have passed.
