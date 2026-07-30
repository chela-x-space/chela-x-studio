"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { KernelSnapshotDataSource } from "@/lib/kernel-snapshot-data-source";
import {
  KernelSnapshotRefreshController,
  type KernelSnapshotRefreshState,
} from "@/lib/kernel-snapshot-refresh";
import {
  createKernelOperationalViewModel,
  findOperationalEntity,
  reconcileOperationalSelection,
  type OperationalEntity,
  type OperationalSelection,
} from "@/lib/kernel-operational-view-model";
import { mockStudioDataSource } from "@/lib/mock-studio-data-source";

const lifecycleLabels: Record<KernelSnapshotRefreshState["status"], string> = {
  loading: "Loading",
  connected: "Connected",
  refreshing: "Refreshing",
  recovered: "Recovered",
  degraded: "Degraded · stale",
  incompatible: "Incompatible version",
  rejected: "Rejected intake",
  disconnected: "Disconnected",
};

export function LiveMissionControl({
  initialSelection,
}: {
  initialSelection: OperationalSelection | null;
}) {
  const [controller] = useState(() => new KernelSnapshotRefreshController(
    new KernelSnapshotDataSource(mockStudioDataSource, "/api/kernel-snapshot"),
  ));
  const [state, setState] = useState<KernelSnapshotRefreshState>(controller.getState());
  const [selection, setSelection] = useState(initialSelection);
  const [removedId, setRemovedId] = useState<string | null>(null);
  const projection = "projection" in state ? state.projection : null;
  const model = useMemo(
    () => projection ? createKernelOperationalViewModel(projection) : null,
    [projection],
  );
  const selectedEntity = useMemo(
    () => model ? findOperationalEntity(model, selection) : null,
    [model, selection],
  );

  useEffect(() => {
    const unsubscribe = controller.subscribe(setState);
    controller.start();
    return () => {
      unsubscribe();
      controller.stop();
    };
  }, [controller]);

  useEffect(() => {
    if (!model) return;
    const reconciled = reconcileOperationalSelection(model, selection);
    if (reconciled.selection !== selection) {
      setSelection(reconciled.selection);
      setRemovedId(reconciled.removedId);
      window.history.replaceState(null, "", "/top-view");
    }
  }, [model, selection]);

  const select = useCallback((next: OperationalSelection) => {
    setSelection(next);
    setRemovedId(null);
    const query = new URLSearchParams({ liveKind: next.kind, liveId: next.id });
    window.history.replaceState(null, "", `/top-view?${query}`);
  }, []);

  return (
    <section aria-labelledby="live-kernel-title" className="space-y-4">
      <header className="studio-panel rounded-[var(--panel-radius)] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-emerald-200">
              Live Kernel State · Authoritative
            </p>
            <h1 id="live-kernel-title" className="mt-2 font-display text-2xl text-white">
              Mission Control
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-studio-mist">
              One validated coherent Kernel snapshot. Every operational panel below uses the same accepted generation.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-right">
              <p className="text-[0.6rem] uppercase tracking-[0.18em] text-studio-mist/60">Connection</p>
              <p aria-live="polite" className={`mt-1 text-sm font-semibold ${
                state.status === "degraded" || !("projection" in state)
                  ? "text-amber-100"
                  : "text-emerald-200"
              }`}>{lifecycleLabels[state.status]}</p>
            </div>
            <button
              type="button"
              className="rounded-xl border border-cyan-300/20 bg-cyan-300/[0.08] px-4 py-3 text-sm text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 disabled:opacity-50"
              disabled={state.status === "loading" || state.status === "refreshing"}
              onClick={() => void controller.refresh()}
            >
              Refresh
            </button>
          </div>
        </div>
        {model ? (
          <dl className="mt-4 grid gap-3 border-t border-white/8 pt-4 sm:grid-cols-3">
            <Meta label="Accepted generation" value={model.generation} />
            <Meta label="Contract" value={model.contractVersion} />
            <Meta label="Enterprise Time" value={model.authoritativeReferenceTime ?? "Unavailable · not supplied"} />
          </dl>
        ) : !("projection" in state) && state.status !== "loading" ? (
          <p role="alert" className="mt-4 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-3 text-sm text-amber-100">
            {state.message} No presentation demo fallback has been substituted.
          </p>
        ) : (
          <p className="mt-4 text-sm text-studio-mist" aria-live="polite">Waiting for the first validated snapshot…</p>
        )}
        {state.status === "degraded" ? (
          <p role="status" className="mt-3 text-sm text-amber-100">
            Last validated generation retained as stale. {state.message}
          </p>
        ) : null}
      </header>

      {model ? (
        <div className="grid min-w-0 gap-4 2xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            {model.sections.map((section) => (
              <section key={section.kind} aria-labelledby={`${section.kind}-heading`} className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 id={`${section.kind}-heading`} className="font-display text-lg text-white">{section.label}</h2>
                  <Availability value={section.availability} />
                </div>
                {section.availability === "UNAVAILABLE" ? (
                  <Unavailable />
                ) : section.entities.length === 0 ? (
                  <p className="mt-4 text-sm text-studio-mist">No authoritative entities supplied for this generation.</p>
                ) : (
                  <ul className="mt-4 space-y-2">
                    {section.entities.map((entity) => (
                      <li key={entity.id}>
                        <EntityButton entity={entity} selected={selection?.kind === entity.kind && selection.id === entity.id} onSelect={select} />
                      </li>
                    ))}
                  </ul>
                )}
                {section.availability === "PARTIAL" ? (
                  <p className="mt-3 text-xs leading-5 text-amber-100/75">Partial projection · authoritative but incomplete.</p>
                ) : null}
              </section>
            ))}
            <section className="studio-panel rounded-[var(--panel-radius)] p-4 md:col-span-2">
              <h2 className="font-display text-lg text-white">Unavailable operational families</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <FamilyUnavailable label="Decisions" availability={model.decisions} />
                <FamilyUnavailable label="Alerts" availability={model.alerts} />
              </div>
            </section>
          </div>
          <Inspector entity={selectedEntity} removedId={removedId} onSelect={select} />
        </div>
      ) : null}
    </section>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return <div className="min-w-0"><dt className="text-xs text-studio-mist/60">{label}</dt><dd className="mt-1 overflow-wrap-anywhere font-mono text-xs text-cyan-100">{value}</dd></div>;
}

