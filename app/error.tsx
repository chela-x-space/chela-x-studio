"use client";

import { AppShell } from "@/components/app-shell/app-shell";
import { ErrorState } from "@/components/ui/error-state";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <AppShell title="Studio Error" breadcrumbs={[{ label: "Studio" }]}>
      <ErrorState
        title="Studio page failed to render"
        detail={error.message || "An unexpected frontend error occurred while rendering this route."}
        onRetry={reset}
      />
    </AppShell>
  );
}
