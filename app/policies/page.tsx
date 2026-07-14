import { AppShell } from "@/components/app-shell/app-shell";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";
import { getDepartments, getPolicies } from "@/lib/studio-queries";

export default function PoliciesPage() {
  const policies = getPolicies();
  const departmentMap = new Map(getDepartments().map((department) => [department.id, department] as const));

  return (
    <AppShell title="Policies" breadcrumbs={[{ label: "Studio", href: "/top-view" }, { label: "Policies" }]}>
      <div className="space-y-5">
        <PageHeader
          eyebrow="Policy Catalogue"
          title="Studio Policies"
          description="Mock policy records show effect, scope, status, and evaluation references without implementing enforcement commands."
        />
        <section className="grid gap-4 xl:grid-cols-2">
          {policies.map((policy) => (
            <article key={policy.id} className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-5 shadow-panel">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg text-white">{policy.name}</h2>
                <StatusBadge label={policy.status} tone={policy.status === "Active" ? "healthy" : policy.status === "Reviewing" ? "warning" : "decision"} />
              </div>
              <div className="mt-3 text-sm leading-6 text-studio-mist">{policy.effect}</div>
              <div className="mt-4 grid gap-2 text-sm text-studio-mist">
                <div>Scope: {policy.scope}</div>
                <div>Evaluation: {policy.evaluationReference}</div>
                <div>
                  Related departments:{" "}
                  {policy.relatedDepartmentIds.map((departmentId) => departmentMap.get(departmentId)?.shortName ?? departmentId).join(", ")}
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
