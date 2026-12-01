"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { demoMode, seedDemo } from "@/lib/demo-seed";
import { DEMO_VISITOR_COOKIE, trackDemo } from "@/lib/demo-track";
import { db } from "@/lib/db";
import { str } from "@/lib/forms";

/** Demo site only: wipes and refills the demo data (button on the login page). Visitor tracking is kept. */
export async function resetDemoAction() {
  if (!demoMode()) redirect("/login");
  await trackDemo("reset");
  const r = await seedDemo();
  redirect(`/login?demo=ready&l=${r.listings}&b=${r.bookings}`);
}

/** Demo site only: the prospect introduces themself before trying the demo. */
export async function startDemoAction(formData: FormData) {
  if (!demoMode()) redirect("/");
  const name = str(formData, "name").slice(0, 100);
  const email = str(formData, "email").toLowerCase().slice(0, 150);
  const company = str(formData, "company").slice(0, 120) || null;
  const phone = str(formData, "phone").slice(0, 40) || null;
  const back = str(formData, "back");
  const next = back.startsWith("/") && !back.startsWith("//") ? back : "/";
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect(`${next}${next.includes("?") ? "&" : "?"}demoerr=1`);
  const v = await db.demoVisitor.create({ data: { name, email, company, phone } });
  (await cookies()).set(DEMO_VISITOR_COOKIE, v.id, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 180, secure: process.env.NODE_ENV === "production" });
  await db.demoEvent.create({ data: { visitorId: v.id, kind: "start", path: next } });
  redirect(next);
}
