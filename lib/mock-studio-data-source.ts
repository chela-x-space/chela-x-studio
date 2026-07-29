import { studioSnapshot } from "@/data/studio-data";
import type { StudioDataSource } from "@/lib/studio-data-source";

export class MockStudioDataSource implements StudioDataSource {
  getSnapshot() {
    return studioSnapshot;
  }

  getEnterpriseOverview() {
    return studioSnapshot.enterprise.overview;
  }

  getDepartments() {
    return studioSnapshot.departments;
  }

  getRooms() {
    return studioSnapshot.rooms;
  }

  getWorkstations() {
    return studioSnapshot.workstations;
  }

  getDigitalEmployees() {
    return studioSnapshot.digitalEmployees;
  }

  getWorkflows() {
    return studioSnapshot.workflows;
  }

  getWorkflowRoutes() {
    return studioSnapshot.workflowRoutes;
  }

  getTasks() {
    return studioSnapshot.tasks;
  }

  getDecisions() {
    return studioSnapshot.decisions;
  }

  getAlerts() {
    return studioSnapshot.alerts;
  }

  getActivities() {
    return studioSnapshot.activities;
  }

  getTimelineEvents() {
    return studioSnapshot.timelineEvents;
  }

  getEnterpriseCore() {
    return studioSnapshot.enterpriseCore;
  }
}

export const mockStudioDataSource = new MockStudioDataSource();
