import Link from "next/link";
import { CITIES, CITY_SLUG, cityName } from "@/lib/cities";
import type { T } from "@/lib/i18n";
import { LogoMark } from "./Logo";

export function Footer({ t }: { t: T }) {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-neutral-50 pb-20 md:pb-0">
      <div className="container-page flex flex-col gap-4 py-8 text-sm text-neutral-600 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex items-center gap-2">
          <LogoMark size={28} />
          <span>© {new Date().getFullYear()} {t("app.name")} — {t("footer.rights")}</span>
        </div>
        <nav className="flex flex-wrap gap-2 md:justify-end">
          {CITIES.map((c) => <Link key={c} href={`/${CITY_SLUG[c]}`} className="btn-frame btn-sm no-underline">{cityName(c, t.locale)}</Link>)}
          <Link href="/help" className="btn-frame btn-sm no-underline">{t("footer.help")}</Link>
          <Link href="/contact" className="btn-frame btn-sm no-underline">{t("footer.contact")}</Link>
          <Link href="/terms" className="btn-frame btn-sm no-underline">{t("footer.terms")}</Link>
          <Link href="/privacy" className="btn-frame btn-sm no-underline">{t("footer.privacy")}</Link>
        </nav>
      </div>
    </footer>
  );
}
