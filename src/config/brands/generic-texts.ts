/**
 * Texts for brands WITHOUT Makkah / Madinah (no Haram, no pilgrims, no religious reminder).
 * A brand uses them with: texts: withGenericTexts({ fr: { …its own… } })
 */
type Texts = Partial<Record<"fr" | "en" | "ar", Record<string, string>>>;

export const GENERIC_TEXTS: Required<Texts> = {
  fr: {
    "type.SHORT_STAY.desc": "À la nuit, pour les vacances et les voyages",
    "home.noCity": "Ville pas encore disponible. Bientôt !",
    "home.why2": "Distance à pied jusqu'au centre-ville sur chaque annonce",
    "home.hostCta": "Vous avez un logement à louer ?",
    "search.maxDistance": "Distance max du centre-ville",
    "search.sort.distance": "Le plus proche du centre-ville",
    "lf.distance": "Distance à pied jusqu'au centre-ville (mètres)",
    "lf.pricePerYear": "Loyer par an (€)",
    "lf.locationTitle": "Distance jusqu'au centre-ville",
    "lf.distanceLabel": "Distance à pied jusqu'au centre-ville",
    "lf.driveMinutesHint": "Utile si le logement est loin du centre.",
    "lf.seasonal": "Appliquer automatiquement les prix de saison (vacances, fêtes…)",
    "ref.share": "Je te recommande Al-Diyafa pour ton prochain séjour : -10 % sur ta première réservation avec mon lien",
    "msg.rules": "Rappel : respectez les règles de Al-Diyafa. Il est interdit d'échanger des numéros de téléphone, des e-mails ou des liens : tout passe par la messagerie, pour votre sécurité.",
    "msg.blocked": "Votre message n'a pas été envoyé : il contient un numéro, un e-mail ou un lien, ce qui est interdit. Tout passe par la messagerie Al-Diyafa.",
    "amenity.haramView": "Belle vue",
    "amenity.shuttle": "Navette aéroport",
    "admin.demoCreate": "Créer une annonce de test",
  },
  en: {
    "type.SHORT_STAY.desc": "By the night, for holidays and trips",
    "home.noCity": "City not available yet. Coming soon!",
    "home.why2": "Walking distance to the city centre shown on every listing",
    "home.hostCta": "Do you have a place to rent out?",
    "search.maxDistance": "Max distance from the city centre",
    "search.sort.distance": "Closest to the city centre",
    "lf.distance": "Walking distance to the city centre (metres)",
    "lf.pricePerYear": "Yearly rent (€)",
    "lf.locationTitle": "Distance to the city centre",
    "lf.distanceLabel": "Walking distance to the city centre",
    "lf.driveMinutesHint": "Useful if the place is far from the centre.",
    "lf.seasonal": "Apply seasonal prices automatically (holidays, festivals…)",
    "ref.share": "I recommend Al-Diyafa for your next stay: 10% off your first booking with my link",
    "msg.rules": "Reminder: follow the Al-Diyafa rules. Sharing phone numbers, e-mails or links is not allowed: everything goes through the messages, for your safety.",
    "msg.blocked": "Your message was not sent: it contains a number, an e-mail or a link, which is not allowed. Everything goes through Al-Diyafa messages.",
    "amenity.haramView": "Nice view",
    "amenity.shuttle": "Airport shuttle",
    "admin.demoCreate": "Create a test listing",
  },
  ar: {
    "type.SHORT_STAY.desc": "بالليلة، للعطلات والرحلات",
    "home.noCity": "المدينة غير متوفرة بعد. قريبًا!",
    "home.why2": "مسافة المشي إلى وسط المدينة في كل إعلان",
    "home.hostCta": "لديك سكن للإيجار؟",
    "search.maxDistance": "أقصى مسافة من وسط المدينة",
    "search.sort.distance": "الأقرب إلى وسط المدينة",
    "lf.distance": "مسافة المشي إلى وسط المدينة (متر)",
    "lf.pricePerYear": "الإيجار السنوي (€)",
    "lf.locationTitle": "المسافة إلى وسط المدينة",
    "lf.distanceLabel": "مسافة المشي إلى وسط المدينة",
    "lf.driveMinutesHint": "مفيد إذا كان السكن بعيدًا عن الوسط.",
    "lf.seasonal": "تطبيق أسعار المواسم تلقائيًا (العطل والأعياد…)",
    "ref.share": "أنصحك بـالضيافة لإقامتك القادمة: خصم 10% على حجزك الأول عبر رابطي",
    "msg.rules": "تذكير: احترم قواعد الضيافة. يُمنع تبادل أرقام الهاتف أو البريد الإلكتروني أو الروابط: كل شيء يتم عبر الرسائل حفاظًا على سلامتك.",
    "msg.blocked": "لم تُرسل رسالتك: تحتوي على رقم أو بريد إلكتروني أو رابط، وهذا ممنوع. كل شيء يتم عبر رسائل الضيافة.",
    "amenity.haramView": "إطلالة جميلة",
    "amenity.shuttle": "نقل من وإلى المطار",
    "admin.demoCreate": "إنشاء إعلان تجريبي",
  },
};

export const withGenericTexts = (own: Texts = {}): Texts => ({
  fr: { ...GENERIC_TEXTS.fr, ...own.fr },
  en: { ...GENERIC_TEXTS.en, ...own.en },
  ar: { ...GENERIC_TEXTS.ar, ...own.ar },
});
