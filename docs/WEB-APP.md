# CHELA-X Studio Web Application Foundation

## Purpose

S2 converts CHELA-X Studio from a single immersive prototype into a functional multi-route web application while preserving the Top View headquarters as the signature experience.

This sprint remains frontend-only and mock-only.

## Route Map

- `/` redirects to `/top-view`
- `/top-view`
- `/dashboard`
- `/agents`
- `/agents/[agentId]`
- `/workflows`
- `/workflows/[workflowId]`
- `/tasks`
- `/tasks/[taskId]`
- `/decisions`
- `/decisions/[decisionId]`
- `/policies`
- `/audit`
- `/revenue`
- `/reports`
- `/settings`

## Shared Shell

The web app shell provides:

- persistent sidebar on desktop
- compact global top bar
- breadcrumb support
- optional contextual inspector column
- mobile drawer navigation fallback
- persistent mock-mode disclosure

The Top View remains specialized and renders its own immersive command-center surface inside the shared shell.

## Page Responsibilities

- `/top-view`: immersive enterprise headquarters map and entity selection surface
- `/dashboard`: enterprise health, attention, throughput, core state, and recent activity
- `/agents`: searchable Digital Employee directory
- `/agents/[agentId]`: stable employee detail, task, workflow, and activity view
- `/workflows`: workflow catalogue with state and priority filters
- `/workflows/[workflowId]`: workflow detail, route context, tasks, related employees, and timeline
- `/tasks`: task queue overview
- `/tasks/[taskId]`: task identity, assignment, workflow, decision, and activity history
- `/decisions`: decision queue and outcome history
- `/decisions/[decisionId]`: decision authority, workflow relationship, task relationship, and timeline
- `/policies`: mock policy catalogue
- `/audit`: event feed, alert evidence, and severity filtering
- `/revenue`: revenue summary, trend chart, and operational context
- `/reports`: generated mock report inventory
- `/settings`: Studio metadata, mock disclosure, and visual-only preferences

## Data Source Boundary

Route pages do not import large raw mock datasets directly.

They depend on:

- `StudioDataSource`
- `MockStudioDataSource`
- `studio-selectors`
- `lib/studio-queries.ts`

The query layer is read-only and composes route data from the existing mock snapshot and selector registry.

## Entity Detail Navigation

Detail pages use stable ids and preserve entity relationships:

- employee detail links back to Top View selection
- workflow detail links back to Top View route highlighting
- tasks, workflows, and decisions link laterally across the route graph

Invalid ids resolve through safe not-found states rather than runtime crashes.

## Loading, Error, and Not-Found Behavior

The S2 route layer includes:

- global loading state
- global error state
- global not-found state
- empty states for filtered list pages
- safe `Unavailable` rendering for missing references

## Responsive Strategy

- desktop is primary
- sidebar collapses into a drawer on narrow screens
- content pages use stacked panels on smaller widths
- Top View is contained in a controlled scroll surface rather than shrinking below readability

## Accessibility Baseline

- semantic navigation and links
- visible focus states
- keyboard-reachable navigation
- reduced-motion preference respected
- status uses text and color together
- heading hierarchy preserved per page

## Future Kernel Integration Boundary

S2 does not connect CHELA-X Kernel.

Future integration should replace the mock adapter beneath the query layer while preserving:

- route map
- page responsibilities
- entity detail views
- selector-based lookup behavior
- mock-mode disclosure until runtime connectivity is real

## Explicitly Deferred

- create, delete, pause, resume, or execute commands
- backend services
- API integration
- persistent operational storage
- real financial transactions
- exports
- S3 work
