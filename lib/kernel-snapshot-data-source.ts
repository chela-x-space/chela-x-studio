import type { StudioDataSource } from "./studio-data-source";
import {
  KernelSnapshotMappingError,
  mapKernelOperationalProjection,
  parseKernelExternalSnapshot,
} from "./kernel-snapshot-contract";
import type { StudioSnapshot } from "../types/studio";

export interface KernelSnapshotFetch {
  (input: string, init?: RequestInit): Promise<Response>;
}

export class KernelSnapshotDataSource {
  private readonly presentationSource: StudioDataSource;
  private readonly endpoint: string;
  private readonly fetchSnapshot: KernelSnapshotFetch;

  constructor(
    presentationSource: StudioDataSource,
    endpoint: string,
    fetchSnapshot: KernelSnapshotFetch = fetch,
  ) {
    this.presentationSource = presentationSource;
    this.endpoint = endpoint;
    this.fetchSnapshot = fetchSnapshot;
  }

  async getSnapshot(): Promise<StudioSnapshot> {
    let response: Response;
    try {
      response = await this.fetchSnapshot(this.endpoint, {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });
    } catch {
      throw new KernelSnapshotMappingError(
        "DISCONNECTED",
        "CHELA-X Kernel is disconnected.",
      );
    }
    if (response.status === 409) {
      throw new KernelSnapshotMappingError(
        "REJECTED_INTAKE",
        "Kernel rejected the external snapshot intake.",
      );
    }
    if (!response.ok) {
      throw new KernelSnapshotMappingError(
        "DISCONNECTED",
        "CHELA-X Kernel snapshot is unavailable.",
      );
    }
    const dto = parseKernelExternalSnapshot(await response.json());
    return {
      ...this.presentationSource.getSnapshot(),
      kernelOperational: mapKernelOperationalProjection(dto),
    };
  }
}
