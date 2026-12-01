"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { startDemoAction } from "@/app/actions/demo";
import { SubmitButton } from "./SubmitButton";

/** Demo site: asks who the visitor is before they try the demo (not shown on the owner's follow-up page). */
export function DemoGate({ brandName }: { brandName: string }) {
  const path = usePathname();
  const [back, setBack] = useState("/");
  useEffect(() => setBack(window.location.pathname + window.location.search), [path]);
  if (path.startsWith("/suivi-demo")) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
      <form action={startDemoAction} className="card w-full max-w-md space-y-3 bg-white p-6 shadow-xl">
        <h2 className="text-xl">Bienvenue sur la démo {brandName}</h2>
        <p className="text-sm text-neutral-600">Présentez-vous en quelques secondes pour accéder à la démonstration complète de la plateforme (site voyageur, espace hôte et administration).</p>
        <input type="hidden" name="back" value={back} />
        <label className="block"><span className="label">Nom et prénom *</span><input name="name" required minLength={2} className="input" autoComplete="name" /></label>
        <label className="block"><span className="label">Société / projet</span><input name="company" className="input" autoComplete="organization" /></label>
        <label className="block"><span className="label">E-mail *</span><input name="email" type="email" required className="input" autoComplete="email" dir="ltr" /></label>
        <label className="block"><span className="label">Téléphone / WhatsApp</span><input name="phone" className="input" autoComplete="tel" dir="ltr" /></label>
        <SubmitButton className="btn-primary w-full">Accéder à la démo</SubmitButton>
        <p className="text-xs text-neutral-500">Vos coordonnées servent uniquement à vous recontacter au sujet de la plateforme.</p>
      </form>
    </div>
  );
}

/** Demo site: sends each page visited to /api/demo-track. */
export function DemoTracker() {
  const path = usePathname();
  const last = useRef("");
  useEffect(() => {
    if (!path || path === last.current) return;
    last.current = path;
    fetch("/api/demo-track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path }) }).catch(() => {});
  }, [path]);
  return null;
}
