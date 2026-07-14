"use client";

export function ErrorState({
  title,
  detail,
  onRetry,
}: {
  title: string;
  detail: string;
  onRetry?: () => void;
}) {
  return (
    <section className="rounded-[1.5rem] border border-rose-400/14 bg-rose-400/[0.06] p-8">
      <h2 className="font-display text-xl text-white">{title}</h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-rose-100/80">{detail}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 rounded-full border border-rose-300/22 bg-rose-300/[0.08] px-4 py-2 text-sm text-white transition hover:bg-rose-300/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70"
        >
          Retry
        </button>
      ) : null}
    </section>
  );
}
