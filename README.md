# CHELA-X Studio

CHELA-X Studio is a Next.js frontend for a multi-route autonomous AI enterprise web application.

Current status:

- S0.4 enterprise headquarters redesign committed
- S0.5 enterprise digital twin foundation implemented in the frontend
- S1 living enterprise headquarters visual upgrade implemented in the frontend
- S2 production web application foundation implemented in the frontend
- S3 Enterprise Operating Theater implemented, verified, and closed
- S4 first read-only Kernel snapshot slice implemented
- S4 deterministic read-only snapshot refresh and recovery implemented
- S3 presentation data remains explicitly mock/demo data
- live Kernel operational status is exposed separately through the accepted boundary

Key concepts:

- shared application shell with route navigation
- primary `/top-view` headquarters experience
- dashboard, directory, detail, audit, revenue, reports, and settings pages
- central `CHELA-X Core`
- original CHELA-X Digital Employees
- corridor-routed workflows
- normalized digital twin entity model
- mock data source boundary
- selector registry for stable entity lookup
- enterprise simulation time controls
- newest-first enterprise event timeline
- room focus mode and contextual Mission Inspector
- runtime-synchronized CHELA-X Core Reactor
- exact-version Kernel snapshot mapping with explicit partial/unavailable states
- live runtime, workflow, task, and agent summaries with stale/recovered disclosure

Primary docs:

- [docs/VISUAL-BASELINE.md](/home/chela-x/chela-x-studio/docs/VISUAL-BASELINE.md:1)
- [docs/DIGITAL-TWIN.md](/home/chela-x/chela-x-studio/docs/DIGITAL-TWIN.md:1)
- [docs/S1-LIVING-HQ.md](/home/chela-x/chela-x-studio/docs/S1-LIVING-HQ.md:1)
- [docs/WEB-APP.md](/home/chela-x/chela-x-studio/docs/WEB-APP.md:1)
- [docs/S3-ENTERPRISE-OPERATING-THEATER.md](/home/chela-x/chela-x-studio/docs/S3-ENTERPRISE-OPERATING-THEATER.md:1)
- [docs/S4-STUDIO-KERNEL-INTEGRATION-PLAN.md](/home/chela-x/chela-x-studio/docs/S4-STUDIO-KERNEL-INTEGRATION-PLAN.md:1)

Route map:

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

Still out of scope in the current repository state:

- command execution protocols
- authentication and persistence
- real event streaming and agent execution
- snapshot history and production deployment
- remaining S4 phases without explicit human authorization
