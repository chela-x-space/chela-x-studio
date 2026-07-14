# Changelog

## S2 Production Web Application Foundation

- added a reusable multi-route Studio application shell with persistent navigation and mock-mode disclosure
- preserved the signature Top View experience while embedding it inside the web application
- added dashboard, agents, workflows, tasks, decisions, policies, audit, revenue, reports, and settings routes
- added entity detail pages for agents, workflows, tasks, and decisions with safe not-found behavior
- added read-only query helpers on top of the mock data source and selector registry
- added loading, error, empty, and not-found states for the new route surface
- documented the route map, shell responsibilities, responsive strategy, and deferred mutation scope

## S1 Living Enterprise Headquarters

- redesigned room interiors to feel like distinct departments inside one enterprise building
- upgraded CHELA-X Core into a more reactor-like visual centerpiece with pulse and ring motion
- refined corridor workflows with stronger living signal behavior and workstation-aware terminals
- enhanced workstation atmosphere and department-specific digital employee presentation details
- improved environmental lighting, glass, floor material, and spatial depth across the map

## S0.5 Enterprise Digital Twin Foundation

- normalized the Studio frontend around stable enterprise entities
- added a mock `StudioDataSource` boundary
- added selector and registry helpers for deterministic lookup
- made `CHELA-X Core` a real selectable entity
- connected rooms, workstations, employees, workflows, alerts, and decisions through stable ids
- unified the inspector around canonical entity selection
- added explicit mock-state disclosure in the top status area
- preserved the S0.4 spatial headquarters redesign
