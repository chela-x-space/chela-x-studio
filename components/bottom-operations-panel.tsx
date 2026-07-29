import { motion } from "framer-motion";
import { EnterpriseTimeline } from "@/components/enterprise-timeline";
import { createStudioRegistry } from "@/lib/studio-selectors";
import type {
  EnterpriseTimelineEvent,
  EntityReference,
  StudioSnapshot,
} from "@/types/studio";

function MiniBars({ values }: { values: number[] }) {
  const max = Math.max(...values, 1);

  return (
    <div className="flex h-20 items-end gap-2">
      {values.map((value, index) => (
        <div
          key={`${value}-${index}`}
          className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-400/75 to-cyan-200"
          style={{ height: `${(value / max) * 100}%` }}
        />
      ))}
    </div>
  );
}

export function BottomOperationsPanel({
  snapshot,
  registry,
  selectedEntity,
  selectedEntityData,
  resolveTimelineReference,
  onSelectEntity,
}: {
  snapshot: StudioSnapshot;
  registry: ReturnType<typeof createStudioRegistry>;
  selectedEntity: EntityReference | null;
  selectedEntityData: unknown | null;
  resolveTimelineReference: (event: EnterpriseTimelineEvent) => EntityReference | null;
  onSelectEntity: (reference: EntityReference) => void;
}) {
  const fallbackEmployee = snapshot.digitalEmployees[0];

  const employeeId =
    selectedEntity?.kind === "digital-employee"
      ? selectedEntity.id
      : selectedEntity?.kind === "workstation"
        ? registry.getWorkstationById(selectedEntity.id)?.assignedEmployeeId
        : null;

  const activeEmployee = (employeeId ? registry.getEmployeeById(employeeId) : undefined) ?? fallbackEmployee;
  const currentTask = activeEmployee.currentTaskId
    ? registry.getTaskById(activeEmployee.currentTaskId)
    : undefined;
  const queueTasks = activeEmployee.queueTaskIds
    .map((taskId) => registry.getTaskById(taskId))
    .filter((task): task is NonNullable<typeof task> => Boolean(task));
  const lastDecision = activeEmployee.lastDecisionId
    ? registry.getDecisionById(activeEmployee.lastDecisionId)
    : undefined;

  return (
    <motion.section
      key={activeEmployee.id}
      initial={{ opacity: 0.72, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      className="grid h-full min-w-0 grid-cols-1 gap-3 xl:grid-cols-[1.1fr_1.25fr_1fr_0.95fr_2fr]"
    >
      <div className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">Selected Employee</div>
        <div className="mt-2 truncate font-display text-[clamp(0.95rem,0.95vw,1.2rem)] text-white" title={activeEmployee.displayName}>
          {activeEmployee.displayName}
        </div>
        <div className="mt-1 truncate text-sm text-cyan-100" title={activeEmployee.jobTitle}>{activeEmployee.jobTitle}</div>
        <div className="mt-3 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2.5 text-sm text-studio-mist">
          {registry.getDepartmentById(activeEmployee.departmentId)?.name ?? "Unavailable"}
        </div>
      </div>

      <div className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">Current Task</div>
        <div className="mt-2 text-[clamp(0.88rem,0.85vw,1rem)] text-white">{currentTask?.name ?? "Unavailable"}</div>
        <div className="mt-3 rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2.5 text-sm text-studio-mist">
          Last decision: {lastDecision?.name ?? "Unavailable"}
        </div>
      </div>

      <div className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
        <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">Task Queue</div>
        <div className="mt-2 space-y-2">
          {queueTasks.slice(0, 3).map((task) => (
            <div
              key={task.id}
              className="rounded-2xl border border-white/8 bg-white/[0.04] px-3 py-2 text-sm text-white"
            >
              {task.name}
            </div>
          ))}
        </div>
      </div>

      <div className="studio-panel min-w-0 rounded-[var(--panel-radius)] p-4">
        <div className="flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-[0.3em] text-studio-mist/60">24-Hour Performance</div>
          <div className="text-sm text-white">{activeEmployee.successRate}%</div>
        </div>
        <div className="mt-3">
          <MiniBars values={activeEmployee.performance24h} />
        </div>
      </div>

      <EnterpriseTimeline
        events={snapshot.timelineEvents}
        resolveReference={resolveTimelineReference}
        onSelectEntity={onSelectEntity}
      />
    </motion.section>
  );
}
