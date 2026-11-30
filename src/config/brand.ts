import { diyafa } from "./brands/diyafa";
import { darna } from "./brands/darna";
import type { BrandConfig } from "./brands/types";

export type { BrandConfig, CityConfig, CountryConfig, L3 } from "./brands/types";

/** Every client of the white-label platform. Add a new one here and set NEXT_PUBLIC_BRAND=<id> on its Vercel project. */
export const BRANDS: Record<string, BrandConfig> = { diyafa, darna };

/** The brand of THIS deployment (Al-Diyafa when nothing is set). */
export const BRAND: BrandConfig = BRANDS[(process.env.NEXT_PUBLIC_BRAND ?? "").trim()] ?? diyafa;

export const brandName = (locale: string = "fr") => BRAND.name[locale === "ar" ? "ar" : locale === "en" ? "en" : "fr"];

/**
 * Texts were written for Al-Diyafa: on another brand, its name is swapped automatically
 * (in pages, e-mails and search results). On Al-Diyafa this does nothing.
 */
export function brandify(text: string, locale: string = "fr"): string {
  if (BRAND.id === "diyafa" || !text) return text;
  const n = BRAND.name;
  return text
    .replace(/Al-Diyafa|Al Diyafa|Diyafa/g, locale === "ar" ? n.ar : n.fr)
    .replace(/الضيافة/g, n.ar);
}

/** Kinds of listings this brand offers (shared beds and long-term rentals can be switched off). */
export const LISTING_TYPES = (["SHORT_STAY", "SHARED_BED", "LONG_TERM"] as const).filter(
  (t) => (t !== "SHARED_BED" || BRAND.features.sharedBeds) && (t !== "LONG_TERM" || BRAND.features.longTerm),
);
