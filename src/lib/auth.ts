import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import type { Role, User } from "@prisma/client";
import { db } from "./db";
import { SESSION_COOKIE, signSession, verifySession } from "./session";
import { can, type Section } from "./permissions";

export const hashPassword = (p: string) => bcrypt.hash(p, 10);
export const verifyPassword = (p: string, h: string) => bcrypt.compare(p, h);

export async function startSession(user: Pick<User, "id" | "role">) {
  const token = await signSession({ uid: user.id, role: user.role });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function endSession() {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  jar.delete("diyafa_act_as"); // also leave any "manage this account" mode
}

/** Current user, re-read from the database on every request (so suspensions and role changes apply immediately). */
export const getUser = cache(async (): Promise<User | null> => {
  const s = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!s) return null;
  const user = await db.user.findUnique({ where: { id: s.uid } });
  if (!user || user.status === "SUSPENDED") return null;
  return user;
}); // cached: one database read per page, even if the layout and the page both ask

export async function requireUser(): Promise<User> {
  const u = await getUser();
  if (!u) redirect("/login");
  return u;
}

export async function requireRole(...roles: Role[]): Promise<User> {
  const u = await requireUser();
  if (!roles.includes(u.role)) redirect("/forbidden");
  return u;
}

/** Admin space: the owner can do everything; an employee only what the owner allowed. */
export async function requireSection(section: Section): Promise<User> {
  const u = await requireUser();
  if (!can(u, section)) redirect("/forbidden");
  return u;
}
