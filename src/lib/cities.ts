import type { City } from "@prisma/client";

/** Every city of the site, grouped by country (order = display order). */
export const COUNTRIES = [
  { code: "SA" as const, cities: ["MAKKAH", "MADINAH"] as City[] },
  { code: "MA" as const, cities: ["TANGIER", "MARRAKECH", "AGADIR", "TETOUAN"] as City[] },
];
export const CITIES: City[] = COUNTRIES.flatMap((c) => c.cities);
export const isCity = (v: unknown): v is City => typeof v === "string" && (CITIES as string[]).includes(v);
export const countryOf = (c: City) => COUNTRIES.find((x) => x.cities.includes(c))?.code ?? "SA";

/** Makkah and Madinah: distances are measured to the Haram. Elsewhere: to the city centre. */
export const isHolyCity = (c: City | string) => c === "MAKKAH" || c === "MADINAH";

/** Public page of each city (SEO landing page). */
export const CITY_SLUG: Record<City, string> = { MAKKAH: "makkah", MADINAH: "madinah", TANGIER: "tanger", AGADIR: "agadir", MARRAKECH: "marrakech", TETOUAN: "tetouan" };

const NAMES: Record<City, { fr: string; en: string; ar: string }> = {
  MAKKAH: { fr: "Makkah", en: "Makkah", ar: "مكة المكرمة" },
  MADINAH: { fr: "Madinah", en: "Madinah", ar: "المدينة المنورة" },
  TANGIER: { fr: "Tanger", en: "Tangier", ar: "طنجة" },
  AGADIR: { fr: "Agadir", en: "Agadir", ar: "أكادير" },
  MARRAKECH: { fr: "Marrakech", en: "Marrakesh", ar: "مراكش" },
  TETOUAN: { fr: "Tétouan", en: "Tetouan", ar: "تطوان" },
};
export const cityName = (c: City | string, locale: string = "fr") => (NAMES[c as City] ?? NAMES.MAKKAH)[locale === "ar" ? "ar" : locale === "en" ? "en" : "fr"];
