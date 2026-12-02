import type { Listing } from "@prisma/client";
import { LISTING_TYPES } from "@/config/brand";
import { BRAND } from "@/config/brand";
import { CityScope, CountryCityFields, ByCity, OnlyHoly, ByCurrency, TypeScope, TypeSelect, OnlyTypes, type CountryOption } from "@/components/ListingCity";
import { SubmitButton } from "@/components/SubmitButton";
import type { T, TKey } from "@/lib/i18n";
import { AMENITIES } from "@/lib/amenities";
import { Field } from "@/components/ui";

export function ListingForm({ t, l, action }: { t: T; l?: Listing; action: (fd: FormData) => Promise<void> }) {
  const sar = (v: number | null | undefined) => (v ? String(v / 100) : "");
  const L = t.locale;
  const countries: CountryOption[] = BRAND.countries.map((c) => ({
    code: c.code, flag: c.flag, name: c.name[L],
    cities: c.cities.map((x) => ({ id: x.id, name: x.name[L], holy: x.refKind !== "center", currency: x.longTermCurrency })),
  }));
  // amenities that only make sense in Makkah / Madinah
  const HOLY_ONLY = new Set(["haramView", "zamzam", "shuttle"]);
  return (
    <CityScope countries={countries} initialCity={l?.city}>
    <TypeScope initial={l?.type ?? "SHORT_STAY"}>
    <form action={action} className="space-y-6">
      {l && <input type="hidden" name="id" value={l.id} />}
      <section className="card space-y-4 p-4">
        <h2 className="text-lg">{t("lf.basics")}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t("search.type")}>
            <TypeSelect locked={!!l} options={LISTING_TYPES.map((ty) => ({ value: ty, label: t(`type.${ty}`) }))} />
          </Field>
          <OnlyTypes types={["SHORT_STAY"]}>
            <Field label={t("lf.privacy")}>
              <select name="privacy" className="input" defaultValue={l && !l.entirePlace ? "room" : "entire"}>
                <option value="entire">{t("lf.privacy.entire")}</option>
                <option value="room">{t("lf.privacy.room")}</option>
              </select>
            </Field>
          </OnlyTypes>
          <OnlyTypes types={["SHARED_BED"]}>
            <Field label={t("lf.bedGender")} hint={t("lf.bedGenderHint")}>
              <select name="bedGender" className="input" defaultValue={l?.bedGender ?? ""}>
                <option value="">—</option>
                <option value="MALE">{t("gender.MALE")}</option>
                <option value="FEMALE">{t("gender.FEMALE")}</option>
              </select>
            </Field>
          </OnlyTypes>
          <CountryCityFields countries={countries} initialCity={l?.city} labels={{ country: t("lf.country"), city: t("search.city"), choose: t("lf.chooseOption") }} />
        </div>
        <Field label={t("lf.title")}><input name="title" className="input" required minLength={3} maxLength={120} defaultValue={l?.title} /></Field>
        <Field label={t("lf.description")}><textarea name="description" className="input" rows={5} required minLength={10} defaultValue={l?.description} /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t("lf.address")}><input name="address" className="input" required defaultValue={l?.address} /></Field>
          <Field label={`${t("lf.neighborhood")} (${t("common.optional")})`}><input name="neighborhood" className="input" defaultValue={l?.neighborhood ?? ""} /></Field>
        </div>
        <section className="space-y-3 rounded-[12px] border border-neutral-200 p-3">
          <h3 className="text-sm font-semibold"><ByCity holy={t("lf.locationTitleHaram")} other={t("lf.locationTitleCenter")} /></h3>
          <div className="grid grid-cols-[1fr_auto] gap-2 sm:max-w-sm">
            <Field label={t("lf.distanceOnly")}>
              <input name="distanceValue" type="number" min={0} step="any" className="input" defaultValue={l ? (l.distanceToHaramM >= 1000 ? l.distanceToHaramM / 1000 : l.distanceToHaramM) : ""} />
            </Field>
            <Field label={t("lf.unit")}>
              <select name="distanceUnit" className="input" defaultValue={l && l.distanceToHaramM >= 1000 ? "km" : "m"}>
                <option value="m">{t("lf.meters")}</option>
                <option value="km">{t("lf.kilometers")}</option>
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:max-w-sm">
            <Field label={t("lf.walkMinutes")}>
              <input name="walkMinutes" type="number" min={1} max={240} className="input" defaultValue={l?.walkMinutes ?? ""} />
            </Field>
            <Field label={t("lf.driveMinutes")}>
              <input name="driveMinutes" type="number" min={1} max={180} className="input" defaultValue={l?.driveMinutes ?? ""} />
            </Field>
          </div>
        </section>
        <div className="grid grid-cols-3 gap-2">
          <Field label={t("lf.maxGuests")}><input name="maxGuests" type="number" min={1} className="input" defaultValue={l?.maxGuests ?? 2} /></Field>
          <Field label={t("lf.bedrooms")}><input name="bedrooms" type="number" min={0} className="input" defaultValue={l?.bedrooms ?? 1} /></Field>
          <Field label={t("lf.bathrooms")}><input name="bathrooms" type="number" min={0} className="input" defaultValue={l?.bathrooms ?? 1} /></Field>
        </div>
        <fieldset>
          <legend className="label">{t("lf.amenities")}</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {AMENITIES.map((a) => {
              const box = (
                <label key={a} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="amenities" value={a} defaultChecked={l?.amenities.includes(a)} className="accent-brand" />
                  {t(`amenity.${a}` as TKey)}
                </label>
              );
              return HOLY_ONLY.has(a) ? <OnlyHoly key={a}>{box}</OnlyHoly> : box;
            })}
          </div>
        </fieldset>
        <Field label={`${t("lf.rules")} (${t("common.optional")})`}><textarea name="rules" className="input" rows={3} defaultValue={l?.rules ?? ""} /></Field>
      </section>

      <section className="card space-y-4 p-4">
        <h2 className="text-lg">{t("lf.pricing")}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <OnlyTypes types={["SHORT_STAY"]}><Field label={t("lf.pricePerNight")}><input name="pricePerNight" type="number" min={0} step="0.01" className="input" defaultValue={sar(l?.pricePerNight)} /></Field></OnlyTypes>
          <OnlyTypes types={["SHARED_BED"]}><p className="text-sm text-neutral-600 sm:col-span-2">🛏️ {t("lf.bedPriceNext")}</p></OnlyTypes>
          <OnlyTypes types={["LONG_TERM"]}><Field label={t("lf.ownerPhone")} hint={t("lf.ownerPhoneHint")}><input name="ownerPhone" type="tel" dir="ltr" placeholder="+966… / +212…" className="input" defaultValue={l?.ownerPhone ?? ""} /></Field></OnlyTypes>
          <OnlyTypes types={["LONG_TERM"]}><Field label={<ByCurrency sar={t("lf.pricePerYearSAR")} other={t("lf.pricePerYearEUR")} />} ><input name="pricePerYear" type="number" min={0} step="1" className="input" defaultValue={sar(l?.pricePerYear)} /></Field></OnlyTypes>
          <OnlyTypes types={["SHORT_STAY", "SHARED_BED"]}><Field label={t("lf.minNights")}><input name="minNights" type="number" min={1} className="input" defaultValue={l?.minNights ?? 1} /></Field></OnlyTypes>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label={t("lf.checkInTime")}><input name="checkInTime" type="time" className="input" defaultValue={l?.checkInTime ?? "15:00"} required /></Field>
          <Field label={t("lf.checkOutTime")}><input name="checkOutTime" type="time" className="input" defaultValue={l?.checkOutTime ?? "12:00"} required /></Field>
        </div>
        <OnlyTypes types={["LONG_TERM"]}>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" name="allowTwoPayments" defaultChecked={l?.allowTwoPayments} className="mt-1 accent-brand" />
            <span>{t("lf.twoPayments")}</span>
          </label>
        </OnlyTypes>
        <OnlyTypes types={["SHORT_STAY", "SHARED_BED"]}>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" name="seasonalPricing" defaultChecked={l?.seasonalPricing} className="mt-1 accent-brand" />
            <span><ByCity holy={t("lf.seasonalHoly")} other={t("lf.seasonalOther")} /><span className="block text-xs text-neutral-500">{t("lf.seasonalHint")}</span></span>
          </label>
        </OnlyTypes>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="instantBook" defaultChecked={l?.instantBook} className="accent-brand" />
          {t("lf.instantBook")}
        </label>
        <fieldset>
          <legend className="label">{t("lf.policy")}</legend>
          <div className="space-y-2">
            {(["FLEXIBLE", "MODERATE", "STRICT"] as const).map((p) => (
              <label key={p} className="card flex cursor-pointer gap-2 p-3 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-50">
                <input type="radio" name="cancellationPolicy" value={p} defaultChecked={(l?.cancellationPolicy ?? "MODERATE") === p} className="accent-brand" />
                <span><strong>{t(`policy.${p}`)}</strong> — {t(`policy.${p}.desc`)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </section>
      {!l && <p className="text-sm text-neutral-600">📷 {t("lf.photosNext")}</p>}
      <SubmitButton className="btn-primary w-full sm:w-auto">{t("lf.save")}</SubmitButton>
    </form>
    </TypeScope>
    </CityScope>
  );
}
