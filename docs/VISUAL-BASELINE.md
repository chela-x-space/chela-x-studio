# CHELA-X Enterprise Studio Visual Baseline

## Office Philosophy

- The office map should feel like a headquarters floor, not a dashboard of cards.
- Rooms are treated as architectural spaces with walls, doors, floor texture, localized lighting, and shadows.
- The visible layer answers only `who`, `where`, and `status`; all operational detail belongs in the Inspector and lower panels.
- Every visible object should map to a stable entity in the digital twin model.
- S1 pushes the map toward a living mission-control headquarters with ambient motion rather than dashboard cards.

## Desktop Shell Grid

- S2 introduces a shared web-app shell: persistent sidebar, compact top bar, main content, and optional contextual inspector.
- The Top View keeps its specialized internal layout inside that shell.
- Normal web-app pages use cleaner content panels and metric surfaces than the immersive headquarters map.
- Main content uses `minmax(0, 1fr)` so immersive and standard pages both avoid destructive overflow.

## AI Core Concept

- `CHELA-X Core` is the central room of the headquarters and acts as the visual and routing hub for every workflow.
- Workflows always travel from room edge to corridor, through the AI Core, then back through corridor space to the destination.
- The AI Core is not a dashboard widget; it is the building’s command chamber and should remain visually dominant.

## Office Room Grid

- Office floor uses explicit row sizing rather than unconstrained equal-height tracks.
- Top band: `CEO Office | Strategy Room | News Room`
- Central stack: `Image Studio | CHELA-X Core | Video Studio`
- Lower stack: `Content Studio | CHELA-X Core | Data Center`
- Bottom band: `Audit & Compliance | Revenue Center | Data Center`
- Shared room gap token: `--room-gap`
- Shared room padding token: `--room-pad`
- Shared room radius token: `--room-radius`

## Room Size Categories

- `compact`: reserved for small utility footprints when introduced later
- `standard`: Strategy, News, AI Lab, Image Studio, Video Studio, Content Studio
- `wide`: CEO Office, Audit & Compliance, Revenue Center
- `large`: CHELA-X Core
- `utility`: Data Center

## Aspect Ratio Rules

- Standard rooms target `1.45 / 1` to `1.8 / 1`
- Wide rooms target `2.0 / 1` to `2.4 / 1`
- Utility rooms target `1.2 / 1` to `1.4 / 1`
- Core targets `1 / 1` to `1.15 / 1`
- Standard rooms should not become taller than they are wide
- Wide rooms must grow horizontally, not vertically

## Grid Row Sizing Rules

- The office map does not rely on unconstrained `1fr` rows for department rooms.
- Floor rows use explicit responsive sizing tokens:
  - `--floor-row-top`
  - `--floor-row-mid`
  - `--floor-row-low`
  - `--floor-row-bottom`
- Row-spanning rooms are controlled by those tokens plus explicit room aspect-ratio limits.
- Grid items align to the start or center of their track instead of stretching to fill all unused height.

## Spacing Tokens

- Shell gap: `--shell-gap`
- Panel radius: `--panel-radius`
- Room gap: `--room-gap`
- Room padding: `--room-pad`
- Room inner inset: `--room-inner-pad`
- Bottom panel height: `--bottom-height`
- Top bar height: `--topbar-height`

## Typography Limits

- Room title: `clamp(0.85rem, 0.8vw, 1.1rem)`
- Small labels: `clamp(0.6rem, 0.55vw, 0.75rem)`
- KPI values: `clamp(0.9rem, 0.9vw, 1.2rem)`
- Long secondary status text is line-clamped to one line inside rooms.
- Truncation is allowed only for secondary data and always carries a `title` tooltip.

## Workstation Rules

- Standard rooms show a maximum of two visible desks.
- Bottom span rooms may show up to four desks in a 2x2 grid.
- Workstation surfaces use fixed local heights so desk content cannot stretch the outer room.
- Overflow agents are represented as `+N agents`.
- Each workstation contains desk surface, monitor, chair marker, Digital Employee character, and status light.
- Persistent map view shows only the employee name and status.
- Agent role, model, queue, and task detail are Inspector-only information.
- Internal gaps should be reduced before any room height is increased.

## Digital Employee Rules

- Characters are original CHELA-X mascots built as inline SVG.
- Shared visual base: rounded body, screen face, animated eyes, breathing motion, and status LED.
- Department identity is expressed through accent color and accessory rather than separate mascot families.
- Supported states: `running`, `idle`, `thinking`, `warning`, `error`, `offline`.
- Selected employees receive a glow field so workstation focus is clear without adding more text.
- The map shows only the employee name; role and model data remain in the inspector.

## Selection Model

- One canonical selected entity drives the inspector and related highlights.
- Rooms, workstations, employees, workflows, decisions, alerts, and the Core are selectable.
- Workflow and Core selections may highlight multiple related rooms without increasing visible text density.

## Workflow Philosophy

- Workflow overlay renders behind room content and inside corridor space.
- Routes should not cut across room titles, desk labels, or employee mascots.
- Primary routes remain visible at idle; secondary routes stay subdued until context selection makes them relevant.
- Motion language uses pulses, traveling highlights, and priority color to communicate flow instead of labels.
- S1 routes visually enter rooms through doors and extend closer to workstation positions so the building feels inhabited.

## Visual Language

- Premium enterprise tone comes from layered glass, warm overhead lighting, cool operational glow, floor reflections, and restrained gradients.
- No two departments should read as identical; identity comes from furniture silhouettes, wall treatments, palette, and accessory lighting.
- Room selection, workflow selection, and employee selection each need distinct but related glow behavior.
- Ambient micro-motion should stay subtle and GPU-friendly: screen shimmer, reactor pulse, packet travel, alert blink.

## Overflow Prevention Rules

- All major shell regions use explicit grid tracks, not absolute layout.
- Text containers in grid and flex layouts use `min-width: 0`.
- Room content is reduced before type size is reduced below readable bounds.
- No room-local content should rely on hidden overflow to mask incorrect sizing.

## Supported Viewport Baselines

- `1920x1080`
- `1600x900`
- `1366x768`
- tablet readable fallback
- narrow-screen drawer navigation for the web-app shell

## Future Integration Plan

- S0.4 remains frontend-only and keeps all kernel and backend integration out of scope.
- S0.5 introduces the digital twin entity model and mock data adapter boundary without beginning Kernel integration.
- S2 introduces the route-level web-app foundation, entity detail navigation, and read-only loading/error/not-found behavior.
- Runtime-backed presence, workflow telemetry, and command signals can later map onto the AI Core and digital employee state model.

## Deferred Features

- true zoom hierarchy transitions
- Zoom and pan interactions
- Dense multi-lane workflow simulation
- Runtime-backed enterprise telemetry
