export function LoadingPanel({ label = "Loading Studio view..." }: { label?: string }) {
  return (
    <section className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-8">
      <div className="h-3 w-32 rounded-full bg-white/10" />
      <div className="mt-5 h-8 w-64 rounded-full bg-white/10" />
      <div className="mt-4 h-24 rounded-[1rem] bg-white/[0.05]" />
      <div className="mt-4 text-sm text-studio-mist">{label}</div>
    </section>
  );
}
