import { readFileSync } from "node:fs";
import path from "node:path";
import { demoMode } from "@/lib/demo-seed";

/** Colour-choice mockup shown to prospective white-label clients: /maquette#client-name. Demo site only. */
export const dynamic = "force-dynamic";

export function GET() {
  if (!demoMode()) return new Response("Not found", { status: 404 });
  const html = readFileSync(path.join(process.cwd(), "src/content/maquette.html"), "utf8");
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex, nofollow", "cache-control": "no-store, max-age=0" } });
}
