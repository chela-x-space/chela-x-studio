import type { KernelSnapshotRefreshState } from "@/lib/kernel-snapshot-refresh";
import type { KernelOperationalProjection } from "@/types/studio";

const statusLabels = {
  loading: "Connecting",
  incompatible: "Incompatible",
  rejected: "Rejected",
  disconnected: "Disconnected",
} as const;

export function KernelOperationalStatus({
  state,
}: {
  state: KernelSnapshotRefreshState;
}) {
  if (!("projection" in state)) {
    return (
      <section
        aria-label="Kernel operational status"
        className="min-w-[11rem] rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2"
      >
        <p className="text-[0.58rem] uppercase tracking-[0.2em] text-studio-mist/55">
          Kernel live
        </p>
        <p className="mt-1 text-xs font-semibold text-amber-100">
          {statusLabels[state.status]}
        </p>
        {state.status !== "loading" ? (
          <p className="mt-1 max-w-48 text-[0.62rem] leading-4 text-studio-mist/65">
            {state.message}
          </p>
        ) : null}
      </section>
    );
  }

  const { projection } = state;
  const isPartial = [
    projection.runtime.availability,
    projection.workflows.availability,
    projection.tasks.availability,
    projection.agents.availability,
  ].some((availability) => availability === "PARTIAL");
  const connectionLabel =
    state.status === "refreshing"
      ? "Refreshing"
      : state.status === "degraded"
        ? "Degraded · stale"
        : state.status === "recovered"
          ? "Recovered"
          : isPartial
            ? "Connected · Partial"
            : "Connected";

  return (
    <section
      aria-label="Kernel operational status"
      className={`min-w-[18rem] rounded-2xl border px-3 py-2 ${
        state.status === "degraded"
          ? "border-amber-300/20 bg-amber-300/[0.06]"
          : "border-emerald-300/15 bg-emerald-300/[0.05]"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.58rem] uppercase tracking-[0.2em] text-studio-mist/55">
          Kernel live
        </p>
        <p
          className={`text-[0.58rem] font-semibold uppercase tracking-[0.16em] ${
            state.status === "degraded" ? "text-amber-100" : "text-emerald-200"
          }`}
          aria-live="polite"
        >
          {connectionLabel}
        </p>
      </div>
      <p className="mt-1 truncate font-mono text-[0.62rem] text-cyan-100" title={projection.generationReference}>
        {projection.generationReference}
      </p>
      {state.status === "degraded" ? (
        <p className="mt-1 text-[0.6rem] leading-4 text-amber-100/75">
          Last validated generation retained. {state.message}
        </p>
      ) : null}
      <dl className="mt-1 grid grid-cols-2 gap-x-3 text-[0.6rem] leading-4">
        <div>
          <dt className="text-studio-mist/50">Runtime</dt>
          <dd className="truncate text-white">
            {projection.runtime.items[0]?.id ?? projection.runtime.availability}
          </dd>
        </div>
        <div>
          <dt className="text-studio-mist/50">Readiness</dt>
          <dd className="truncate text-white">
            {projection.runtime.items[0]?.readiness ?? projection.runtime.availability}
          </dd>
        </div>
        <div>
          <dt className="text-studio-mist/50">Decisions</dt>
          <dd className="text-white">{projection.decisions}</dd>
        </div>
        <div>
          <dt className="text-studio-mist/50">Alerts</dt>
          <dd className="text-white">{projection.alerts}</dd>
        </div>
      </dl>
      <div className="mt-2 grid grid-cols-3 gap-2 border-t border-white/8 pt-2 text-[0.58rem]">
        <OperationalList
          label="Workflow"
          availability={projection.workflows.availability}
          items={projection.workflows.items.map(
            (workflow) => `${workflow.id} · ${workflow.status}`,
          )}
        />
        <OperationalList
          label="Task"
          availability={projection.tasks.availability}
          items={projection.tasks.items.map(
            (task) => `${task.id} · ${task.status}`,
          )}
        />
        <OperationalList
          label="Agent"
          availability={projection.agents.availability}
          items={projection.agents.items.map(
            (agent) => `${agent.id} · ${agent.status}`,
          )}
        />
      </div>
    </section>
  );
}

function OperationalList({
  label,
  availability,
  items,
}: {
  label: string;
  availability: KernelOperationalProjection["workflows"]["availability"];
  items: string[];
}) {
  return (
    <div className="min-w-0">
      <p className="text-studio-mist/50">
        {label} · {availability}
      </p>
      {availability === "UNAVAILABLE" ? (
        <p className="mt-0.5 text-studio-mist/70">Unavailable</p>
      ) : (
        <ul className="mt-0.5 text-white">
          {items.map((item) => (
            <li key={item} className="truncate" title={item}>
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
