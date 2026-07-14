import type { ReactNode } from "react";
import type { RouteCategory } from "@/types/studio";

type IconName =
  | "top-view"
  | "dashboard"
  | "agents"
  | "workflows"
  | "tasks"
  | "decisions"
  | "policies"
  | "audit"
  | "revenue"
  | "reports"
  | "settings"
  | "bell"
  | "sliders"
  | "clock";

export function StudioIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  const paths: Record<IconName, ReactNode> = {
    "top-view": (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" {...common} />
        <path d="M8 8h8M8 12h4M8 16h10" {...common} />
      </>
    ),
    dashboard: (
      <>
        <rect x="3" y="3" width="8" height="8" rx="2" {...common} />
        <rect x="13" y="3" width="8" height="5" rx="2" {...common} />
        <rect x="13" y="10" width="8" height="11" rx="2" {...common} />
        <rect x="3" y="13" width="8" height="8" rx="2" {...common} />
      </>
    ),
    agents: (
      <>
        <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" {...common} />
        <path d="M4 20a4 4 0 0 1 8 0M13 20a3.5 3.5 0 0 1 7 0" {...common} />
      </>
    ),
    workflows: (
      <>
        <circle cx="6" cy="6" r="2.5" {...common} />
        <circle cx="18" cy="6" r="2.5" {...common} />
        <circle cx="12" cy="18" r="2.5" {...common} />
        <path d="M8.5 7.5 10 9m5.5-1.5L14 9m-1 2v4" {...common} />
      </>
    ),
    tasks: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" {...common} />
        <path d="m8 12 2 2 5-5M8 17h8" {...common} />
      </>
    ),
    decisions: (
      <>
        <path d="M12 3v7M9 6h6" {...common} />
        <path d="M7 14h10M9 18h6" {...common} />
        <path d="M6 10h12l-1.5 9h-9Z" {...common} />
      </>
    ),
    policies: (
      <>
        <path d="M12 3 5 6v5c0 4.5 3 8.1 7 10 4-1.9 7-5.5 7-10V6Z" {...common} />
        <path d="m9 11 2 2 4-4" {...common} />
      </>
    ),
    audit: (
      <>
        <circle cx="10" cy="10" r="5" {...common} />
        <path d="m21 21-5.2-5.2M10 8v4l2.5 1.5" {...common} />
      </>
    ),
    revenue: (
      <>
        <path d="M12 3v18M7.5 7.5c0-1.7 1.8-3 4.5-3s4.5 1.3 4.5 3-1.8 3-4.5 3-4.5 1.3-4.5 3 1.8 3 4.5 3 4.5 1.3 4.5 3" {...common} />
      </>
    ),
    reports: (
      <>
        <path d="M7 3h7l5 5v13H7z" {...common} />
        <path d="M14 3v5h5M10 13h6M10 17h4" {...common} />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" {...common} />
        <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 1 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 1 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6H20a2 2 0 1 1 0 4h-.2a1 1 0 0 0-.9.6Z" {...common} />
      </>
    ),
    bell: (
      <>
        <path d="M15 17H9a3 3 0 0 1-3-3v-3a6 6 0 1 1 12 0v3a3 3 0 0 1-3 3Z" {...common} />
        <path d="M10 20a2 2 0 0 0 4 0" {...common} />
      </>
    ),
    sliders: (
      <>
        <path d="M4 6h16M4 18h16M7 12h10" {...common} />
        <circle cx="9" cy="6" r="2" {...common} />
        <circle cx="15" cy="12" r="2" {...common} />
        <circle cx="12" cy="18" r="2" {...common} />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8" {...common} />
        <path d="M12 8v5l3 2" {...common} />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function routeColor(category: RouteCategory) {
  switch (category) {
    case "decision":
      return "#a78bfa";
    case "news":
      return "#56e0ff";
    case "image":
      return "#60a5fa";
    case "video":
      return "#f472b6";
    case "audit":
      return "#f5c35b";
    case "revenue":
      return "#4ade80";
  }
}
