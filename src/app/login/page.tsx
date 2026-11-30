import Link from "next/link";
import { SubmitButton } from "@/components/SubmitButton";
import { getT } from "@/lib/i18n/server";
import { loginAction } from "@/app/actions/auth";
import { Field, Notice } from "@/components/ui";
import type { TKey } from "@/lib/i18n";
import { GoogleButton } from "@/components/GoogleButton";
import { googleEnabled } from "@/lib/google";
import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/server";
import { pageMeta, NO_INDEX } from "@/lib/seo";
import { SEO } from "@/lib/seo-content";
import { DEMO_ACCOUNTS, DEMO_PASSWORD, demoMode } from "@/lib/demo-seed";
import { resetDemoAction } from "@/app/actions/demo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { ...pageMeta({ path: "/login", locale, ...SEO.login[locale] }), ...NO_INDEX };
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string; demo?: string; l?: string; b?: string }> }) {
  const { t } = await getT();
  const sp = await searchParams;
  return (
    <div className="container-page max-w-md py-10">
      <h1 className="mb-6 text-2xl">{t("auth.loginTitle")}</h1>
      {demoMode() && (
        <div className="card mb-6 space-y-3 border-brand p-4 text-sm">
          <div className="font-semibold text-brand">Site de démonstration — comptes de test</div>
          {sp.demo === "ready" && <p className="alert-brand">✅ Démo remplie : {sp.l} annonces et {sp.b} réservations.</p>}
          <table className="w-full">
            <tbody>
              {DEMO_ACCOUNTS.map((a) => (
                <tr key={a.email}><td className="py-1 pe-2 font-medium">{a.role}</td><td className="py-1" dir="ltr">{a.email}</td></tr>
              ))}
            </tbody>
          </table>
          <p>Mot de passe pour tous : <strong dir="ltr">{DEMO_PASSWORD}</strong></p>
          <form action={resetDemoAction}>
            <SubmitButton className="btn-secondary btn-sm" pendingText="Remplissage… (30 s)">Remplir / réinitialiser la démo</SubmitButton>
          </form>
        </div>
      )}
      {sp.error && <div className="mb-4"><Notice kind="brand">{t(`auth.err.${sp.error}` as TKey)}</Notice></div>}
      {googleEnabled() && <GoogleButton t={t} next={sp.next} />}
      <form action={loginAction} className="space-y-4">
        <input type="hidden" name="next" value={sp.next ?? ""} />
        <Field label={t("auth.email")}><input className="input" name="email" type="email" required autoComplete="email" /></Field>
        <Field label={t("auth.password")}><input className="input" name="password" type="password" required autoComplete="current-password" /></Field>
        <div className="text-end text-sm"><Link href="/forgot" className="link">{t("pw.forgotLink")}</Link></div>
        <SubmitButton className="btn-primary w-full">{t("nav.login")}</SubmitButton>
      </form>
      <p className="mt-6 text-center text-sm text-neutral-600">
        {t("auth.noAccount")} <Link href={`/register${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ""}`} className="link">{t("nav.register")}</Link>
      </p>
    </div>
  );
}
