import type {
  ActivitySeverity,
  EnterpriseSpeed,
} from "@/types/studio";

export function CoreReactor({
  isRunning,
  speed,
  eventId,
  eventSeverity,
}: {
  isRunning: boolean;
  speed: EnterpriseSpeed;
  eventId: string | null;
  eventSeverity: ActivitySeverity | null;
}) {
  return (
    <div
      className="core-reactor-stage"
      data-runtime={isRunning ? "running" : "paused"}
      data-speed={speed}
      aria-hidden="true"
    >
      <div className="core-reactor-runtime-glow" />
      <div className="core-reactor-depth core-reactor-depth-back" />
      <div className="core-reactor-ring ring-outer">
        <span className="core-reactor-ring-tracer" />
      </div>
      <div className="core-reactor-ring ring-middle">
        <span className="core-reactor-ring-tracer" />
      </div>
      <div className="core-reactor-ring ring-inner ring-ghost" />
      <div className="core-reactor-ring ring-inner ring-live" />
      <div className="core-reactor-energy-field" />
      {eventId ? (
        <span
          key={eventId}
          className="core-reactor-event-ripple"
          data-severity={eventSeverity ?? "info"}
        />
      ) : null}
      <div className="core-reactor-orb">
        <span className="core-reactor-orb-core" />
      </div>
      <div className="core-reactor-depth core-reactor-depth-front" />
    </div>
  );
}
