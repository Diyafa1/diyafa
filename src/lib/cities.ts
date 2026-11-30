import { BRAND, type CityConfig } from "@/config/brand";

/** A city id from the brand configuration (stored in Listing.city). */
export type City = string;

/** Countries and cities of this brand (order = display order). */
export const COUNTRIES = BRAND.countries.map((c) => ({ code: c.code, flag: c.flag, name: c.name, cities: c.cities.map((x) => x.id) }));
export const CITY_LIST: CityConfig[] = BRAND.countries.flatMap((c) => c.cities);
export const CITIES: City[] = CITY_LIST.map((c) => c.id);
export const cityConfig = (c: City | null | undefined) => CITY_LIST.find((x) => x.id === c);
export const isCity = (v: unknown): v is City => typeof v === "string" && CITIES.includes(v);
export const countryOf = (c: City) => BRAND.countries.find((x) => x.cities.some((y) => y.id === c))?.code ?? BRAND.countries[0].code;
export const countryName = (code: string, locale: string = "fr") => {
  const n = BRAND.countries.find((x) => x.code === code)?.name;
  return n ? n[locale === "ar" ? "ar" : locale === "en" ? "en" : "fr"] : code;
};

/** Distances measured to the Haram (Makkah, Madinah) rather than to the city centre. */
export const isHolyCity = (c: City) => {
  const k = cityConfig(c)?.refKind;
  return k === "haram" || k === "nabawi";
};
/** The guest pays the whole stay online and the host is paid by bank transfer. */
export const isFullOnline = (c: City) => cityConfig(c)?.fullOnline ?? true;

/** Public page of each city (SEO landing page): /{slug}. */
export const CITY_SLUG: Record<City, string> = Object.fromEntries(CITY_LIST.map((c) => [c.id, c.slug]));
export const cityBySlug = (slug: string) => CITY_LIST.find((c) => c.slug === slug);

export const cityName = (c: City | string, locale: string = "fr") => {
  const n = cityConfig(c)?.name;
  return n ? n[locale === "ar" ? "ar" : locale === "en" ? "en" : "fr"] : String(c);
};
