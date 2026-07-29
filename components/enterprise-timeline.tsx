"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import type { EnterpriseTimelineEvent, EntityReference } from "@/types/studio";

const timelineTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Bangkok",
});

const severityPresentation = {
  info: {
    symbol: "i",
    label: "Info",
    marker: "border-sky-300/35 bg-sky-300/10 text-sky-100",
  },
  success: {
    symbol: "✓",
    label: "Success",
    marker: "border-emerald-300/35 bg-emerald-300/10 text-emerald-100",
  },
  warning: {
    symbol: "!",
    label: "Warning",
    marker: "border-amber-300/40 bg-amber-300/10 text-amber-100",
  },
  critical: {
    symbol: "×",
    label: "Critical",
    marker: "border-rose-300/40 bg-rose-300/10 text-rose-100",
  },
} as const;

export function EnterpriseTimeline({
  events,
  resolveReference,
  onSelectEntity,
}: {
  events: readonly EnterpriseTimelineEvent[];
  resolveReference: (event: EnterpriseTimelineEvent) => EntityReference | null;
  onSelectEntity: (reference: EntityReference) => void;
}) {
  const orderedEvents = useMemo(
    () =>
      [...events].sort(
        (left, right) => Date.parse(right.timestamp) - Date.parse(left.timestamp),
      ),
    [events],
  );

  return (
    <section className="studio-panel flex h-full min-h-0 min-w-0 flex-col rounded-[var(--panel-radius)] p-3.5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
            Enterprise Timeline
          </div>
          <div className="mt-1 text-xs text-cyan-100/75">Newest operational events</div>
        </div>
        <div className="shrink-0 rounded-full border border-cyan-300/15 bg-cyan-300/[0.06] px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.16em] text-cyan-100">
          {orderedEvents.length} events
        </div>
      </div>

      <div
        className="mt-2.5 min-h-0 flex-1 space-y-2 overflow-y-auto pr-1"
        aria-label="Enterprise event stream, newest first"
      >
        {orderedEvents.map((event, index) => {
          const severity = severityPresentation[event.severity];
          const reference = resolveReference(event);

          return (
            <motion.button
              key={event.id}
              type="button"
              onClick={() => {
                if (reference) {
                  onSelectEntity(reference);
                }
              }}
              disabled={!reference}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, delay: Math.min(index * 0.025, 0.15) }}
              className="relative w-full rounded-xl border border-white/8 bg-white/[0.035] px-3 py-2.5 text-left transition hover:border-cyan-300/25 hover:bg-cyan-300/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 disabled:cursor-default"
              aria-label={`${event.category} event, ${severity.label}: ${event.title}`}
            >
              <span className="absolute bottom-0 left-[1.35rem] top-0 w-px bg-white/8" />
              <div className="relative flex items-start gap-2.5">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.65rem] font-semibold ${severity.marker}`}
                  aria-hidden="true"
                >
                  {severity.symbol}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-xs font-medium text-white">{event.title}</span>
                      <span className="shrink-0 rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[0.55rem] uppercase tracking-[0.12em] text-studio-mist">
                        {event.category}
                      </span>
                    </span>
                    <time
                      dateTime={event.timestamp}
                      className="shrink-0 font-mono text-[0.62rem] tabular-nums text-studio-mist/75"
                    >
                      {timelineTimeFormatter.format(new Date(event.timestamp))} ICT
                    </time>
                  </span>
                  <span className="mt-1 block line-clamp-1 text-[0.68rem] leading-4 text-studio-mist">
                    {event.description}
                  </span>
                  <span className="mt-1 block text-[0.55rem] uppercase tracking-[0.14em] text-studio-mist/60">
                    Severity: {severity.label}
                  </span>
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
