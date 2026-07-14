export function StatusBadge({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "healthy" | "warning" | "critical" | "decision" | "neutral";
}) {
  const tones = {
    healthy: "border-emerald-400/18 bg-emerald-400/[0.12] text-emerald-200",
    warning: "border-amber-400/18 bg-amber-400/[0.12] text-amber-100",
    critical: "border-rose-400/18 bg-rose-400/[0.12] text-rose-100",
    decision: "border-violet-400/18 bg-violet-400/[0.12] text-violet-100",
    neutral: "border-white/10 bg-white/[0.06] text-studio-mist",
  };

  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs ${tones[tone]}`}>
      {label}
    </span>
  );
}
