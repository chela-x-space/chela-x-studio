import type { ReactNode } from "react";

export function RelationshipList({
  title,
  items,
  emptyLabel = "Unavailable",
}: {
  title: string;
  items: ReactNode[];
  emptyLabel?: string;
}) {
  return (
    <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
      <div className="text-[0.68rem] uppercase tracking-[0.2em] text-studio-mist/65">{title}</div>
      <div className="mt-4 space-y-2">
        {items.length > 0 ? items : <div className="text-sm text-studio-mist">{emptyLabel}</div>}
      </div>
    </section>
  );
}