function Availability({ value }: { value: string }) {
  return <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[0.6rem] font-semibold tracking-[0.12em] text-studio-mist">{value}</span>;
}

function Unavailable() {
  return <p className="mt-4 text-sm text-studio-mist"><strong className="text-white">Unavailable.</strong> No authoritative external projection exists.</p>;
}

function FamilyUnavailable({ label, availability }: { label: string; availability: string }) {
  return <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3"><div className="flex justify-between gap-3 text-sm text-white"><span>{label}</span><Availability value={availability} /></div>{availability === "UNAVAILABLE" ? <Unavailable /> : null}</div>;
}

function EntityButton({ entity, selected, onSelect }: { entity: OperationalEntity; selected: boolean; onSelect: (selection: OperationalSelection) => void }) {
  return (
    <button type="button" aria-pressed={selected} onClick={() => onSelect({ kind: entity.kind, id: entity.id })} className={`w-full rounded-xl border p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 ${selected ? "border-cyan-300/40 bg-cyan-300/[0.1]" : "border-white/8 bg-white/[0.03] hover:border-cyan-300/20"}`}>
      <span className="block overflow-wrap-anywhere font-mono text-xs text-cyan-100">{entity.id}</span>
      <span className="mt-1 block text-sm text-white">{entity.status}</span>
      <span className="mt-1 block text-xs text-studio-mist">{entity.relationships.length} supplied relationship{entity.relationships.length === 1 ? "" : "s"}</span>
    </button>
  );
}

function Inspector({ entity, removedId, onSelect }: { entity: OperationalEntity | null; removedId: string | null; onSelect: (selection: OperationalSelection) => void }) {
  return (
    <aside aria-labelledby="inspector-title" className="studio-panel h-fit min-w-0 rounded-[var(--panel-radius)] p-5 2xl:sticky 2xl:top-4">
      <p className="text-[0.62rem] uppercase tracking-[0.22em] text-cyan-200">Read-only</p>
      <h2 id="inspector-title" className="mt-2 font-display text-xl text-white">Operational Inspector</h2>
      {removedId ? <p role="status" className="mt-4 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-3 text-sm text-amber-100">{removedId} is absent from the latest snapshot. Selection was cleared.</p> : null}
      {!entity ? <p className="mt-4 text-sm leading-6 text-studio-mist">Select a Kernel runtime, workflow, task, or agent. Only supplied authoritative fields will appear.</p> : (
        <div className="mt-4">
          <p className="overflow-wrap-anywhere font-mono text-sm text-cyan-100">{entity.id}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-studio-mist">{entity.kind} · {entity.availability}</p>
          <dl className="mt-4 space-y-3">{entity.fields.map((field) => <div key={field.label} className="border-b border-white/8 pb-3"><dt className="text-xs text-studio-mist/60">{field.label}</dt><dd className="mt-1 overflow-wrap-anywhere text-sm text-white">{field.value ?? "Not supplied"}</dd></div>)}</dl>
          <h3 className="mt-5 text-sm font-semibold text-white">Authoritative relationships</h3>
          {entity.relationships.length === 0 ? <p className="mt-2 text-sm text-studio-mist">Not supplied</p> : <ul className="mt-2 space-y-2">{entity.relationships.map((relationship) => <li key={`${relationship.kind}:${relationship.id}`}><button type="button" onClick={() => onSelect({ kind: relationship.kind, id: relationship.id })} className="w-full rounded-lg border border-white/8 p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"><span className="block text-xs text-studio-mist">{relationship.label}</span><span className="overflow-wrap-anywhere font-mono text-xs text-cyan-100">{relationship.id}</span></button></li>)}</ul>}
        </div>
      )}
    </aside>
  );
}
