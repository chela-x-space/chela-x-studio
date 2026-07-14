"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchField } from "@/components/ui/search-field";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Department, DigitalEmployee, Task, Workflow } from "@/types/studio";

function taskTone(state: Task["state"]) {
  if (state === "blocked") return "critical";
  if (state === "review") return "warning";
  if (state === "running") return "healthy";
  return "neutral";
}

export function TasksOverview({
  tasks,
  employees,
  workflows,
  departments,
}: {
  tasks: readonly Task[];
  employees: readonly DigitalEmployee[];
  workflows: readonly Workflow[];
  departments: readonly Department[];
}) {
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const employeeMap = useMemo(() => new Map(employees.map((item) => [item.id, item] as const)), [employees]);
  const workflowMap = useMemo(() => new Map(workflows.map((item) => [item.id, item] as const)), [workflows]);
  const departmentMap = useMemo(
    () => new Map(departments.map((item) => [item.id, item] as const)),
    [departments],
  );

  const filtered = useMemo(
    () =>
      tasks.filter((task) => {
        const matchesQuery =
          query.length === 0 ||
          task.name.toLowerCase().includes(query.toLowerCase()) ||
          task.id.toLowerCase().includes(query.toLowerCase());
        const matchesState = stateFilter === "all" || task.state === stateFilter;
        const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
        return matchesQuery && matchesState && matchesPriority;
      }),
    [priorityFilter, query, stateFilter, tasks],
  );

  return (
    <div className="space-y-5">
      <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
        <div className="flex flex-wrap gap-3">
          <SearchField value={query} onChange={setQuery} placeholder="Search task name or id" />
          <select
            value={stateFilter}
            onChange={(event) => setStateFilter(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
            aria-label="Filter tasks by state"
          >
            <option value="all">All states</option>
            <option value="queued">Queued</option>
            <option value="running">Running</option>
            <option value="review">Review</option>
            <option value="blocked">Blocked</option>
            <option value="complete">Complete</option>
          </select>
          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
            aria-label="Filter tasks by priority"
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
          title="No tasks matched the current filters"
          detail="Adjust the search, state, or priority filters to restore the simulated task queue."
        />
      ) : (
        <section className="grid gap-4 xl:grid-cols-2">
          {filtered.map((task) => {
            const employee = task.assignedEmployeeId ? employeeMap.get(task.assignedEmployeeId) : null;
            const workflow = task.workflowId ? workflowMap.get(task.workflowId) : null;
            const department = workflow ? departmentMap.get(workflow.destinationDepartmentId) : null;

            return (
              <Link
                key={task.id}
                href={`/tasks/${task.id}`}
                className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel transition hover:border-cyan-300/24 hover:bg-cyan-300/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-lg text-white">{task.name}</h2>
                  <StatusBadge label={task.state} tone={taskTone(task.state)} />
                </div>
                <p className="mt-2 text-sm text-studio-mist">{task.summary}</p>
                <div className="mt-3 grid gap-2 text-sm text-studio-mist sm:grid-cols-2">
                  <div>Priority: {task.priority}</div>
                  <div>Assigned: {employee?.displayName ?? "Unavailable"}</div>
                  <div>Workflow: {workflow?.name ?? "Unavailable"}</div>
                  <div>Department: {department?.name ?? "Unavailable"}</div>
                  <div>ID: {task.id}</div>
                  <div>Mock time: 2026-07-14 · active window</div>
                </div>
              </Link>
            );
          })}
        </section>
      )}
    </div>
  );
}
