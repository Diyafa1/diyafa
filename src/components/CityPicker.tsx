"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { City } from "@prisma/client";
import { COUNTRIES, CITY_SLUG, cityName } from "@/lib/cities";
import { useI18n } from "./I18nProvider";

const FLAG = { SA: "🇸🇦", MA: "🇲🇦" } as const;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z؀-ۿ]/g, "");
// Other common spellings travellers type
const ALIASES: Partial<Record<City, string[]>> = {
  MAKKAH: ["mecque", "lamecque", "mecca", "makka", "mekka", "مكة"],
  MADINAH: ["medine", "medina", "madina", "medinah", "المدينة"],
  TANGIER: ["tanger", "tangier", "tanja", "طنجة"],
  MARRAKECH: ["marrakech", "marrakesh", "marrakch", "مراكش"],
  AGADIR: ["agadir", "اكادير", "أكادير"],
  TETOUAN: ["tetouan", "tetuan", "tetwan", "تطوان"],
};

/** Home page: a field to type your city (any spelling, 3 languages) + one box per country. */
export function CityPicker() {
  const { t, locale } = useI18n();
  const router = useRouter();
  const [q, setQ] = useState("");
  const all = COUNTRIES.flatMap((c) => c.cities.map((city) => ({ city, country: c.code })));
  const matches = useMemo(() => {
    const n = norm(q);
    if (!n) return [];
    return all.filter(({ city }) => [cityName(city, "fr"), cityName(city, "en"), cityName(city, "ar"), ...(ALIASES[city] ?? [])].some((name) => norm(name).includes(n)));
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-4">
      <form
        className="relative sm:max-w-xl"
        onSubmit={(e) => {
          e.preventDefault();
          if (matches[0]) router.push(`/${CITY_SLUG[matches[0].city]}`);
        }}
      >
        <label className="sr-only" htmlFor="city-search">{t("home.whereTo")}</label>
        <svg viewBox="0 0 24 24" aria-hidden className="pointer-events-none absolute start-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input
          id="city-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("home.whereTo")}
          autoComplete="off"
          className="input w-full py-3 ps-10 text-base"
        />
        {q && (
          <div className="card absolute inset-x-0 top-full z-20 mt-1 overflow-hidden p-1 shadow-lg">
            {matches.length ? (
              matches.map(({ city, country }) => (
                <Link key={city} href={`/${CITY_SLUG[city]}`} className="flex items-center justify-between rounded-[10px] px-3 py-2.5 text-neutral-900 no-underline hover:bg-brand-50">
                  <span className="font-medium">{cityName(city, locale)}</span>
                  <span className="text-sm text-neutral-500">{FLAG[country]} {t(`country.${country}`)}</span>
                </Link>
              ))
            ) : (
              <div className="px-3 py-2.5 text-sm text-neutral-500">{t("home.noCity")}</div>
            )}
          </div>
        )}
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {COUNTRIES.map((co) => (
          <div key={co.code} className="card p-4">
            <div className="mb-3 flex items-center gap-2 font-semibold text-neutral-900">
              <span className="text-xl" aria-hidden>{FLAG[co.code]}</span>
              {t(`country.${co.code}`)}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {co.cities.map((c) => (
                <Link key={c} href={`/${CITY_SLUG[c]}`} className="rounded-[12px] border border-neutral-200 px-3 py-3 text-center font-medium text-neutral-900 no-underline hover:border-brand hover:text-brand">
                  {cityName(c, locale)}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
