import { KernelSnapshotMappingError } from "./kernel-snapshot-contract.ts";
import type { KernelSnapshotDataSource } from "./kernel-snapshot-data-source.ts";
import type { KernelOperationalProjection } from "../types/studio.ts";

export const KERNEL_SNAPSHOT_REFRESH_INTERVAL_MS = 15_000;

type RefreshFailureStatus =
  | "disconnected"
  | "incompatible"
  | "rejected";

export type KernelSnapshotRefreshState =
  | { status: "loading" }
  | {
      status: "connected" | "refreshing" | "recovered";
      projection: KernelOperationalProjection;
    }
  | {
      status: "degraded";
      projection: KernelOperationalProjection;
      failure: RefreshFailureStatus;
      message: string;
    }
  | {
      status: RefreshFailureStatus;
      message: string;
    };

export interface KernelRefreshScheduler {
  schedule(callback: () => void, delayMs: number): unknown;
  cancel(handle: unknown): void;
}

const defaultScheduler: KernelRefreshScheduler = {
  schedule: (callback, delayMs) => setTimeout(callback, delayMs),
  cancel: (handle) => clearTimeout(handle as ReturnType<typeof setTimeout>),
};

function failureFrom(error: unknown): {
  status: RefreshFailureStatus;
  message: string;
} {
  if (error instanceof KernelSnapshotMappingError) {
    return {
      status:
        error.code === "INCOMPATIBLE_VERSION"
          ? "incompatible"
          : error.code === "REJECTED_INTAKE"
            ? "rejected"
            : "disconnected",
      message: error.message,
    };
  }
  return {
    status: "disconnected",
    message: "CHELA-X Kernel snapshot is unavailable.",
  };
}

export class KernelSnapshotRefreshController {
  private readonly source: Pick<
    KernelSnapshotDataSource,
    "getOperationalProjection"
  >;
  private readonly intervalMs: number;
  private readonly scheduler: KernelRefreshScheduler;
  private state: KernelSnapshotRefreshState = { status: "loading" };
  private readonly listeners = new Set<
    (state: KernelSnapshotRefreshState) => void
  >();
  private activeRequest: Promise<void> | null = null;
  private abortController: AbortController | null = null;
  private scheduledRefresh: unknown = null;
  private running = false;
  private requestSequence = 0;
  private lastSuccessfulProjection: KernelOperationalProjection | null = null;
  private hadFailureAfterSuccess = false;

  constructor(
    source: Pick<KernelSnapshotDataSource, "getOperationalProjection">,
    intervalMs = KERNEL_SNAPSHOT_REFRESH_INTERVAL_MS,
    scheduler: KernelRefreshScheduler = defaultScheduler,
  ) {
    this.source = source;
    this.intervalMs = intervalMs;
    this.scheduler = scheduler;
  }

  getState(): KernelSnapshotRefreshState {
    return this.state;
  }

  subscribe(
    listener: (state: KernelSnapshotRefreshState) => void,
  ): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  start(): void {
    if (this.running) {
      return;
    }
    this.running = true;
    void this.refresh();
  }

  stop(): void {
    this.running = false;
    this.requestSequence += 1;
    this.abortController?.abort();
    this.abortController = null;
    this.activeRequest = null;
    if (this.scheduledRefresh !== null) {
      this.scheduler.cancel(this.scheduledRefresh);
      this.scheduledRefresh = null;
    }
  }

  refresh(): Promise<void> {
    if (this.activeRequest) {
      return this.activeRequest;
    }

    const sequence = ++this.requestSequence;
    this.abortController = new AbortController();
    if (this.lastSuccessfulProjection) {
      this.publish({
        status: "refreshing",
        projection: this.lastSuccessfulProjection,
      });
    } else {
      this.publish({ status: "loading" });
    }

    const request = this.source
      .getOperationalProjection(this.abortController.signal)
      .then((projection) => {
        if (sequence !== this.requestSequence) {
          return;
        }
        const recovered = this.hadFailureAfterSuccess;
        this.lastSuccessfulProjection = projection;
        this.hadFailureAfterSuccess = false;
        this.publish({
          status: recovered ? "recovered" : "connected",
          projection,
        });
      })
      .catch((error: unknown) => {
        if (sequence !== this.requestSequence) {
          return;
        }
        const failure = failureFrom(error);
        if (this.lastSuccessfulProjection) {
          this.hadFailureAfterSuccess = true;
          this.publish({
            status: "degraded",
            projection: this.lastSuccessfulProjection,
            failure: failure.status,
            message: failure.message,
          });
        } else {
          this.publish(failure);
        }
      })
      .finally(() => {
        if (sequence === this.requestSequence) {
          this.abortController = null;
          this.activeRequest = null;
          if (this.running) {
            this.scheduledRefresh = this.scheduler.schedule(() => {
              this.scheduledRefresh = null;
              void this.refresh();
            }, this.intervalMs);
          }
        }
      });

    this.activeRequest = request;
    return request;
  }

  private publish(state: KernelSnapshotRefreshState): void {
    this.state = state;
    this.listeners.forEach((listener) => listener(state));
  }
}
