import type { KernelOperationalProjection } from "@/types/studio";

export type KernelOperationalState =
  | { status: "loading" }
  | { status: "connected"; projection: KernelOperationalProjection }
  | {
      status: "incompatible" | "rejected" | "disconnected";
      message: string;
    };

const statusLabels = {
  loading: "Connecting",
  incompatible: "Incompatible",
  rejected: "Rejected",
  disconnected: "Disconnected",
} as const;

export function KernelOperationalStatus({
  state,
}: {
  state: KernelOperationalState;
}) {
  if (state.status !== "connected") {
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

  return (
    <section
      aria-label="Kernel operational status"
      className="min-w-[13rem] rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.05] px-3 py-2"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.58rem] uppercase tracking-[0.2em] text-studio-mist/55">
          Kernel live
        </p>
        <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-emerald-200">
          {isPartial ? "Connected · Partial" : "Connected"}
        </p>
      </div>
      <p className="mt-1 truncate font-mono text-[0.62rem] text-cyan-100" title={projection.generationReference}>
        {projection.generationReference}
      </p>
      <dl className="mt-1 grid grid-cols-2 gap-x-3 text-[0.6rem] leading-4">
        <div>
          <dt className="text-studio-mist/50">Runtime</dt>
          <dd className="truncate text-white">
            {projection.runtime.id ?? projection.runtime.availability}
          </dd>
        </div>
        <div>
          <dt className="text-studio-mist/50">Readiness</dt>
          <dd className="truncate text-white">
            {projection.runtime.readiness ?? projection.runtime.availability}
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
    </section>
  );
}
