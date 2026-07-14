"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "@/components/sidebar";
import { MockModeBadge } from "@/components/ui/mock-mode-badge";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";

export function AppShell({
  title,
  breadcrumbs,
  children,
  inspector,
  topBarDetail,
  fullBleed = false,
}: {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  children: ReactNode;
  inspector?: ReactNode;
  topBarDetail?: ReactNode;
  fullBleed?: boolean;
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent p-[var(--shell-gap)] text-white">
      <div className="mx-auto grid min-h-[calc(100vh-2*var(--shell-gap))] max-w-[1880px] grid-cols-1 gap-[var(--shell-gap)] xl:grid-cols-[var(--sidebar-width)_minmax(0,1fr)]">
        <div className="hidden xl:block">
          <Sidebar />
        </div>

        <div className="flex min-h-0 min-w-0 flex-col gap-[var(--shell-gap)]">
          <header className="studio-panel flex min-h-[4.8rem] flex-wrap items-center justify-between gap-4 rounded-[var(--panel-radius)] px-4 py-3 lg:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="studio-control xl:hidden"
                aria-label="Open navigation"
              >
                <span className="flex flex-col gap-1">
                  <span className="block h-0.5 w-4 rounded-full bg-white" />
                  <span className="block h-0.5 w-4 rounded-full bg-white" />
                  <span className="block h-0.5 w-4 rounded-full bg-white" />
                </span>
              </button>
              <div className="min-w-0">
                {breadcrumbs && breadcrumbs.length > 0 ? <Breadcrumbs items={breadcrumbs} /> : null}
                <div className="mt-1 truncate font-display text-lg text-white">{title}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {topBarDetail}
              <MockModeBadge />
            </div>
          </header>

          <div className={`grid min-h-0 min-w-0 gap-[var(--shell-gap)] ${inspector ? "2xl:grid-cols-[minmax(0,1fr)_22rem]" : ""}`}>
            <main className={`min-w-0 ${fullBleed ? "min-h-[calc(100vh-8.6rem)]" : ""}`}>{children}</main>
            {inspector ? <aside className="min-w-0">{inspector}</aside> : null}
          </div>
        </div>
      </div>

      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 bg-[#02060d]/80 p-4 xl:hidden">
          <div className="mx-auto flex h-full max-w-sm flex-col rounded-[1.6rem] border border-white/10 bg-[#08111d] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
            <div className="mb-4 flex items-center justify-between">
              <div className="font-display text-lg text-white">Navigation</div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="studio-control"
                aria-label="Close navigation"
              >
                <span className="text-lg leading-none">×</span>
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <Sidebar onNavigate={() => setMobileNavOpen(false)} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
