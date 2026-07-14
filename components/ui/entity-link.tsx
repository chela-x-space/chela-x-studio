import Link from "next/link";

export function EntityLink({
  href,
  label,
  caption,
}: {
  href?: string;
  label: string;
  caption?: string;
}) {
  const content = (
    <>
      <div className="text-sm text-white transition group-hover:text-cyan-100">{label}</div>
      {caption ? <div className="mt-1 text-xs text-studio-mist">{caption}</div> : null}
    </>
  );

  if (!href || href === "#") {
    return (
      <div className="group rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3">
        {content}
      </div>
    );
  }

  return (
    <Link
      href={href}
      className="group rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3 transition hover:border-cyan-300/24 hover:bg-cyan-300/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
    >
      {content}
    </Link>
  );
}
