import type { Room, WorkflowLink } from "@/types/studio";

export const rooms: Room[] = [
  {
    id: "executive",
    name: "Executive Command",
    code: "EXC",
    tone: "from-cyan-400/20 via-sky-400/10 to-transparent",
    mission: "Sets enterprise intent, validates governance posture, and releases escalation directives.",
    signal: "Board review window active",
    status: "Strategic alignment stable",
    workflows: 7,
    activeAgents: 6,
    readiness: "98%",
    position: { x: 4, y: 7, w: 28, h: 28 },
    desks: [
      { id: "agt-001", name: "Astra Vale", role: "Chief Strategy Agent", status: "active", model: "CX-Strategos-4", focus: "Portfolio steering", clearance: "Founder", efficiency: 96, queue: 4, position: { x: 20, y: 26 } },
      { id: "agt-002", name: "Rho Meridian", role: "Governance Marshal", status: "review", model: "CX-Gov-3", focus: "Directive approvals", clearance: "Executive", efficiency: 91, queue: 7, position: { x: 57, y: 26 } },
      { id: "agt-003", name: "Luma Crest", role: "Signal Curator", status: "sync", model: "CX-Vision-2", focus: "Executive briefs", clearance: "Executive", efficiency: 88, queue: 3, position: { x: 38, y: 61 } }
    ]
  },
  {
    id: "security",
    name: "Security Vault",
    code: "SCY",
    tone: "from-rose-400/20 via-orange-400/10 to-transparent",
    mission: "Monitors trust boundaries, policy conflicts, and operational anomalies across the enterprise.",
    signal: "Threat model recalibrating",
    status: "One elevated policy event",
    workflows: 11,
    activeAgents: 8,
    readiness: "92%",
    position: { x: 37, y: 7, w: 26, h: 28 },
    desks: [
      { id: "agt-101", name: "Nyx Halo", role: "Trust Sentinel", status: "watch", model: "CX-Sentry-5", focus: "Isolation rules", clearance: "Director", efficiency: 94, queue: 9, position: { x: 20, y: 28 } },
      { id: "agt-102", name: "Kepler Shade", role: "Policy Forensics", status: "active", model: "CX-Forensic-3", focus: "Deny analysis", clearance: "Director", efficiency: 90, queue: 5, position: { x: 56, y: 28 } },
      { id: "agt-103", name: "Iris Lock", role: "Recovery Controller", status: "review", model: "CX-Recover-2", focus: "Incident triage", clearance: "Manager", efficiency: 87, queue: 6, position: { x: 38, y: 64 } }
    ]
  },
  {
    id: "runtime",
    name: "Runtime Orchestration",
    code: "RTM",
    tone: "from-teal-400/20 via-cyan-400/10 to-transparent",
    mission: "Coordinates execution readiness, workload balancing, and enterprise response choreography.",
    signal: "Workload mesh synchronized",
    status: "Runtime latency nominal",
    workflows: 18,
    activeAgents: 12,
    readiness: "97%",
    position: { x: 67, y: 7, w: 29, h: 28 },
    desks: [
      { id: "agt-201", name: "Orion Pulse", role: "Flow Conductor", status: "active", model: "CX-Orchestrate-4", focus: "Execution routing", clearance: "Director", efficiency: 97, queue: 12, position: { x: 18, y: 28 } },
      { id: "agt-202", name: "Edda Flux", role: "Latency Cartographer", status: "sync", model: "CX-Flow-2", focus: "Throughput tuning", clearance: "Manager", efficiency: 89, queue: 8, position: { x: 54, y: 28 } },
      { id: "agt-203", name: "Miro Span", role: "Recovery Sequencer", status: "active", model: "CX-Resilience-4", focus: "Safe resumption", clearance: "Director", efficiency: 93, queue: 5, position: { x: 36, y: 64 } }
    ]
  },
  {
    id: "product",
    name: "Product Atelier",
    code: "PDT",
    tone: "from-amber-300/20 via-yellow-300/10 to-transparent",
    mission: "Shapes enterprise experiences, launch plans, and service narratives for strategic initiatives.",
    signal: "Launch room open",
    status: "Two release tracks armed",
    workflows: 13,
    activeAgents: 9,
    readiness: "95%",
    position: { x: 11, y: 44, w: 31, h: 31 },
    desks: [
      { id: "agt-301", name: "Vela Prime", role: "Launch Architect", status: "active", model: "CX-Experience-3", focus: "Release framing", clearance: "Director", efficiency: 92, queue: 7, position: { x: 18, y: 30 } },
      { id: "agt-302", name: "Tarin Echo", role: "Research Lead", status: "review", model: "CX-Insight-2", focus: "Journey evidence", clearance: "Manager", efficiency: 86, queue: 11, position: { x: 56, y: 30 } },
      { id: "agt-303", name: "Sora Mint", role: "Narrative Agent", status: "sync", model: "CX-Story-2", focus: "Executive comms", clearance: "Manager", efficiency: 88, queue: 6, position: { x: 38, y: 66 } }
    ]
  },
  {
    id: "people",
    name: "People Intelligence",
    code: "PPL",
    tone: "from-violet-300/20 via-fuchsia-300/10 to-transparent",
    mission: "Tracks digital employee health, role fit, workforce readiness, and internal mobility signals.",
    signal: "Talent map refreshing",
    status: "Lifecycle health strong",
    workflows: 9,
    activeAgents: 7,
    readiness: "96%",
    position: { x: 47, y: 44, w: 22, h: 31 },
    desks: [
      { id: "agt-401", name: "Cleo North", role: "Lifecycle Steward", status: "active", model: "CX-People-3", focus: "Promotion readiness", clearance: "Manager", efficiency: 93, queue: 5, position: { x: 24, y: 28 } },
      { id: "agt-402", name: "Hale Vector", role: "Mobility Analyst", status: "sync", model: "CX-Mobility-2", focus: "Transfer patterns", clearance: "Manager", efficiency: 87, queue: 4, position: { x: 58, y: 28 } },
      { id: "agt-403", name: "June Prism", role: "Certification Monitor", status: "active", model: "CX-Lifecycle-4", focus: "Registration integrity", clearance: "Specialist", efficiency: 90, queue: 3, position: { x: 40, y: 64 } }
    ]
  },
  {
    id: "experience",
    name: "Experience Fabric",
    code: "EXP",
    tone: "from-sky-300/20 via-cyan-300/10 to-transparent",
    mission: "Designs interface systems, operating rituals, and command-center experiences for enterprise users.",
    signal: "Studio output streaming",
    status: "Design system coherent",
    workflows: 10,
    activeAgents: 8,
    readiness: "94%",
    position: { x: 74, y: 44, w: 20, h: 31 },
    desks: [
      { id: "agt-501", name: "Noa Drift", role: "Interaction Director", status: "active", model: "CX-Canvas-3", focus: "Motion systems", clearance: "Director", efficiency: 95, queue: 6, position: { x: 24, y: 28 } },
      { id: "agt-502", name: "Pax Quill", role: "Surface Engineer", status: "review", model: "CX-Surface-2", focus: "Visual integrity", clearance: "Manager", efficiency: 89, queue: 7, position: { x: 58, y: 28 } },
      { id: "agt-503", name: "Neri Vale", role: "Prototype Operator", status: "sync", model: "CX-Proto-2", focus: "Studio fidelity", clearance: "Specialist", efficiency: 84, queue: 5, position: { x: 41, y: 64 } }
    ]
  }
];

export const workflowLinks: WorkflowLink[] = [
  { id: "ln-1", from: "executive", to: "security", label: "governance review", state: "stable" },
  { id: "ln-2", from: "security", to: "runtime", label: "risk handoff", state: "critical" },
  { id: "ln-3", from: "executive", to: "product", label: "portfolio release", state: "stable" },
  { id: "ln-4", from: "product", to: "experience", label: "experience launch", state: "elevated" },
  { id: "ln-5", from: "people", to: "executive", label: "workforce telemetry", state: "stable" },
  { id: "ln-6", from: "runtime", to: "experience", label: "execution feedback", state: "stable" },
  { id: "ln-7", from: "people", to: "security", label: "lifecycle assurance", state: "elevated" }
];
