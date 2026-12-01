import "server-only";
import { cookies } from "next/headers";
import { db } from "./db";
import { demoMode } from "./demo-seed";

/** Demo site only: who tried the demo and what they did. Does nothing on a real site. */
export const DEMO_VISITOR_COOKIE = "demo_visitor";

export async function demoVisitorId(): Promise<string | null> {
  if (!demoMode()) return null;
  return (await cookies()).get(DEMO_VISITOR_COOKIE)?.value ?? null;
}

export async function trackDemo(kind: string, detail?: string, path?: string) {
  const id = await demoVisitorId();
  if (!id) return;
  try {
    await db.demoEvent.create({ data: { visitorId: id, kind, detail: detail?.slice(0, 200), path: path?.slice(0, 200) } });
    await db.demoVisitor.update({ where: { id }, data: { lastSeenAt: new Date() } });
  } catch {
    // unknown visitor (cookie from another database): ignore
  }
}
