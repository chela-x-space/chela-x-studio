export function MockModeBadge({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-full border border-amber-300/16 bg-amber-300/[0.08] text-amber-100/82 ${
        compact ? "px-2.5 py-1 text-[0.58rem]" : "px-3 py-1.5 text-[0.62rem]"
      } uppercase tracking-[0.18em]`}
    >
      Kernel disconnected · mock data mode
    </div>
  );
}
