import { StudioIcon } from "@/components/studio-icon";
import {
  ENTERPRISE_SPEEDS,
  type EnterpriseClockController,
} from "@/lib/enterprise-clock";

const localTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const utcTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "UTC",
});

function ClockValue({
  label,
  value,
  dateTime,
}: {
  label: string;
  value: string;
  dateTime?: string;
}) {
  return (
    <div className="min-w-[4.8rem] 2xl:min-w-[5.4rem]">
      <div className="text-[0.58rem] uppercase tracking-[0.2em] text-studio-mist/60">
        {label}
      </div>
      <time
        className="mt-0.5 block font-mono text-sm tabular-nums text-white"
        dateTime={dateTime}
      >
        {value}
      </time>
    </div>
  );
}

export function EnterpriseTimeControl({
  clock,
}: {
  clock: EnterpriseClockController;
}) {
  const enterpriseDate =
    clock.enterpriseTimeMs === null ? null : new Date(clock.enterpriseTimeMs);
  const localTime = enterpriseDate
    ? localTimeFormatter.format(enterpriseDate)
    : "--:--:--";
  const utcTime = enterpriseDate
    ? utcTimeFormatter.format(enterpriseDate)
    : "--:--:--";
  const machineTime = enterpriseDate?.toISOString();

  return (
    <section
      className="flex shrink-0 items-center gap-2 rounded-2xl border border-cyan-300/12 bg-cyan-300/[0.045] px-2.5 py-2 2xl:gap-3 2xl:px-3"
      aria-label="Enterprise time controls"
    >
      <div className="flex items-center gap-2 border-r border-white/8 pr-2 2xl:pr-3">
        <StudioIcon name="clock" className="h-4 w-4 shrink-0 text-cyan-200" />
        <div>
          <div className="text-[0.58rem] uppercase tracking-[0.22em] text-cyan-100/65">
            Enterprise Clock
          </div>
          <div
            className="mt-1 flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.16em]"
            aria-live="polite"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                clock.isRunning
                  ? "bg-emerald-300 shadow-[0_0_8px_rgba(74,222,128,0.7)]"
                  : "bg-amber-300"
              }`}
            />
            <span className={clock.isRunning ? "text-emerald-200" : "text-amber-200"}>
              {clock.isRunning ? "Running" : "Paused"} · {clock.speed}×
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 border-r border-white/8 pr-2 2xl:gap-3 2xl:pr-3">
        <ClockValue label="Local" value={localTime} dateTime={machineTime} />
        <ClockValue label="UTC" value={utcTime} dateTime={machineTime} />
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1" role="group" aria-label="Simulation playback">
          <button
            type="button"
            onClick={clock.pause}
            disabled={!clock.isRunning}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[0.62rem] uppercase tracking-[0.12em] text-studio-mist transition hover:border-cyan-300/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/45 disabled:cursor-not-allowed disabled:opacity-35"
          >
            Pause
          </button>
          <button
            type="button"
            onClick={clock.resume}
            disabled={clock.isRunning}
            className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[0.62rem] uppercase tracking-[0.12em] text-studio-mist transition hover:border-cyan-300/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/45 disabled:cursor-not-allowed disabled:opacity-35"
          >
            Resume
          </button>
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Simulation speed">
          {ENTERPRISE_SPEEDS.map((availableSpeed) => {
            const selected = clock.speed === availableSpeed;

            return (
              <button
                key={availableSpeed}
                type="button"
                onClick={() => clock.setSpeed(availableSpeed)}
                aria-pressed={selected}
                aria-label={`Set simulation speed to ${availableSpeed} times`}
                className={`min-w-7 rounded-lg border px-1.5 py-1 text-[0.62rem] tabular-nums transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/45 ${
                  selected
                    ? "border-cyan-300/40 bg-cyan-300/14 text-cyan-100"
                    : "border-white/8 bg-white/[0.025] text-studio-mist hover:border-cyan-300/25 hover:text-white"
                }`}
              >
                {availableSpeed}×
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
