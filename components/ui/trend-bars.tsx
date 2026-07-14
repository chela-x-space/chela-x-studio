export function TrendBars({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);

  return (
    <div className="flex h-32 items-end gap-2">
      {values.map((value, index) => (
        <div key={`${value}-${index}`} className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-500/80 via-cyan-300/70 to-white/90" style={{ height: `${(value / max) * 100}%` }} />
      ))}
    </div>
  );
}
