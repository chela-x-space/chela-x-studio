"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { OfficeRoom } from "@/components/office-room";
import { WorkflowOverlay } from "@/components/workflow-overlay";
import type { Room, WorkflowLink } from "@/types/studio";

interface RectMetric {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface SurfaceMetric {
  width: number;
  height: number;
}

export function OfficeMap({
  rooms,
  links,
  selectedRoomId,
  selectedDeskId,
  onSelectRoom,
  onSelectDesk,
}: {
  rooms: Room[];
  links: WorkflowLink[];
  selectedRoomId: string | null;
  selectedDeskId: string | null;
  onSelectRoom: (roomId: string) => void;
  onSelectDesk: (roomId: string, deskId: string) => void;
}) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const roomRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [roomMetrics, setRoomMetrics] = useState<Record<string, RectMetric>>({});
  const [surface, setSurface] = useState<SurfaceMetric>({ width: 0, height: 0 });

  useEffect(() => {
    const container = shellRef.current;

    if (!container) {
      return;
    }

    const measure = () => {
      const containerRect = container.getBoundingClientRect();
      const nextMetrics: Record<string, RectMetric> = {};
      setSurface({
        width: containerRect.width,
        height: containerRect.height,
      });

      rooms.forEach((room) => {
        const node = roomRefs.current[room.id];

        if (!node) {
          return;
        }

        const rect = node.getBoundingClientRect();
        nextMetrics[room.id] = {
          left: rect.left - containerRect.left,
          top: rect.top - containerRect.top,
          width: rect.width,
          height: rect.height,
        };
      });

      setRoomMetrics(nextMetrics);
    };

    const observer = new ResizeObserver(() => measure());
    observer.observe(container);
    rooms.forEach((room) => {
      const node = roomRefs.current[room.id];
      if (node) {
        observer.observe(node);
      }
    });

    const frame = requestAnimationFrame(measure);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [rooms]);

  const selectedRoom = useMemo(
    () => rooms.find((room) => room.id === selectedRoomId) ?? null,
    [rooms, selectedRoomId],
  );

  return (
    <section className="studio-panel flex h-full min-h-0 min-w-0 flex-col rounded-[var(--panel-radius)] p-4">
      <div className="mb-3 flex min-w-0 items-center justify-between gap-3 px-1">
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">
            Office Map
          </div>
          <div className="mt-1.5 truncate font-display text-[clamp(0.95rem,0.95vw,1.2rem)] text-white">
            Enterprise Office Grid
          </div>
        </div>
        <div className="shrink-0 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2 text-right text-[11px]">
          <div className="uppercase tracking-[0.24em] text-studio-mist/60">Selected</div>
          <div className="mt-1 max-w-[18ch] truncate text-white" title={selectedRoom?.name ?? "None"}>
            {selectedRoom?.name ?? "None"}
          </div>
        </div>
      </div>

      <div
        ref={shellRef}
        className="office-shell relative flex-1 overflow-hidden rounded-[calc(var(--panel-radius)-0.2rem)] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(86,224,255,0.12),transparent_30%),linear-gradient(180deg,#07101a,#050b14)] p-[var(--room-gap)]"
      >
        <div className="office-corridor absolute inset-[var(--room-gap)] rounded-[calc(var(--panel-radius)-0.5rem)]" />

        <WorkflowOverlay
          links={links}
          roomMetrics={roomMetrics}
          surface={surface}
          selectedRoomId={selectedRoomId}
        />

        <div className="office-building relative z-10 grid h-full min-h-0 grid-cols-4 grid-rows-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.05fr)] gap-[var(--room-gap)] [grid-template-areas:'ceo_strategy_news_aiLab''image_video_content_data''audit_audit_revenue_revenue']">
          {rooms.map((room) => (
            <OfficeRoom
              key={room.id}
              room={room}
              selected={room.id === selectedRoomId}
              selectedDeskId={room.id === selectedRoomId ? selectedDeskId : null}
              onSelectRoom={onSelectRoom}
              onSelectDesk={onSelectDesk}
              registerRef={(roomId, node) => {
                roomRefs.current[roomId] = node;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
