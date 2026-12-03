import type { BrandConfig } from "./types";

/** Client n° 1 — Al-Diyafa (al-diyafa.com). */
export const diyafa: BrandConfig = {
  id: "diyafa",
  name: { fr: "Al-Diyafa", en: "Al-Diyafa", ar: "الضيافة" },
  logoLetter: "ض",
  tagline: { fr: "L'hospitalité, où que vous alliez", en: "Hospitality, wherever you go", ar: "كرم الضيافة أينما ذهبت" },
  colors: { brand: "#0f7a5a", brandDark: "#0b5c44", brand50: "#ecf7f2", brand100: "#d1ece0" },
  siteUrl: "https://www.al-diyafa.com",
  emailFrom: "Al-Diyafa <contact@al-diyafa.com>",
  whatsapp: "+32465994502",
  locales: ["fr", "en", "ar"],
  features: { sharedBeds: true, longTerm: true, islamicReminders: true },
  iconsDir: "/icons",
  texts: {
    fr: { "home.title": "Votre logement vérifié, réservé en toute confiance" },
    en: { "home.title": "Your verified stay, booked with confidence" },
    ar: { "home.title": "سكنك الموثّق، تحجزه بكل ثقة" },
  },
  countries: [
    {
      code: "SA",
      flag: "🇸🇦",
      name: { fr: "Arabie saoudite", en: "Saudi Arabia", ar: "السعودية" },
      cities: [
        { id: "MAKKAH", slug: "makkah", name: { fr: "Makkah", en: "Makkah", ar: "مكة المكرمة" }, ref: { lat: 21.4225, lng: 39.8262 }, refKind: "haram", fullOnline: false, longTermCurrency: "SAR", aliases: ["mecque", "lamecque", "mecca", "makka", "mekka", "مكة"] },
        { id: "MADINAH", slug: "madinah", name: { fr: "Madinah", en: "Madinah", ar: "المدينة المنورة" }, ref: { lat: 24.4672, lng: 39.6112 }, refKind: "nabawi", fullOnline: false, longTermCurrency: "SAR", aliases: ["medine", "medina", "madina", "medinah", "المدينة"] },
      ],
    },
    {
      code: "MA",
      flag: "🇲🇦",
      name: { fr: "Maroc", en: "Morocco", ar: "المغرب" },
      cities: [
        {
          id: "TANGIER", slug: "tanger", name: { fr: "Tanger", en: "Tangier", ar: "طنجة" }, ref: { lat: 35.7847, lng: -5.8126 }, refKind: "center", fullOnline: true, longTermCurrency: "EUR", aliases: ["tanja"],
          seo: {
            near: { fr: "la médina, le Grand Socco et la corniche", en: "the medina, the Grand Socco and the seafront", ar: "المدينة القديمة والسوق الكبير والكورنيش" },
            why: { fr: "Porte de l'Afrique face à l'Espagne, Tanger mêle médina historique, plages et quartiers modernes.", en: "Gateway to Africa facing Spain, Tangier blends a historic medina, beaches and modern districts.", ar: "بوابة إفريقيا المطلة على إسبانيا، تجمع طنجة بين المدينة العتيقة والشواطئ والأحياء الحديثة." },
          },
        },
        {
          id: "MARRAKECH", slug: "marrakech", name: { fr: "Marrakech", en: "Marrakesh", ar: "مراكش" }, ref: { lat: 31.6258, lng: -7.9891 }, refKind: "center", fullOnline: true, longTermCurrency: "EUR", aliases: ["marrakch"],
          seo: {
            near: { fr: "la place Jemaa el-Fna, la Koutoubia et la médina", en: "Jemaa el-Fna square, the Koutoubia and the medina", ar: "ساحة جامع الفنا والكتبية والمدينة القديمة" },
            why: { fr: "La ville ocre : médina, souks, riads et jardins, à quelques heures de l'Atlas et du désert.", en: "The red city: medina, souks, riads and gardens, a few hours from the Atlas mountains and the desert.", ar: "المدينة الحمراء: المدينة العتيقة والأسواق والرياضات والحدائق، على بعد ساعات من الأطلس والصحراء." },
          },
        },
        {
          id: "AGADIR", slug: "agadir", name: { fr: "Agadir", en: "Agadir", ar: "أكادير" }, ref: { lat: 30.4202, lng: -9.5982 }, refKind: "center", fullOnline: true, longTermCurrency: "EUR", aliases: ["اكادير"],
          seo: {
            near: { fr: "la plage, la marina et le souk El Had", en: "the beach, the marina and Souk El Had", ar: "الشاطئ والمارينا وسوق الأحد" },
            why: { fr: "Agadir, c'est le soleil toute l'année, une longue plage de sable et une ville idéale pour les familles.", en: "Agadir means sunshine all year, a long sandy beach and a city that is ideal for families.", ar: "أكادير مدينة الشمس طوال السنة، بشاطئ رملي طويل، ومثالية للعائلات." },
          },
        },
        {
          id: "TETOUAN", slug: "tetouan", name: { fr: "Tétouan", en: "Tetouan", ar: "تطوان" }, ref: { lat: 35.5717, lng: -5.3724 }, refKind: "center", fullOnline: true, longTermCurrency: "EUR", aliases: ["tetuan", "tetwan"],
          seo: {
            near: { fr: "la médina classée à l'UNESCO et la place Hassan II", en: "the UNESCO-listed medina and Hassan II square", ar: "المدينة العتيقة المصنفة لدى اليونسكو وساحة الحسن الثاني" },
            why: { fr: "La « colombe blanche » : une médina andalouse classée à l'UNESCO, entre montagnes et plages de Martil et M'diq.", en: "The “white dove”: an Andalusian medina listed by UNESCO, between mountains and the beaches of Martil and M'diq.", ar: "«الحمامة البيضاء»: مدينة أندلسية عتيقة مصنفة لدى اليونسكو، بين الجبال وشواطئ مرتيل والمضيق." },
          },
        },
      ],
    },
  ],
};
