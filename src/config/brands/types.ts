export type L3 = { fr: string; en: string; ar: string };

export type CityConfig = {
  id: string; // stored in the database (Listing.city) — never change it once listings exist
  slug: string; // public page: /{slug}
  name: L3;
  ref: { lat: number; lng: number }; // reference point for distances and the map
  refKind: "haram" | "nabawi" | "center"; // what the distance is measured to
  fullOnline: boolean; // true: the guest pays everything online and the host is paid by transfer
  longTermCurrency: string; // currency of yearly rents (ISO code), e.g. "SAR" or "EUR"
  aliases?: string[]; // other spellings for the city search field
  seo?: { near: L3; why: L3 }; // city page: places travellers look for + what makes the city special
};

export type CountryConfig = { code: string; flag: string; name: L3; cities: CityConfig[] };

export type BrandConfig = {
  id: string;
  name: L3; // "Al-Diyafa" / "الضيافة"
  logoLetter: string; // letter shown in the logo square
  tagline: L3;
  colors: { brand: string; brandDark: string; brand50: string; brand100: string };
  siteUrl: string; // used when APP_URL is not set
  emailFrom: string; // used when EMAIL_FROM is not set
  whatsapp: string; // owner's WhatsApp (long-term visits, help button)
  locales: ("fr" | "en" | "ar")[];
  countries: CountryConfig[];
  features: {
    sharedBeds: boolean; // beds in men-only / women-only shared apartments
    longTerm: boolean; // yearly rentals (contact by WhatsApp)
    islamicReminders: boolean; // "fear Allah" reminder in the chat rules
  };
  /** Text changes for this brand only, e.g. { fr: { "home.title": "…" } } */
  texts?: Partial<Record<"fr" | "en" | "ar", Record<string, string>>>;
  /** Folder in /public with icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png, og-fr/en/ar.png */
  iconsDir: string;
};
