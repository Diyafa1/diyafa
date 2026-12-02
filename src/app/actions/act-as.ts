"use server";
import { redirect } from "next/navigation";
import { stopActing } from "@/lib/act-as";
import { endSession } from "@/lib/auth";

/** "Back to my admin account" (banner shown while managing a host's account). */
export async function stopActingAction() {
  if (await stopActing()) redirect("/admin/hosts");
  await endSession();
  redirect("/login");
}
