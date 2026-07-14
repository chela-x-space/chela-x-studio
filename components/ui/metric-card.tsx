import type { ReactNode } from "react";

export function MetricCard({
  label,
  value,
  tone = "text-white",
  detail,
}: {
  label: string;
  value: ReactNode;
  tone?: string;
  detail?: string;
}) {
  return (
    <section className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 shadow-panel">
      <div className="text-[0.68rem] uppercase tracking-[0.2em] text-studio-mist/65">{label}</div>
      <div className={`mt-3 font-display text-[clamp(1.1rem,1.35vw,1.8rem)] ${tone}`}>{value}</div>
      {detail ? <div className="mt-2 text-sm text-studio-mist">{detail}</div> : null}
    </section>
  );
}
