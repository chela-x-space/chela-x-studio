import { AppShell } from "@/components/app-shell/app-shell";
import { LoadingPanel } from "@/components/ui/loading-panel";

export default function Loading() {
  return (
    <AppShell title="Loading Studio" breadcrumbs={[{ label: "Studio" }]}>
      <LoadingPanel />
    </AppShell>
  );
}
