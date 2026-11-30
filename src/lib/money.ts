import { cityConfig } from "./cities";
/**
 * Currency of the whole site. Amounts are stored as integers in the smallest unit (cents for EUR).
 * To change currency later, change this line (and the "(€)" labels in src/lib/i18n).
 */
export const CURRENCY = "EUR";

export function formatMoney(cents: number, locale = "ar"): string {
  const loc = locale === "ar" ? "ar-SA-u-nu-latn" : locale === "fr" ? "fr-FR" : "en-IE";
  return new Intl.NumberFormat(loc, {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}
/** Plain text amount for e-mails, e.g. "120.50 €". */
export const moneyText = (cents: number) => `${(cents / 100).toFixed(2)} €`;
export const toCents = (amount: number) => Math.round(amount * 100);

/** Amount in another currency (e.g. yearly rents in Saudi riyals), whole units only. */
export function formatCurrency(minorUnits: number, currency: string, locale = "ar"): string {
  const loc = locale === "ar" ? "ar-SA-u-nu-latn" : locale === "fr" ? "fr-FR" : "en-US";
  return new Intl.NumberFormat(loc, { style: "currency", currency, maximumFractionDigits: 0 }).format(minorUnits / 100);
}
export const formatSAR = (halalas: number, locale = "ar") => formatCurrency(halalas, "SAR", locale);

/** Currency of a listing's displayed price: yearly rents use the city's long-term currency (SAR in Makkah / Madinah). */
export const listingCurrency = (l: { type: string; city?: string | null }) => (l.type === "LONG_TERM" ? cityConfig(l.city)?.longTermCurrency ?? CURRENCY : CURRENCY);
export const priceInSAR = (l: { type: string; city?: string | null }) => listingCurrency(l) === "SAR";

/** Price shown for a listing. */
export function formatListingPrice(l: { type: string; city?: string | null }, amount: number, locale = "ar") {
  const cur = listingCurrency(l);
  return cur === CURRENCY ? formatMoney(amount, locale) : formatCurrency(amount, cur, locale);
}
