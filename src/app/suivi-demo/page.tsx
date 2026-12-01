import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { demoMode } from "@/lib/demo-seed";
import { NO_INDEX } from "@/lib/seo";

export const metadata: Metadata = { title: "Suivi de la démo", ...NO_INDEX };
export const dynamic = "force-dynamic";

/** Owner only (secret link /suivi-demo?key=…): who tried the demo and which features they used. */
const FEATURES: Record<string, string> = {
  start: "Arrivée sur la démo",
  "login:ADMIN": "Connexion admin",
  "login:STAFF": "Connexion employé",
  "login:HOST": "Connexion hôte",
  "login:GUEST": "Connexion client",
  booking: "Réservation testée",
  payment: "Paiement test",
  listing: "Annonce créée",
  message: "Message envoyé",
  reset: "Démo réinitialisée",
};
const AREAS: [RegExp, string][] = [
  [/^\/admin/, "Administration"],
  [/^\/host/, "Espace hôte"],
  [/^\/search/, "Recherche"],
  [/^\/listings\//, "Fiches logement"],
  [/^\/trips/, "Mes réservations"],
  [/^\/messages/, "Messagerie"],
];
const fmt = (d: Date) => new Intl.DateTimeFormat("fr", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Brussels" }).format(d);
const duration = (a: Date, b: Date) => {
  const m = Math.max(1, Math.round((b.getTime() - a.getTime()) / 60000));
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
};

export default async function DemoFollowUp({ searchParams }: { searchParams: Promise<{ key?: string; v?: string }> }) {
  const sp = await searchParams;
  const key = process.env.DEMO_OWNER_KEY?.trim();
  if (!demoMode() || !key || sp.key !== key) notFound();
  const visitors = await db.demoVisitor.findMany({ orderBy: { lastSeenAt: "desc" }, include: { events: { orderBy: { createdAt: "asc" } } }, take: 300 });
  const label = (e: { kind: string; detail: string | null }) => FEATURES[e.kind === "login" ? `login:${e.detail}` : e.kind] ?? e.kind;
  return (
    <div className="container-page max-w-5xl py-8">
      <h1 className="text-2xl">Suivi de la démo</h1>
      <p className="mt-1 text-sm text-neutral-600">{visitors.length} visiteur(s). Page privée : ne partagez pas ce lien.</p>
      <div className="mt-6 space-y-3">
        {visitors.map((v) => {
          const views = v.events.filter((e) => e.kind === "view");
          const actions = [...new Set(v.events.filter((e) => e.kind !== "view").map(label))];
          const areas = AREAS.filter(([re]) => views.some((e) => e.path && re.test(e.path))).map(([, l]) => l);
          return (
            <details key={v.id} className="card p-4" open={sp.v === v.id}>
              <summary className="cursor-pointer list-none">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold">{v.name}{v.company ? <span className="font-normal text-neutral-500"> · {v.company}</span> : null}</div>
                    <div className="text-sm text-neutral-600" dir="ltr">
                      <a href={`mailto:${v.email}`} className="link">{v.email}</a>
                      {v.phone ? <> · <a href={`https://wa.me/${v.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="link">{v.phone}</a></> : null}
                    </div>
                  </div>
                  <div className="text-end text-xs text-neutral-500">
                    <div>Venu le {fmt(v.createdAt)}</div>
                    <div>Dernière activité {fmt(v.lastSeenAt)} · {duration(v.createdAt, v.lastSeenAt)}</div>
                    <div>{views.length} page(s) vue(s)</div>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[...areas, ...actions.filter((a) => a !== "Arrivée sur la démo")].map((a) => <span key={a} className="badge-brand">{a}</span>)}
                </div>
              </summary>
              <ol className="mt-3 space-y-1 border-t border-neutral-100 pt-3 text-xs text-neutral-600">
                {v.events.map((e) => (
                  <li key={e.id}><span className="text-neutral-400">{fmt(e.createdAt)}</span> — {e.kind === "view" ? `Page ${e.path}` : label(e)}</li>
                ))}
              </ol>
            </details>
          );
        })}
        {visitors.length === 0 && <p className="text-sm text-neutral-500">Personne n'a encore essayé la démo.</p>}
      </div>
    </div>
  );
}
