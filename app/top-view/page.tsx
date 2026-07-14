import { AppShell } from "@/components/app-shell/app-shell";
import { StudioShell } from "@/components/studio-shell";
import type { EntityReference, SelectedEntityKind } from "@/types/studio";

const allowedKinds: SelectedEntityKind[] = [
  "department",
  "room",
  "workstation",
  "digital-employee",
  "workflow",
  "enterprise-core",
  "decision",
  "alert",
];

function parseSelection(searchParams?: Record<string, string | string[] | undefined>): EntityReference | null {
  const rawKind = searchParams?.entityKind;
  const rawId = searchParams?.entityId;
  const kind = typeof rawKind === "string" ? rawKind : null;
  const id = typeof rawId === "string" ? rawId : null;

  if (!kind || !id || !allowedKinds.includes(kind as SelectedEntityKind)) {
    return null;
  }

  return { kind: kind as SelectedEntityKind, id };
}

export default function TopViewPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  return (
    <AppShell
      title="Enterprise Headquarters Top View"
      breadcrumbs={[{ label: "Studio", href: "/dashboard" }, { label: "Top View" }]}
      fullBleed
    >
      <div className="h-full overflow-auto rounded-[var(--panel-radius)] border border-white/8 bg-[#040913] p-[var(--shell-gap)]">
        <StudioShell embedded initialSelection={parseSelection(searchParams)} />
      </div>
    </AppShell>
  );
}
