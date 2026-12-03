import type { Metadata, Viewport } from "next";
import { isActingAs } from "@/lib/act-as";
import { stopActingAction } from "@/app/actions/act-as";
import { demoMode } from "@/lib/demo-seed";
import { demoVisitorId } from "@/lib/demo-track";
import { DemoGate, DemoTracker } from "@/components/DemoGate";
import { BRAND, brandify } from "@/config/brand";
import "@fontsource-variable/readex-pro";
import "./globals.css";
import { getLocale, getT } from "@/lib/i18n/server";
import { SITE_URL } from "@/lib/seo";
import { SEO } from "@/lib/seo-content";
import { dirOf } from "@/lib/i18n";
import { getUser } from "@/lib/auth";
import { Header, MobileNav } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { I18nProvider } from "@/components/I18nProvider";
import { PwaRegister } from "@/components/PwaRegister";
import { InstallApp } from "@/components/InstallApp";
import { WhatsAppHelp } from "@/components/WhatsAppHelp";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: brandify(SEO.home[locale].title, locale), template: `%s · ${BRAND.name.fr}` },
    description: brandify(SEO.home[locale].description, locale),
    applicationName: BRAND.name.fr,
    manifest: "/manifest.webmanifest",
    icons: { icon: [{ url: `${BRAND.iconsDir}/icon-192.png?v=2`, sizes: "192x192", type: "image/png" }], apple: `${BRAND.iconsDir}/apple-touch-icon.png?v=2` },
    appleWebApp: { capable: true, title: BRAND.name.fr, statusBarStyle: "default" },
    openGraph: { siteName: `${BRAND.name.fr} ${BRAND.name.ar}`, images: [{ url: `${BRAND.iconsDir}/og-${locale}.png`, width: 1200, height: 630 }] },
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION.trim() } } : {}),
  };
}
export const viewport: Viewport = { themeColor: BRAND.colors.brand, width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { t, locale } = await getT();
  const user = await getUser();
  const demo = demoMode();
  const acting = await isActingAs();
  const visitor = demo ? await demoVisitorId() : null;
  return (
    <html lang={locale} dir={dirOf(locale)}>
      <head>
        {/* Every brand gets its own colours here, so the defaults in globals.css never show on another brand */}
        <style>{`:root{--color-brand:${BRAND.colors.brand};--color-brand-dark:${BRAND.colors.brandDark};--color-brand-50:${BRAND.colors.brand50};--color-brand-100:${BRAND.colors.brand100}}`}</style>
      </head>
      <body className="flex min-h-screen flex-col">
        <I18nProvider locale={locale}>
          {process.env.DEMO_MODE?.trim() === "1" && BRAND.id !== "diyafa" && (
            <div className="bg-brand px-4 py-1.5 text-center text-xs text-white">Site de démonstration — annonces et réservations fictives · <a href="/login" className="text-white underline">comptes de test</a></div>
          )}
          {user && acting && (
            <form action={stopActingAction} className="flex flex-wrap items-center justify-center gap-3 bg-neutral-900 px-4 py-2 text-sm text-white">
              <span>👤 Vous gérez le compte de <strong>{user.name}</strong></span>
              <button className="rounded-[10px] bg-white px-3 py-1 font-medium text-neutral-900">← Revenir à mon compte admin</button>
            </form>
          )}
          <Header user={user} t={t} locale={locale} />
          <main className="flex-1 pb-20 md:pb-0">{children}</main>
          <Footer t={t} />
          <MobileNav user={user} t={t} />
          <WhatsAppHelp t={t} />
          <PwaRegister />
          {demo && (visitor ? <DemoTracker /> : <DemoGate brandName={BRAND.name.fr} />)}
          <InstallApp />
        </I18nProvider>
      </body>
    </html>
  );
}
