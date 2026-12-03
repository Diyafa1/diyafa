import Link from "next/link";
import { demoMode, seedDemo } from "@/lib/demo-seed";
import { db } from "@/lib/db";
import { LISTING_TYPES } from "@/config/brand";
import { makeT } from "@/lib/i18n";
import { BRAND } from "@/config/brand";
import { CityPicker } from "@/components/CityPicker";
import { getT } from "@/lib/i18n/server";
import { featuredListings } from "@/lib/listings";
import { SearchForm } from "@/components/SearchForm";
import { ListingCard } from "@/components/ListingCard";
import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/server";
import { SITE_URL, jsonLd, langUrl, pageMeta } from "@/lib/seo";
import { LOCALES } from "@/lib/i18n";
import { SEO } from "@/lib/seo-content";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  // Next drops "?lang=" from root URLs, so the language links of the home page are written by <HomeLangLinks />
  // Another brand: its own name + tagline, and the subtitle of its home page as description
  const home = BRAND.id === "diyafa" ? SEO.home[locale] : { title: `${BRAND.name[locale]} — ${BRAND.tagline[locale]}`, description: makeT(locale)("home.subtitle") };
  const { alternates: _skip, ...meta } = pageMeta({ path: "/", locale, ...home, absoluteTitle: true });
  return meta;
}

const ORG = [
  { "@context": "https://schema.org", "@type": "Organization", name: BRAND.name.fr, alternateName: [BRAND.name.ar, BRAND.name.en], url: SITE_URL, logo: `${SITE_URL}${BRAND.iconsDir}/icon-512.png` },
  { "@context": "https://schema.org", "@type": "WebSite", name: BRAND.name.fr, url: SITE_URL, inLanguage: ["fr", "en", "ar"] },
];

export const dynamic = "force-dynamic";

export default async function Home() {
  const { t, locale } = await getT();
  // Demo site: never show an empty platform
  if (demoMode() && (await db.listing.count()) === 0) await seedDemo();
  const featured = await featuredListings(8);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ORG)} />
      <link rel="canonical" href={langUrl("/", locale)} />
      {LOCALES.map((l) => <link key={l} rel="alternate" hrefLang={l} href={langUrl("/", l)} />)}
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}/`} />
      <section className="border-b border-neutral-100 bg-white">
        <div className="container-page py-10 md:py-16">
          <div className="frame-brand inline-block max-w-3xl">
            <h1 className="text-3xl leading-tight text-brand-dark md:text-5xl">{t("home.title")}</h1>
          </div>
          <p className="mt-4 max-w-xl text-neutral-600">{t("home.subtitle")}</p>
          <div className="frame-brand mt-6">
            <CityPicker />
            <div className="mt-5">
              <SearchForm t={t} />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {LISTING_TYPES.map((ty) => (
            <div key={ty} className="frame-brand transition-colors hover:bg-brand-100">
              <Link href={`/search?type=${ty}`} className="block text-neutral-900 no-underline">
                <div className="font-medium">{t(`type.${ty}`)}</div>
                <div className="text-sm text-neutral-600">{t(`type.${ty}.desc`)}</div>
              </Link>
              {ty === "SHARED_BED" && (
                <div className="mt-3 flex gap-2">
                  <Link href="/search?type=SHARED_BED&gender=MALE" className="btn-secondary btn-sm no-underline">{t("gender.MALE")}</Link>
                  <Link href="/search?type=SHARED_BED&gender=FEMALE" className="btn-secondary btn-sm no-underline">{t("gender.FEMALE")}</Link>
                </div>
              )}
            </div>
          ))}
        </div>

        <h2 className="mb-4 text-xl">{t("home.featured")}</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((l) => <ListingCard key={l.id} l={l} t={t} locale={locale} />)}
        </div>
      </section>

      <section className="container-page pb-6">
        <div className="card grid gap-6 p-6 md:grid-cols-2">
          <div className="frame-brand">
            <h2 className="mb-3 text-xl text-brand-dark">{t("home.whyTitle")}</h2>
            <ul className="space-y-2 text-sm text-neutral-700">
              {(["home.why1", "home.why2", "home.why3"] as const).map((k) => (
                <li key={k} className="flex gap-2"><span className="text-brand">✓</span>{t(k)}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start justify-center gap-3 rounded-[12px] bg-brand-50 p-5">
            <p className="font-medium text-neutral-900">{t("home.hostCta")}</p>
            <Link href="/register?as=host" className="btn-primary no-underline">{t("home.hostCtaBtn")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
