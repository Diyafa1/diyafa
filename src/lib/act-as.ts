import "server-only";
import { cookies } from "next/headers";
import type { User } from "@prisma/client";
import { SESSION_COOKIE, verifySession } from "./session";
import { startSession } from "./auth";

/**
 * "Manage this account": the owner (or an employee allowed to manage hosts) works inside a host's space
 * as if they were the host. The admin's own session is kept aside in this cookie and restored afterwards.
 */
export const ACT_AS_COOKIE = "diyafa_act_as";
const opts = { httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 8 };

export async function startActingAs(target: Pick<User, "id" | "role">) {
  const jar = await cookies();
  const own = jar.get(SESSION_COOKIE)?.value;
  if (!own) return;
  // keep the admin's session only once (no chain of "acting as")
  if (!jar.get(ACT_AS_COOKIE)) jar.set(ACT_AS_COOKIE, own, opts);
  await startSession(target);
}

/** Back to the admin's own account. Returns false when there was nothing to restore. */
export async function stopActing(): Promise<boolean> {
  const jar = await cookies();
  const saved = jar.get(ACT_AS_COOKIE)?.value;
  jar.delete(ACT_AS_COOKIE);
  const s = await verifySession(saved);
  if (!saved || !s || (s.role !== "ADMIN" && s.role !== "STAFF")) return false;
  jar.set(SESSION_COOKIE, saved, { ...opts, maxAge: 60 * 60 * 24 * 30 });
  return true;
}

export async function isActingAs(): Promise<boolean> {
  return !!(await cookies()).get(ACT_AS_COOKIE)?.value;
}
