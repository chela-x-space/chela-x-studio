import type { StudioDataSource } from "./studio-data-source.ts";
import {
  KernelSnapshotMappingError,
  mapKernelOperationalProjection,
  parseKernelExternalSnapshot,
} from "./kernel-snapshot-contract.ts";
import type {
  KernelOperationalProjection,
  StudioSnapshot,
} from "../types/studio.ts";

export interface KernelSnapshotFetch {
  (input: string, init?: RequestInit): Promise<Response>;
}

export class KernelSnapshotDataSource {
  private readonly presentationSource: Pick<StudioDataSource, "getSnapshot">;
  private readonly endpoint: string;
  private readonly fetchSnapshot: KernelSnapshotFetch;

  constructor(
    presentationSource: Pick<StudioDataSource, "getSnapshot">,
    endpoint: string,
    fetchSnapshot: KernelSnapshotFetch = (input, init) => fetch(input, init),
  ) {
    this.presentationSource = presentationSource;
    this.endpoint = endpoint;
    this.fetchSnapshot = fetchSnapshot;
  }

  async getOperationalProjection(
    signal?: AbortSignal,
  ): Promise<KernelOperationalProjection> {
    let response: Response;
    try {
      response = await this.fetchSnapshot(this.endpoint, {
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal,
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
    return mapKernelOperationalProjection(dto);
  }

  async getSnapshot(signal?: AbortSignal): Promise<StudioSnapshot> {
    return {
      ...this.presentationSource.getSnapshot(),
      kernelOperational: await this.getOperationalProjection(signal),
    };
  }
}
