"use client";

import { useEffect, useState } from "react";
import { MockModeBadge } from "@/components/ui/mock-mode-badge";

type Density = "comfortable" | "compact";
type Motion = "full" | "reduced";
type Theme = "command" | "night";

function readStoredValue<T extends string>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  const value = window.localStorage.getItem(key);
  return (value as T) || fallback;
}

export function SettingsPanel() {
  const [density, setDensity] = useState<Density>("comfortable");
  const [motion, setMotion] = useState<Motion>("full");
  const [theme, setTheme] = useState<Theme>("command");

  useEffect(() => {
    setDensity(readStoredValue("studio-density", "comfortable"));
    setMotion(readStoredValue("studio-motion", "full"));
    setTheme(readStoredValue("studio-theme", "command"));
  }, []);

  useEffect(() => {
    window.localStorage.setItem("studio-density", density);
  }, [density]);

  useEffect(() => {
    window.localStorage.setItem("studio-motion", motion);
  }, [motion]);

  useEffect(() => {
    window.localStorage.setItem("studio-theme", theme);
  }, [theme]);

  return (
    <div className="space-y-5">
      <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
        <h2 className="font-display text-xl text-white">Studio Settings</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-studio-mist">
          These controls are visual-only. They do not change enterprise data, runtime behavior, or Kernel connectivity.
        </p>
        <div className="mt-4">
          <MockModeBadge />
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <label className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
          <div className="text-sm text-white">Theme preference</div>
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value as Theme)}
            className="mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white"
          >
            <option value="command">Command Center</option>
            <option value="night">Night Ops</option>
          </select>
        </label>

        <label className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
          <div className="text-sm text-white">Animation preference</div>
          <select
            value={motion}
            onChange={(event) => setMotion(event.target.value as Motion)}
            className="mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white"
          >
            <option value="full">Full motion</option>
            <option value="reduced">Reduced motion</option>
          </select>
        </label>

        <label className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
          <div className="text-sm text-white">Density preference</div>
          <select
            value={density}
            onChange={(event) => setDensity(event.target.value as Density)}
            className="mt-3 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white"
          >
            <option value="comfortable">Comfortable</option>
            <option value="compact">Compact</option>
          </select>
        </label>
      </section>
    </div>
  );
}
