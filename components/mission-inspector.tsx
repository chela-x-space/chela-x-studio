"use client";

import { useMemo, type ReactNode } from "react";
import { createStudioRegistry } from "@/lib/studio-selectors";
import { buildMissionInspectorModel } from "@/lib/mission-inspector";
import type { EnterpriseClockController } from "@/lib/enterprise-clock";
import type { EntityReference, StudioSnapshot } from "@/types/studio";

const localFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const utcFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "UTC",
});

const eventTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Bangkok",
});

function InspectorSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-white/8 pt-3">
      <h3 className="text-[0.62rem] uppercase tracking-[0.24em] text-studio-mist/60">
        {title}
      </h3>
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

function DetailGrid({
  items,
  onSelectEntity,
}: {
  items: Array<{ label: string; value: string; reference?: EntityReference }>;
  onSelectEntity: (reference: EntityReference) => void;
}) {
  return (
    <dl className="grid grid-cols-2 gap-2">
      {items.map((item) => {
        const reference = item.reference;
        const content = (
          <>
            <dt className="text-[0.56rem] uppercase tracking-[0.18em] text-studio-mist/55">
              {item.label}
            </dt>
            <dd className="mt-1 overflow-wrap-anywhere text-xs leading-5 text-white">
              {item.value}
            </dd>
          </>
        );

        return reference ? (
          <button
            key={item.label}
            type="button"
            onClick={() => onSelectEntity(reference)}
            className="rounded-xl border border-white/8 bg-white/[0.035] px-2.5 py-2 text-left transition hover:border-cyan-300/28 hover:bg-cyan-300/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/65"
          >
            {content}
          </button>
        ) : (
          <div
            key={item.label}
            className="rounded-xl border border-white/8 bg-white/[0.035] px-2.5 py-2"
          >
            {content}
          </div>
        );
      })}
    </dl>
  );
}

