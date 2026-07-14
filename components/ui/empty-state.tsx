export function EmptyState({
  title,
  detail,
}: {
  title: string;
  detail: string;
}) {
  return (
    <section className="rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.025] p-8 text-center">
      <h2 className="font-display text-xl text-white">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-studio-mist">{detail}</p>
    </section>
  );
}
