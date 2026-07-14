import Link from "next/link";
import { AppShell } from "@/components/app-shell/app-shell";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <AppShell title="Not Found" breadcrumbs={[{ label: "Studio" }, { label: "Not Found" }]}>
      <div className="space-y-5">
        <EmptyState
          title="The requested Studio entity or route is unavailable"
          detail="The current mock snapshot does not contain the requested page or entity id. The application remained stable and no runtime command was executed."
        />
        <Link
          href="/dashboard"
          className="inline-flex rounded-full border border-cyan-300/18 bg-cyan-300/[0.08] px-4 py-2 text-sm text-white transition hover:bg-cyan-300/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
        >
          Return to dashboard
        </Link>
      </div>
    </AppShell>
  );
}
