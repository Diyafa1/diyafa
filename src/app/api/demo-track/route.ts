import { NextResponse } from "next/server";
import { trackDemo } from "@/lib/demo-track";

/** Demo site only: records the pages a prospect visits (sent by <DemoTracker />). */
export async function POST(req: Request) {
  const { path } = (await req.json().catch(() => ({}))) as { path?: string };
  if (typeof path === "string" && path.startsWith("/") && !path.startsWith("/suivi-demo")) await trackDemo("view", undefined, path);
  return NextResponse.json({ ok: true });
}
