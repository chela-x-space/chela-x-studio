"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchField } from "@/components/ui/search-field";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Department, DigitalEmployee, Task } from "@/types/studio";

type LayoutMode = "cards" | "list";

function healthTone(health: string) {
  if (/watch|risk|degraded/i.test(health)) return "warning";
  if (/critical|error|offline/i.test(health)) return "critical";
  return "healthy";
}

export function AgentsDirectory({
  agents,
  departments,
  tasks,
}: {
  agents: readonly DigitalEmployee[];
  departments: readonly Department[];
  tasks: readonly Task[];
}) {
  const [query, setQuery] = useState("");
  const [departmentId, setDepartmentId] = useState("all");
  const [operationalState, setOperationalState] = useState("all");
  const [healthFilter, setHealthFilter] = useState("all");
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("cards");

  const taskMap = useMemo(() => new Map(tasks.map((task) => [task.id, task] as const)), [tasks]);
  const departmentMap = useMemo(
    () => new Map(departments.map((department) => [department.id, department] as const)),
    [departments],
  );

  const filteredAgents = useMemo(() => {
    return agents.filter((agent) => {
      const matchesQuery =
        query.length === 0 ||
        agent.displayName.toLowerCase().includes(query.toLowerCase()) ||
        agent.jobTitle.toLowerCase().includes(query.toLowerCase()) ||
        agent.id.toLowerCase().includes(query.toLowerCase());
      const matchesDepartment = departmentId === "all" || agent.departmentId === departmentId;
      const matchesOperational = operationalState === "all" || agent.operationalState === operationalState;
      const matchesHealth =
        healthFilter === "all" ||
        (healthFilter === "healthy" && !/watch|risk|degraded|critical|error|offline/i.test(agent.health)) ||
        (healthFilter === "watch" && /watch|risk|degraded/i.test(agent.health)) ||
        (healthFilter === "critical" && /critical|error|offline/i.test(agent.health));

      return matchesQuery && matchesDepartment && matchesOperational && matchesHealth;
    });
  }, [agents, departmentId, healthFilter, operationalState, query]);

  return (
    <div className="space-y-5">
      <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
        <div className="flex flex-wrap gap-3">
          <SearchField value={query} onChange={setQuery} placeholder="Search agents, role, or id" />
          <select
            value={departmentId}
            onChange={(event) => setDepartmentId(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
            aria-label="Filter agents by department"
          >
            <option value="all">All departments</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          <select
            value={operationalState}
            onChange={(event) => setOperationalState(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
            aria-label="Filter agents by operational state"
          >
            <option value="all">All states</option>
            <option value="running">Running</option>
            <option value="idle">Idle</option>
            <option value="thinking">Thinking</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
            <option value="offline">Offline</option>
          </select>
          <select
            value={healthFilter}
            onChange={(event) => setHealthFilter(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
            aria-label="Filter agents by health"
          >
            <option value="all">All health</option>
            <option value="healthy">Healthy</option>
            <option value="watch">Watch</option>
            <option value="critical">Critical</option>
          </select>
          <div className="ml-auto flex rounded-full border border-white/10 bg-white/[0.04] p-1">
            {(["cards", "list"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setLayoutMode(mode)}
                className={`rounded-full px-3 py-1.5 text-sm transition ${
                  layoutMode === mode ? "bg-cyan-300/14 text-white" : "text-studio-mist"
                }`}
              >
                {mode === "cards" ? "Cards" : "List"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filteredAgents.length === 0 ? (
        <EmptyState
          title="No agents matched the current filters"
          detail="Adjust the search, department, operational state, or health filter to restore employee results."
        />
      ) : (
        <section className={layoutMode === "cards" ? "grid gap-4 lg:grid-cols-2 2xl:grid-cols-3" : "space-y-3"}>
          {filteredAgents.map((agent) => {
            const department = departmentMap.get(agent.departmentId);
            const task = agent.currentTaskId ? taskMap.get(agent.currentTaskId) : null;

            return (
              <Link
                key={agent.id}
                href={`/agents/${agent.id}`}
                className={`rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel transition hover:border-cyan-300/24 hover:bg-cyan-300/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 ${
                  layoutMode === "list" ? "flex flex-wrap items-center justify-between gap-4" : "block"
                }`}
              >
                <div className={layoutMode === "list" ? "min-w-0 flex-1" : ""}>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg text-white">{agent.displayName}</h2>
                    <StatusBadge label={agent.operationalState} tone={healthTone(agent.health)} />
                  </div>
                  <div className="mt-1 text-sm text-cyan-100">{agent.jobTitle}</div>
                  <div className="mt-3 grid gap-2 text-sm text-studio-mist sm:grid-cols-2">
                    <div>Department: {department?.name ?? "Unavailable"}</div>
                    <div>Lifecycle: {agent.lifecycleState}</div>
                    <div>Current task: {task?.name ?? "Unavailable"}</div>
                    <div>Queue depth: {agent.queueTaskIds.length}</div>
                    <div>Health: {agent.health}</div>
                    <div>ID: {agent.id}</div>
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      )}
    </div>
  );
}
