"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchField } from "@/components/ui/search-field";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Decision, DigitalEmployee, Workflow } from "@/types/studio";

function decisionTone(status: Decision["status"]) {
  if (status === "Escalated") return "warning";
  if (status === "Approved") return "healthy";
  return "decision";
}

export function DecisionsOverview({
  decisions,
  employees,
  workflows,
}: {
  decisions: readonly Decision[];
  employees: readonly DigitalEmployee[];
  workflows: readonly Workflow[];
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const employeeMap = useMemo(() => new Map(employees.map((item) => [item.id, item] as const)), [employees]);
  const workflowMap = useMemo(() => new Map(workflows.map((item) => [item.id, item] as const)), [workflows]);

  const filtered = useMemo(
    () =>
      decisions.filter((decision) => {
        const matchesQuery =
          query.length === 0 ||
          decision.name.toLowerCase().includes(query.toLowerCase()) ||
          decision.id.toLowerCase().includes(query.toLowerCase());
        const matchesStatus = statusFilter === "all" || decision.status === statusFilter;
        return matchesQuery && matchesStatus;
      }),
    [decisions, query, statusFilter],
  );

  return (
    <div className="space-y-5">
      <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
        <div className="flex flex-wrap gap-3">
          <SearchField value={query} onChange={setQuery} placeholder="Search decision name or id" />
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white"
            aria-label="Filter decisions by status"
          >
            <option value="all">All statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Escalated">Escalated</option>
          </select>
        </div>
      </section>

      {filtered.length === 0 ? (
        <EmptyState
          title="No decisions matched the current filters"
          detail="Adjust the search text or status filter to restore the simulated decision history."
        />
      ) : (
        <section className="grid gap-4 xl:grid-cols-2">
          {filtered.map((decision) => (
            <Link
              key={decision.id}
              href={`/decisions/${decision.id}`}
              className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel transition hover:border-cyan-300/24 hover:bg-cyan-300/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg text-white">{decision.name}</h2>
                <StatusBadge label={decision.status} tone={decisionTone(decision.status)} />
              </div>
              <div className="mt-3 grid gap-2 text-sm text-studio-mist sm:grid-cols-2">
                <div>Owner: {employeeMap.get(decision.ownerId)?.displayName ?? "Unavailable"}</div>
                <div>Subject: {decision.subjectKind}</div>
                <div>Workflow: {decision.relatedWorkflowId ? workflowMap.get(decision.relatedWorkflowId)?.name ?? "Unavailable" : "Unavailable"}</div>
                <div>Department: {decision.departmentId}</div>
                <div>ID: {decision.id}</div>
                <div>Mock authority: Enterprise governance lane</div>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
