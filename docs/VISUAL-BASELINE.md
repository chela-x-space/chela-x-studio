# CHELA-X Enterprise Studio Visual Baseline

## Desktop Shell Grid

- Application shell uses three desktop columns: fixed sidebar, flexible main surface, fixed or clamped right rail.
- Desktop rows are fixed top bar, flexible content row, and fixed bottom operations row.
- Main content uses `minmax(0, 1fr)` so the office map absorbs remaining width without causing page overflow.
- Sidebar and right rail remain independent regions; the top status bar spans the main and right-rail columns.

## Office Room Grid

- Office floor uses a fixed 4-column room grid.
- Row 1: `CEO Office | Strategy Room | News Room | AI Lab`
- Row 2: `Image Studio | Video Studio | Content Studio | Data Center`
- Row 3: `Audit & Compliance | Audit & Compliance | Revenue Center | Revenue Center`
- Shared room gap token: `--room-gap`
- Shared room padding token: `--room-pad`
- Shared room radius token: `--room-radius`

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
- Overflow agents are represented as `+N agents`.
- Each workstation contains desk surface, monitor, chair marker, Digital Employee character, status light, and compact name or ID.
- Agent role is hidden from the persistent room view and exposed by hover tooltip or inspector selection.

## Digital Employee Character Rules

- Characters are original CHELA-X mascots built as inline SVG.
- Shared visual base: rounded body, screen face, two eyes, status light.
- Department identity is expressed through accent color and accessory rather than separate mascot families.
- Supported states: `running`, `idle`, `waiting`, `warning`, `error`, `offline`.

## Workflow Routing Rules

- Workflow overlay renders behind room content.
- Room-edge anchor ports are used for ingress and egress.
- Data-authored waypoints are interpreted as percentages of the map surface.
- Primary routes render by default.
- Secondary routes render only when their related room is selected.
- Unrelated routes remain dim and never render at full-opacity over primary text.

## Overflow Prevention Rules

- All major shell regions use explicit grid tracks, not absolute layout.
- Text containers in grid and flex layouts use `min-width: 0`.
- Room content is reduced before type size is reduced below readable bounds.
- No room-local content should rely on hidden overflow to mask incorrect sizing.

## Supported Viewport Baselines

- `1920x1080`
- `1600x900`
- `1366x768`

## Deferred Features

- Zoom and pan interactions
- 3D or isometric floor rendering
- Dense multi-lane workflow simulation
- Runtime-backed enterprise telemetry
