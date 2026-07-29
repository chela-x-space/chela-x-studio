import type {
  EnterpriseTimelineEvent,
  EntityReference,
  StudioSnapshot,
} from "@/types/studio";

export function resolveTimelineEventReference(
  event: EnterpriseTimelineEvent,
  snapshot: StudioSnapshot,
): EntityReference | null {
  if (
    event.relatedEmployeeId &&
    snapshot.digitalEmployees.some((employee) => employee.id === event.relatedEmployeeId)
  ) {
    return { kind: "digital-employee", id: event.relatedEmployeeId };
  }

  if (
    event.relatedWorkflowId &&
    snapshot.workflows.some((workflow) => workflow.id === event.relatedWorkflowId)
  ) {
    return { kind: "workflow", id: event.relatedWorkflowId };
  }

  if (event.relatedRoomId && snapshot.rooms.some((room) => room.id === event.relatedRoomId)) {
    return { kind: "room", id: event.relatedRoomId };
  }

  return null;
}
