import "server-only";
import type { User } from "@prisma/client";
import { db } from "./db";

/** E-mails listed in ADMIN_EMAILS (Vercel) are the owner's: they get the admin role, at sign-up or at their next login. */
export const adminEmails = () => (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

export async function ensureOwnerAdmin(user: User): Promise<User> {
  if (user.role === "ADMIN" || !adminEmails().includes(user.email.toLowerCase())) return user;
  return db.user.update({ where: { id: user.id }, data: { role: "ADMIN" } });
}
