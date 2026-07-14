import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex min-w-0 flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-studio-mist/70">
        {items.map((item, index) => {
          const last = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-2">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className="truncate rounded-md px-1 py-0.5 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={`truncate ${last ? "text-cyan-100" : ""}`}>{item.label}</span>
              )}
              {!last ? <span className="text-studio-mist/40">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
