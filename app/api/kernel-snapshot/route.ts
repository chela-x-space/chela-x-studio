import { NextResponse } from "next/server";

const DEFAULT_KERNEL_SNAPSHOT_URL =
  "http://127.0.0.1:3002/api/studio/external-snapshot";

export async function GET() {
  const endpoint =
    process.env.CHELA_X_KERNEL_SNAPSHOT_URL ?? DEFAULT_KERNEL_SNAPSHOT_URL;

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    const body = await response.text();

    return new NextResponse(body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
      },
    });
  } catch {
    return NextResponse.json(
      {
        code: "KERNEL_DISCONNECTED",
        message: "CHELA-X Kernel snapshot is unavailable.",
      },
      { status: 503 },
    );
  }
}
