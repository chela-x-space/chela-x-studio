"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchField } from "@/components/ui/search-field";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Department, DigitalEmployee, Workflow } from "@/types/studio";

function toneForWorkflow(state: Workflow["state"]) {
  if (state === "critical") return "critical";
  if (state === "elevated") return "warning";
  return "decision";
}

export function WorkflowsDirectory({
  workflows,
  departments,
  employees,
}: {
  workflows: readonly Workflow[];
  departments: readonly Department[];
  employees: readonly DigitalEmployee[];
}) {
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const departmentMap = useMemo(
    () => new Map(departments.map((department) => [department.id, department] as const)),
    [departments],
  );
  const employeeMap = useMemo(
    () => new Map(employees.map((employee) => [employee.id, employee] as const)),
    [employees],
  );

  const filtered = useMemo(
    () =>
      workflows.filter((workflow) => {
        const matchesQuery =
          query.length === 0 ||
          workflow.name.toLowerCase().includes(query.toLowerCase()) ||
          workflow.id.toLowerCase().includes(query.toLowerCase());
        const matchesState = stateFilter === "all" || workflow.state === stateFilter;
        const matchesPriority = priorityFilter === "all" || workflow.priority === priorityFilter;
        return matchesQuery && matchesState && matchesPriority;
      }),
    [priorityFilter, query, stateFilter, workflows],
  );

  return (
    <div className="space-y-5">
      <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
        <div className="flex flex-wrap gap-3">
          <SearchField value={query} onChange={setQuery} placeholder="Search workflow name or id" />
          <select
            value={stateFilter}
            onChange={(event) => setStateFilter(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
            aria-label="Filter workflows by state"
          >
            <option value="all">All states</option>
            <option value="stable">Stable</option>
            <option value="elevated">Elevated</option>
            <option value="critical">Critical</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
            aria-label="Filter workflows by priority"
          >
            <option value="all">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </section>

      {filtered.length === 0 ? (
        <EmptyState
          title="No workflows matched the current filters"
          detail="Adjust the search text, state filter, or priority filter to restore workflow results."
        />
      ) : (
        <section className="grid gap-4 xl:grid-cols-2">
          {filtered.map((workflow) => (
            <Link
              key={workflow.id}
              href={`/workflows/${workflow.id}`}
              className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel transition hover:border-cyan-300/24 hover:bg-cyan-300/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg text-white">{workflow.name}</h2>
                <StatusBadge label={workflow.state} tone={toneForWorkflow(workflow.state)} />
              </div>
              <div className="mt-3 grid gap-2 text-sm text-studio-mist sm:grid-cols-2">
                <div>Priority: {workflow.priority}</div>
                <div>Health: {workflow.health}</div>
                <div>Owner: {workflow.ownerEmployeeId ? employeeMap.get(workflow.ownerEmployeeId)?.displayName ?? "Unavailable" : "Unavailable"}</div>
                <div>Active tasks: {workflow.activeTaskIds.length}</div>
                <div>Source: {departmentMap.get(workflow.sourceDepartmentId)?.name ?? "Unavailable"}</div>
                <div>Destination: {departmentMap.get(workflow.destinationDepartmentId)?.name ?? "Unavailable"}</div>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
