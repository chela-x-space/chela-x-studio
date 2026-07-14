"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import { BottomOperationsPanel } from "@/components/bottom-operations-panel";
import { OfficeMap } from "@/components/office-map";
import { RightRail } from "@/components/right-rail";
import { Sidebar } from "@/components/sidebar";
import { TopStatusBar } from "@/components/top-status-bar";
import { alerts, liveActivity, recentDecisions, rooms, workflowLinks } from "@/data/studio-data";

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

export function StudioShell() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0].id);
  const [selectedDeskId, setSelectedDeskId] = useState<string | null>(rooms[0].desks[0].id);
  const [currentTime, setCurrentTime] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => setCurrentTime(formatTime(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const selectedRoom = useMemo(
    () => rooms.find((room) => room.id === selectedRoomId) ?? rooms[0],
    [selectedRoomId],
  );

  const selectedDesk = useMemo(
    () => selectedRoom.desks.find((desk) => desk.id === selectedDeskId) ?? null,
    [selectedDeskId, selectedRoom],
  );

  return (
    <main className="h-screen overflow-hidden bg-[#040913] p-4 text-white">
      <div className="studio-app-grid mx-auto grid h-full max-w-[1820px] gap-4 xl:grid-cols-[92px_minmax(0,1fr)_360px] xl:grid-rows-[88px_minmax(0,1fr)_208px]">
        <div className="xl:row-span-3">
          <Sidebar />
        </div>

        <div className="xl:col-start-2 xl:row-start-1">
          <TopStatusBar currentTime={currentTime} />
        </div>

        <div className="min-h-0 xl:col-start-2 xl:row-start-2">
          <OfficeMap
            rooms={rooms}
            links={workflowLinks}
            selectedRoomId={selectedRoom.id}
            selectedDeskId={selectedDesk?.id ?? null}
            onSelectRoom={(roomId) => {
              startTransition(() => {
                setSelectedRoomId(roomId);
                setSelectedDeskId(null);
              });
            }}
            onSelectDesk={(roomId, deskId) => {
              startTransition(() => {
                setSelectedRoomId(roomId);
                setSelectedDeskId(deskId);
              });
            }}
          />
        </div>

        <div className="min-h-0 xl:col-start-3 xl:row-span-2 xl:row-start-1">
          <RightRail
            room={selectedRoom}
            desk={selectedDesk}
            links={workflowLinks.filter(
              (link) => link.from === selectedRoom.id || link.to === selectedRoom.id,
            )}
            activity={liveActivity}
            alerts={alerts}
            decisions={recentDecisions}
          />
        </div>

        <div className="min-h-0 xl:col-start-2 xl:col-span-2 xl:row-start-3">
          <BottomOperationsPanel room={selectedRoom} desk={selectedDesk} />
        </div>
      </div>
    </main>
  );
}
