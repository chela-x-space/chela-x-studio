# CHELA-X Studio Digital Twin Foundation

## Purpose

CHELA-X Studio S0.5 establishes the frontend foundation for an Enterprise Digital Twin.

The goal is to ensure that every visible object in the Studio represents a stable entity with a stable identifier and explicit relationships:

- Enterprise
- Department
- Room
- Workstation
- Digital Employee
- Workflow
- Workflow Route
- Task
- Decision
- Alert
- Activity Event
- Enterprise Core

This sprint remains mock-only. It does not connect to CHELA-X Kernel, CHELA-X CES, backend services, or live APIs.

## Stable Entity Model

The entity model is defined in [types/studio.ts](/home/chela-x/chela-x-studio/types/studio.ts:1).

Core principles:

- Every entity has a stable `id`.
- Relationship edges are stored as ids rather than nested duplicated objects.
- Presentation metadata is separated from operational state where practical.
- Domain types remain explicit; there is no generic catch-all entity that erases meaning.

Examples:

- `DigitalEmployee` references `departmentId`, `roomId`, and `workstationId`.
- `Workstation` references `roomId`, `departmentId`, and `assignedEmployeeId`.
- `Workflow` references `sourceDepartmentId`, `destinationDepartmentId`, and `activeTaskIds`.
- `Decision` references `ownerId`, `subjectId`, and `relatedWorkflowId`.
- `ActivityEvent` references `sourceEntityId`, `sourceEntityKind`, and `relatedEntityIds`.
- `EnterpriseCore` is a first-class entity with lifecycle and health metrics.

## Entity Relationships

- The `Enterprise` entity owns department, room, workflow, and alert ids.
- Each `Department` owns one primary `Room` and many `DigitalEmployee` ids.
- Each `Room` owns workstation ids and active employee ids.
- Each `Workstation` may be assigned to one `DigitalEmployee`.
- Each `DigitalEmployee` owns a current task id and queue task ids.
- Each `Workflow` references both operational data and a separate `WorkflowRoute`.
- Each `Alert` and `ActivityEvent` can relate multiple entities without nesting those objects.

## Mock Data Adapter

The mock snapshot lives in [data/studio-data.ts](/home/chela-x/chela-x-studio/data/studio-data.ts:1).

The adapter boundary is:

- [lib/studio-data-source.ts](/home/chela-x/chela-x-studio/lib/studio-data-source.ts:1)
- [lib/mock-studio-data-source.ts](/home/chela-x/chela-x-studio/lib/mock-studio-data-source.ts:1)

`StudioDataSource` provides read-only accessors for:

- enterprise overview
- departments
- rooms
- workstations
- digital employees
- workflows
- workflow routes
- tasks
- decisions
- alerts
- activities
- enterprise core

Current implementation:

- `MockStudioDataSource`
- S2 adds [lib/studio-queries.ts](/home/chela-x/chela-x-studio/lib/studio-queries.ts:1) as a read-only page-query layer built on top of the data source and selector registry.

Out of scope for S0.5:

- network calls
- backend services
- Kernel protocols
- mutation commands
- local persistence used as a fake backend

## Selector Layer

The selector and registry layer lives in [lib/studio-selectors.ts](/home/chela-x/chela-x-studio/lib/studio-selectors.ts:1).

It provides deterministic lookup and relationship helpers such as:

- `getDepartmentById`
- `getRoomById`
- `getWorkstationById`
- `getEmployeeById`
- `getWorkflowById`
- `getTaskById`
- `getDecisionById`
- `getAlertById`
- `getEmployeesForRoom`
- `getTasksForEmployee`
- `getWorkflowsForDepartment`
- `getRelatedEntities`

The registry memoizes id maps once per snapshot so components do not perform repeated ad hoc lookup chains in render-heavy paths.

## Selection Model

The application now uses one canonical selected entity reference inside [components/studio-shell.tsx](/home/chela-x/chela-x-studio/components/studio-shell.tsx:22).

Supported entity kinds:

- department
- room
- workstation
- digital-employee
- workflow
- enterprise-core
- decision
- alert

Selection behavior:

- one canonical selected entity at a time
- inspector content is derived from entity relationships
- room, workflow, and employee highlighting are derived from selectors
- invalid references fall back safely to the default room instead of crashing

## Enterprise Core Entity

`CHELA-X Core` is now a real entity, not only a visual feature.

It exposes mock state such as:

- lifecycle
- health
- load
- event throughput
- queue depth
- active workflows
- decision traffic
- alert level
- last heartbeat reference
- connected department ids

The Core UI is selectable and drives inspector state plus route highlighting.

## Digital Employee Entity

Digital Employees remain original CHELA-X mascots. Each one now maps to a stable entity with:

- employee id
- display name
- job title
- department id
- room id
- workstation id
- agent category
- lifecycle state
- operational state
- health
- current task id
- queue task ids
- success rate
- last decision id
- delegation target id
- model reference
- presentation variant

Map interactions distinguish:

- workstation selection
- digital employee selection

## Workflow Entity vs Route Presentation

Workflows are now separated into:

- `Workflow`: operational relationship data
- `WorkflowRoute`: route presentation data

`Workflow` stores:

- stable id
- source and destination departments
- owner employee id
- active task ids
- related employee ids
- state
- priority
- health
- throughput

`WorkflowRoute` stores:

- route id
- workflow id
- source room
- destination room
- entry side
- exit side
- presentation color token
- visual priority
- default visibility

This split keeps routing visuals replaceable without changing operational workflow modeling.

## Event Feed

The event feed is modeled as `ActivityEvent` entities with:

- stable event id
- category
- source entity id
- source entity kind
- timestamp
- severity
- short message
- related entity ids

The event feed powers:

- live activity rail
- selected-entity activity lookup
- mock core heartbeat disclosure

There is no realtime transport in S0.5.

## Mock-State Disclosure

The top status bar explicitly displays:

- `Mock Data Mode`
- `Kernel Disconnected`

This disclosure is intentional. The Studio should not imply that Kernel runtime data is connected during S0.5.

## Future Kernel Integration Boundary

When Kernel integration starts later, the intended change surface is:

- replace `MockStudioDataSource` with a Kernel-backed adapter
- keep the route-level query layer read-only and redirect it to the Kernel-backed adapter
- preserve the entity model
- preserve the selector layer
- preserve the canonical selection model
- preserve the room/core/workflow UI composition
- preserve the multi-route application shell and entity detail navigation

The UI should not need to be rebuilt to adopt runtime state.

## S2 Web Application Boundary

S2 converts the Studio from a single-screen prototype into a multi-route read-only web application.

The Digital Twin architecture does not change:

- mock data still enters through `MockStudioDataSource`
- stable entity lookups still depend on `studio-selectors`
- route pages still render stable entities and stable relationships
- detail pages do not execute commands or mutate runtime state

The new route layer is documented in [docs/WEB-APP.md](/home/chela-x/chela-x-studio/docs/WEB-APP.md:1).

## Explicitly Out Of Scope

- runtime execution commands
- backend services
- persistent storage
- websocket infrastructure
- Kernel protocol design
- Kernel integration
- CES integration
- AI Engineering OS integration
