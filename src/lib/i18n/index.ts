import { en, type Dict, type TKey } from "./en";
import { BRAND, brandify } from "@/config/brand";
import { fr } from "./fr";
import { ar } from "./ar";

export const LOCALES = ["ar", "en", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALE_NAMES: Record<Locale, string> = { ar: "العربية", en: "English", fr: "Français" };
export const isLocale = (x: unknown): x is Locale => LOCALES.includes(x as Locale);

const DICTS: Record<Locale, Dict> = { ar, en, fr };
export type { TKey };
export type T = ((key: TKey, vars?: Record<string, string | number>) => string) & { locale: Locale };

export function makeT(locale: Locale): T {
  const d = DICTS[locale];
  // White label: the brand can change some texts, and its name replaces "Al-Diyafa" everywhere
  const own = { "app.tagline": BRAND.tagline[locale], ...(BRAND.texts?.[locale] ?? {}) } as Record<string, string>;
  const t = ((key: TKey, vars?: Record<string, string | number>) => {
    let s = own[key] ?? d[key] ?? en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return brandify(s, locale);
  }) as T;
  t.locale = locale;
  return t;
}
export const getDict = (l: Locale) => DICTS[l];
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
