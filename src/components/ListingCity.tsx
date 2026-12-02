"use client";
import { createContext, useContext, useState } from "react";

/**
 * Host listing form: the host picks the country, then the city, and the rest of the form adapts —
 * Makkah / Madinah: distance to the Haram, rents in riyals…; elsewhere (Morocco…): city centre, euros, no Haram wording.
 */
export type CityOption = { id: string; name: string; holy: boolean; currency: string };
export type CountryOption = { code: string; name: string; flag: string; cities: CityOption[] };

const Ctx = createContext<{ city: CityOption | null; setCity: (c: CityOption) => void }>({ city: null, setCity: () => {} });

export function CityScope({ countries, initialCity, children }: { countries: CountryOption[]; initialCity?: string | null; children: React.ReactNode }) {
  const all = countries.flatMap((c) => c.cities);
  const [city, setCity] = useState<CityOption | null>(all.find((c) => c.id === initialCity) ?? null);
  return <Ctx.Provider value={{ city, setCity }}>{children}</Ctx.Provider>;
}

export function CountryCityFields({ countries, initialCity, labels }: { countries: CountryOption[]; initialCity?: string | null; labels: { country: string; city: string; choose: string } }) {
  const { city, setCity } = useContext(Ctx);
  const startCountry = countries.find((c) => c.cities.some((x) => x.id === initialCity))?.code ?? (countries.length === 1 ? countries[0].code : "");
  const [country, setCountry] = useState(startCountry);
  const cities = countries.find((c) => c.code === country)?.cities ?? [];
  return (
    <>
      <label className="block">
        <span className="label">{labels.country}</span>
        <select
          className="input"
          value={country}
          required
          onChange={(e) => {
            setCountry(e.target.value);
            const first = countries.find((c) => c.code === e.target.value)?.cities[0];
            if (first) setCity(first);
          }}
        >
          <option value="" disabled>{labels.choose}</option>
          {countries.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="label">{labels.city}</span>
        <select name="city" className="input" required value={city?.id ?? ""} disabled={!country} onChange={(e) => { const c = cities.find((x) => x.id === e.target.value); if (c) setCity(c); }}>
          <option value="" disabled>{labels.choose}</option>
          {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
    </>
  );
}

/** Text that depends on the chosen city: Haram wording for Makkah / Madinah, city-centre wording elsewhere. */
export function ByCity({ holy, other }: { holy: React.ReactNode; other: React.ReactNode }) {
  const { city } = useContext(Ctx);
  return <>{city?.holy ? holy : other}</>;
}

/** Shown only for Makkah / Madinah (e.g. Zamzam water, view on the Haram). */
export function OnlyHoly({ children }: { children: React.ReactNode }) {
  const { city } = useContext(Ctx);
  return city?.holy ? <>{children}</> : null;
}

/** Label of the yearly rent, in the chosen city's currency. */
export function ByCurrency({ sar, other }: { sar: React.ReactNode; other: React.ReactNode }) {
  const { city } = useContext(Ctx);
  return <>{city?.currency === "SAR" ? sar : other}</>;
}

// ---------- Listing type: the form only shows the fields of the chosen type ----------
const TypeCtx = createContext<{ type: string; setType: (t: string) => void }>({ type: "SHORT_STAY", setType: () => {} });

export function TypeScope({ initial, children }: { initial: string; children: React.ReactNode }) {
  const [type, setType] = useState(initial);
  return <TypeCtx.Provider value={{ type, setType }}>{children}</TypeCtx.Provider>;
}

export function TypeSelect({ options, locked }: { options: { value: string; label: string }[]; locked?: boolean }) {
  const { type, setType } = useContext(TypeCtx);
  return (
    <>
      <select className="input" value={type} disabled={locked} onChange={(e) => setType(e.target.value)} name={locked ? undefined : "type"}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      {locked && <input type="hidden" name="type" value={type} />}
    </>
  );
}

/** Rendered only for the listed types (e.g. bed gender only for shared beds, yearly rent only for long-term). */
export function OnlyTypes({ types, children }: { types: string[]; children: React.ReactNode }) {
  const { type } = useContext(TypeCtx);
  return types.includes(type) ? <>{children}</> : null;
}
