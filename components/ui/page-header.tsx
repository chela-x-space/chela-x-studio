import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
      {breadcrumbs && breadcrumbs.length > 0 ? <Breadcrumbs items={breadcrumbs} /> : null}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0">
          {eyebrow ? (
            <div className="text-[0.68rem] uppercase tracking-[0.22em] text-studio-mist/70">
              {eyebrow}
            </div>
          ) : null}
          <h1 className="mt-2 font-display text-[clamp(1.45rem,2vw,2.3rem)] text-white">{title}</h1>
          {description ? <p className="mt-3 max-w-3xl text-sm leading-6 text-studio-mist">{description}</p> : null}
        </div>
        {actions ? <div className="shrink-0">{actions}</div> : null}
      </div>
    </header>
  );
}
