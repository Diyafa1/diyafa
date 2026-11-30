"use server";
import { redirect } from "next/navigation";
import { demoMode, seedDemo } from "@/lib/demo-seed";

/** Demo site only: wipes and refills the demo data (button on the login page). */
export async function resetDemoAction() {
  if (!demoMode()) redirect("/login");
  const r = await seedDemo();
  redirect(`/login?demo=ready&l=${r.listings}&b=${r.bookings}`);
}