export function MissionInspector({
  selectedEntity,
  snapshot,
  registry,
  clock,
  onSelectEntity,
}: {
  selectedEntity: EntityReference | null;
  snapshot: StudioSnapshot;
  registry: ReturnType<typeof createStudioRegistry>;
  clock: EnterpriseClockController;
  onSelectEntity: (reference: EntityReference) => void;
}) {
  const model = useMemo(
    () => buildMissionInspectorModel(selectedEntity, snapshot, registry),
    [registry, selectedEntity, snapshot],
  );
  const enterpriseDate =
    clock.enterpriseTimeMs === null ? null : new Date(clock.enterpriseTimeMs);

  if (!model) {
    return (
      <section className="studio-panel flex min-h-0 flex-[1.15] flex-col rounded-[var(--panel-radius)] p-4">
        <h2 className="text-[0.62rem] uppercase tracking-[0.28em] text-studio-mist/60">
          Mission Inspector
        </h2>
        <p className="mt-3 text-sm leading-6 text-studio-mist">
          The selected entity is unavailable in the current enterprise projection.
        </p>
      </section>
    );
  }

  return (
    <section className="studio-panel flex min-h-0 flex-[1.15] flex-col rounded-[var(--panel-radius)] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[0.62rem] uppercase tracking-[0.28em] text-studio-mist/60">
            Mission Inspector
          </h2>
          <div className="mt-2 text-[0.52rem] uppercase tracking-[0.2em] text-cyan-100/55">
            Selection Summary
          </div>
          <div className="mt-1 truncate font-display text-lg text-white">{model.name}</div>
          <div className="mt-1 text-xs text-cyan-100">
            {model.entityType}
            {model.containingRoom ? ` · ${model.containingRoom}` : ""}
          </div>
        </div>
        <div className="shrink-0 rounded-xl border border-white/8 bg-black/20 px-2.5 py-2 text-right">
          <div className="text-[0.55rem] uppercase tracking-[0.18em] text-studio-mist/55">
            Status
          </div>
          <div className="mt-1 text-xs text-white">{model.status}</div>
        </div>
      </div>

      <div className="mt-3 min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
        <p className="text-xs leading-5 text-studio-mist">{model.purpose}</p>

        <InspectorSection title="Runtime Status">
          <DetailGrid
            items={[
              { label: "Simulation", value: clock.isRunning ? "Running" : "Paused" },
              { label: "Speed", value: `${clock.speed}×` },
              {
                label: "Local Enterprise Time",
                value: enterpriseDate ? localFormatter.format(enterpriseDate) : "--:--:--",
              },
              {
                label: "UTC Enterprise Time",
                value: enterpriseDate ? utcFormatter.format(enterpriseDate) : "--:--:--",
              },
            ]}
            onSelectEntity={onSelectEntity}
          />
        </InspectorSection>

        {model.workflows.length > 0 ? (
          <InspectorSection title="Active Mission / Workflow">
            <ul className="space-y-2">
              {model.workflows.map((workflow) => (
                <li key={workflow.id}>
                  <button
                    type="button"
                    onClick={() => onSelectEntity({ kind: "workflow", id: workflow.id })}
                    className="w-full rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2.5 text-left transition hover:border-cyan-300/28 hover:bg-cyan-300/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/65"
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs text-white">{workflow.name}</span>
                      <span className="shrink-0 text-[0.6rem] uppercase text-cyan-100">
                        {workflow.status}
                      </span>
                    </span>
                    <span className="mt-1 block text-[0.65rem] text-studio-mist">
                      {workflow.stage} · {workflow.sourceRoom} → {workflow.destinationRoom}
                    </span>
                    <span className="mt-1 block text-[0.62rem] text-studio-mist/70">
                      {workflow.throughput}
                      {workflow.employees.length > 0
                        ? ` · ${workflow.employees.join(", ")}`
                        : ""}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </InspectorSection>
        ) : null}

        {model.tasks.length > 0 ? (
          <InspectorSection title="Active Tasks">
            <ul className="space-y-2">
              {model.tasks.map((task) => (
                <li
                  key={task.id}
                  className="rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs text-white">{task.title}</div>
                      <div className="mt-1 font-mono text-[0.58rem] text-studio-mist/65">
                        {task.id}
                      </div>
                    </div>
                    <div className="shrink-0 text-right text-[0.58rem] uppercase tracking-[0.12em] text-cyan-100">
                      {task.status} · {task.priority}
                    </div>
                  </div>
                  {task.employee || task.workflow ? (
                    <div className="mt-1.5 text-[0.62rem] text-studio-mist">
                      {[task.employee, task.workflow].filter(Boolean).join(" · ")}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </InspectorSection>
        ) : null}

        {model.events.length > 0 ? (
          <InspectorSection title="Related Events">
            <ul className="space-y-2">
              {model.events.map((event) => (
                <li
                  key={event.id}
                  className="rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs text-white">{event.title}</span>
                    <time
                      dateTime={event.timestamp}
                      className="shrink-0 font-mono text-[0.58rem] text-studio-mist/65"
                    >
                      {eventTimeFormatter.format(new Date(event.timestamp))} ICT
                    </time>
                  </div>
                  <div className="mt-1 text-[0.6rem] uppercase tracking-[0.14em] text-studio-mist">
                    {event.category} · Severity: {event.severity}
                  </div>
                </li>
              ))}
            </ul>
          </InspectorSection>
        ) : null}

        {model.details.length > 0 ? (
          <InspectorSection title="Entity Details">
            <DetailGrid items={model.details} onSelectEntity={onSelectEntity} />
          </InspectorSection>
        ) : null}

        {model.metadata.length > 0 ? (
          <InspectorSection title="Operational Metadata">
            <DetailGrid items={model.metadata} onSelectEntity={onSelectEntity} />
          </InspectorSection>
        ) : null}
      </div>
    </section>
  );
}
