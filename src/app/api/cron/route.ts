import { NextResponse } from "next/server";
import { runAutomations, sendDailyReport } from "@/lib/automations";
import { demoMode, seedDemo } from "@/lib/demo-seed";

/** Daily maintenance (Vercel Cron). Protected by CRON_SECRET. */
export async function GET(req: Request) {
  if (process.env.CRON_SECRET && req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`)
    return new NextResponse("Unauthorized", { status: 401 });
  // Demo site: everything is put back as new every night (visitor tracking is kept)
  if (demoMode()) {
    const demo = await seedDemo();
    return NextResponse.json({ ok: true, demo });
  }
  const auto = await runAutomations();
  const reports = await sendDailyReport();
  return NextResponse.json({ ok: true, ...auto, reports });
}
