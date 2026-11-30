import type { BrandConfig, CityConfig, L3 } from "./types";
import { withGenericTexts } from "./generic-texts";

const city = (id: string, slug: string, name: L3, lat: number, lng: number, near: L3, why: L3, aliases: string[] = []): CityConfig => ({
  id, slug, name, ref: { lat, lng }, refKind: "center", fullOnline: true, longTermCurrency: "EUR", aliases, seo: { near, why },
});

/** Demo brand shown to prospective clients (white label). Fake content only — set DEMO_MODE=1 on its Vercel project. */
export const demo: BrandConfig = {
  id: "demo",
  name: { fr: "DemoTestImmo", en: "DemoTestImmo", ar: "DemoTestImmo" },
  logoLetter: "D",
  tagline: { fr: "Votre logement idéal, où que vous alliez", en: "Your ideal stay, wherever you go", ar: "سكنك المثالي أينما ذهبت" },
  colors: { brand: "#b5532e", brandDark: "#8f3f22", brand50: "#fbf1ec", brand100: "#f3ddd2" },
  siteUrl: "https://demotestimmo.vercel.app",
  emailFrom: "DemoTestImmo <onboarding@resend.dev>",
  whatsapp: "+32465994502",
  locales: ["fr", "en", "ar"],
  features: { sharedBeds: true, longTerm: true, islamicReminders: false },
  iconsDir: "/brands/demo",
  texts: withGenericTexts({
    fr: { "home.subtitle": "Appartements, villas, riads et chambres chez des hôtes vérifiés, au Maroc, en Algérie, en Tunisie et à Dubaï." },
    en: { "home.subtitle": "Apartments, villas, riads and rooms from verified hosts in Morocco, Algeria, Tunisia and Dubai." },
    ar: { "home.subtitle": "شقق وفيلات ورياضات وغرف لدى مضيفين موثّقين في المغرب والجزائر وتونس ودبي." },
  }),
  countries: [
    {
      code: "MA", flag: "🇲🇦", name: { fr: "Maroc", en: "Morocco", ar: "المغرب" },
      cities: [
        city("MARRAKECH", "marrakech", { fr: "Marrakech", en: "Marrakesh", ar: "مراكش" }, 31.6258, -7.9891,
          { fr: "la place Jemaa el-Fna et la médina", en: "Jemaa el-Fna square and the medina", ar: "ساحة جامع الفنا والمدينة القديمة" },
          { fr: "La ville ocre : médina, souks, riads et jardins, aux portes de l'Atlas.", en: "The red city: medina, souks, riads and gardens at the foot of the Atlas.", ar: "المدينة الحمراء: المدينة العتيقة والأسواق والرياضات والحدائق عند سفوح الأطلس." }, ["marrakch"]),
        city("CASABLANCA", "casablanca", { fr: "Casablanca", en: "Casablanca", ar: "الدار البيضاء" }, 33.5731, -7.5898,
          { fr: "la corniche d'Aïn Diab et la mosquée Hassan II", en: "the Ain Diab seafront and the Hassan II mosque", ar: "كورنيش عين الذياب ومسجد الحسن الثاني" },
          { fr: "La capitale économique du Maroc, entre océan, affaires et vie nocturne.", en: "Morocco's business capital, between the ocean, business and city life.", ar: "العاصمة الاقتصادية للمغرب، بين المحيط والأعمال وحياة المدينة." }, ["casa", "كازا"]),
        city("AGADIR", "agadir", { fr: "Agadir", en: "Agadir", ar: "أكادير" }, 30.4202, -9.5982,
          { fr: "la plage et la marina", en: "the beach and the marina", ar: "الشاطئ والمارينا" },
          { fr: "Le soleil toute l'année et une immense plage de sable.", en: "Sunshine all year and a huge sandy beach.", ar: "الشمس طوال السنة وشاطئ رملي واسع." }, ["اكادير"]),
      ],
    },
    {
      code: "DZ", flag: "🇩🇿", name: { fr: "Algérie", en: "Algeria", ar: "الجزائر" },
      cities: [
        city("ALGIERS", "alger", { fr: "Alger", en: "Algiers", ar: "الجزائر العاصمة" }, 36.7538, 3.0588,
          { fr: "la Casbah, la Grande Poste et le front de mer", en: "the Casbah, the Grande Poste and the seafront", ar: "القصبة والبريد المركزي والواجهة البحرية" },
          { fr: "« Alger la Blanche » : la Casbah classée à l'UNESCO et la baie face à la Méditerranée.", en: "“Algiers the White”: the UNESCO-listed Casbah and the bay on the Mediterranean.", ar: "«الجزائر البيضاء»: القصبة المصنفة لدى اليونسكو والخليج المطل على المتوسط." }, ["alger", "dzayer"]),
        city("ORAN", "oran", { fr: "Oran", en: "Oran", ar: "وهران" }, 35.6971, -0.6308,
          { fr: "le front de mer et la place du 1er Novembre", en: "the seafront and 1 November square", ar: "الواجهة البحرية وساحة أول نوفمبر" },
          { fr: "« El Bahia » : plages, ambiance et patrimoine de l'ouest algérien.", en: "“El Bahia”: beaches, atmosphere and heritage of western Algeria.", ar: "«الباهية»: شواطئ وأجواء وتراث الغرب الجزائري." }, ["wahran"]),
        city("CONSTANTINE", "constantine", { fr: "Constantine", en: "Constantine", ar: "قسنطينة" }, 36.365, 6.6147,
          { fr: "les ponts suspendus et la vieille ville", en: "the suspension bridges and the old town", ar: "الجسور المعلقة والمدينة القديمة" },
          { fr: "La « ville des ponts », perchée au-dessus des gorges du Rhumel.", en: "The “city of bridges”, perched above the Rhumel gorges.", ar: "«مدينة الجسور» المعلقة فوق وادي الرمال." }, ["qsantina"]),
      ],
    },
    {
      code: "TN", flag: "🇹🇳", name: { fr: "Tunisie", en: "Tunisia", ar: "تونس" },
      cities: [
        city("TUNIS", "tunis", { fr: "Tunis", en: "Tunis", ar: "تونس العاصمة" }, 36.8065, 10.1815,
          { fr: "la médina, l'avenue Bourguiba et Sidi Bou Saïd", en: "the medina, Bourguiba avenue and Sidi Bou Said", ar: "المدينة العتيقة وشارع بورقيبة وسيدي بوسعيد" },
          { fr: "Entre médina historique, Carthage et le village bleu et blanc de Sidi Bou Saïd.", en: "Between the historic medina, Carthage and the blue-and-white village of Sidi Bou Said.", ar: "بين المدينة العتيقة وقرطاج وقرية سيدي بوسعيد الزرقاء والبيضاء." }),
        city("DJERBA", "djerba", { fr: "Djerba", en: "Djerba", ar: "جربة" }, 33.875, 10.8575,
          { fr: "Houmt Souk et les plages de la zone touristique", en: "Houmt Souk and the beaches of the tourist area", ar: "حومة السوق وشواطئ المنطقة السياحية" },
          { fr: "L'île du soleil : plages, palmiers et villages traditionnels.", en: "The island of the sun: beaches, palm trees and traditional villages.", ar: "جزيرة الشمس: شواطئ ونخيل وقرى تقليدية." }, ["jerba"]),
        city("HAMMAMET", "hammamet", { fr: "Hammamet", en: "Hammamet", ar: "الحمامات" }, 36.4, 10.6167,
          { fr: "la médina et la plage de Yasmine Hammamet", en: "the medina and Yasmine Hammamet beach", ar: "المدينة العتيقة وشاطئ ياسمين الحمامات" },
          { fr: "La station balnéaire la plus connue de Tunisie.", en: "Tunisia's best-known seaside resort.", ar: "أشهر منتجع بحري في تونس." }),
      ],
    },
    {
      code: "AE", flag: "🇦🇪", name: { fr: "Émirats arabes unis", en: "United Arab Emirates", ar: "الإمارات" },
      cities: [
        city("DUBAI", "dubai", { fr: "Dubaï", en: "Dubai", ar: "دبي" }, 25.1972, 55.2744,
          { fr: "Downtown, la Dubai Marina et JBR", en: "Downtown, Dubai Marina and JBR", ar: "داون تاون ودبي مارينا وجي بي آر" },
          { fr: "Gratte-ciel, plages et shopping : la ville de tous les superlatifs.", en: "Skyscrapers, beaches and shopping: the city of superlatives.", ar: "ناطحات السحاب والشواطئ والتسوق: مدينة الأرقام القياسية." }, ["dubay", "doubai"]),
      ],
    },
  ],
};
