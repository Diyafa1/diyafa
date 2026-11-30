import type { City } from "@prisma/client";
import type { Locale } from "@/lib/i18n";

type Page = { title: string; description: string };

/** Search-engine texts for the main pages (what Google shows in its results). */
export const SEO: Record<"home" | "search" | "help" | "contact" | "terms" | "privacy" | "register" | "login", Record<Locale, Page>> = {
  home: {
    fr: { title: "Al-Diyafa — L'hospitalité, où que vous alliez", description: "Appartements, chambres, lits pas chers et locations longue durée à Makkah (La Mecque), Médine, près du Haram, et au Maroc : Tanger, Marrakech, Agadir, Tétouan. Réservation simple, hôtes vérifiés." },
    en: { title: "Al-Diyafa — Hospitality, wherever you go", description: "Apartments, rooms, affordable beds and long-term rentals in Makkah and Madinah near the Haram, and in Morocco: Tangier, Marrakesh, Agadir, Tetouan. Easy booking, verified hosts." },
    ar: { title: "الضيافة — كرم الضيافة أينما ذهبت", description: "شقق وغرف وأسرّة بأسعار مناسبة وإيجار طويل الأمد في مكة المكرمة والمدينة المنورة قرب الحرم، وفي المغرب: طنجة ومراكش وأكادير وتطوان. حجز سهل ومضيفون موثّقون." },
  },
  search: {
    fr: { title: "Rechercher un logement à Makkah ou Médine", description: "Comparez les logements près du Haram à Makkah et Médine : prix, distance à pied, appartements, lits pour hommes ou pour femmes." },
    en: { title: "Find a stay in Makkah or Madinah", description: "Compare stays near the Haram in Makkah and Madinah: prices, walking distance, apartments, beds for men or for women." },
    ar: { title: "ابحث عن سكن في مكة أو المدينة", description: "قارن أماكن الإقامة قرب الحرم في مكة والمدينة: الأسعار، المسافة سيرًا، الشقق، أسرّة للرجال أو للنساء." },
  },
  help: {
    fr: { title: "Aide et questions fréquentes", description: "Comment réserver, payer, annuler ou devenir hôte sur Al-Diyafa. Toutes les réponses à vos questions." },
    en: { title: "Help and FAQ", description: "How to book, pay, cancel or become a host on Al-Diyafa. All the answers to your questions." },
    ar: { title: "المساعدة والأسئلة الشائعة", description: "كيف تحجز أو تدفع أو تلغي أو تصبح مضيفًا على الضيافة. كل الإجابات على أسئلتك." },
  },
  contact: {
    fr: { title: "Nous contacter", description: "Une question sur un logement à Makkah ou Médine ? Contactez l'équipe Al-Diyafa." },
    en: { title: "Contact us", description: "A question about a stay in Makkah or Madinah? Contact the Al-Diyafa team." },
    ar: { title: "اتصل بنا", description: "لديك سؤال عن سكن في مكة أو المدينة؟ تواصل مع فريق الضيافة." },
  },
  terms: {
    fr: { title: "Conditions d'utilisation", description: "Les conditions d'utilisation de la plateforme Al-Diyafa." },
    en: { title: "Terms of use", description: "The terms of use of the Al-Diyafa platform." },
    ar: { title: "شروط الاستخدام", description: "شروط استخدام منصة الضيافة." },
  },
  privacy: {
    fr: { title: "Confidentialité", description: "Comment Al-Diyafa protège vos données personnelles." },
    en: { title: "Privacy", description: "How Al-Diyafa protects your personal data." },
    ar: { title: "الخصوصية", description: "كيف تحمي الضيافة بياناتك الشخصية." },
  },
  register: {
    fr: { title: "Créer un compte — voyageur ou hôte", description: "Inscrivez-vous gratuitement pour réserver un logement à Makkah ou Médine, ou pour louer votre appartement aux pèlerins." },
    en: { title: "Create an account — traveller or host", description: "Sign up for free to book a stay in Makkah or Madinah, or to rent out your apartment to pilgrims." },
    ar: { title: "إنشاء حساب — مسافر أو مضيف", description: "سجّل مجانًا لحجز سكن في مكة أو المدينة، أو لتأجير شقتك للحجاج والمعتمرين." },
  },
  login: {
    fr: { title: "Connexion", description: "Connectez-vous à votre compte Al-Diyafa." },
    en: { title: "Log in", description: "Log in to your Al-Diyafa account." },
    ar: { title: "تسجيل الدخول", description: "سجّل الدخول إلى حسابك في الضيافة." },
  },
};

type CityPage = Page & { h1: string; intro: string[]; faq: { q: string; a: string }[]; cta: string; all: string };

/** Landing pages /makkah and /madinah: real, useful text so Google understands what we offer in each city. */
const HOLY_PAGES: Record<"MAKKAH" | "MADINAH", Record<Locale, CityPage>> = {
  MAKKAH: {
    fr: {
      title: "Logement à Makkah (La Mecque) près du Haram — Omra et Hajj",
      description: "Appartements, chambres et lits pas chers à Makkah, à quelques minutes à pied de la Grande Mosquée. Distance au Haram indiquée, hôtes vérifiés, réservation simple.",
      h1: "Logement à Makkah près du Haram",
      intro: [
        "Vous préparez votre Omra ou votre Hajj ? Al-Diyafa vous aide à trouver un logement à Makkah (La Mecque), au plus près de Masjid al-Haram.",
        "Chaque annonce indique la distance jusqu'au Haram et le temps à pied ou en voiture. Vous choisissez entre un appartement entier pour la famille, une chambre, ou un lit dans un logement réservé aux hommes ou réservé aux femmes, pour voyager petit budget.",
        "Les hôtes sont vérifiés par notre équipe. Vous ne payez en ligne que les frais de réservation, le reste est réglé à l'hôte à votre arrivée.",
      ],
      faq: [
        { q: "Comment trouver un logement pas cher à Makkah ?", a: "Choisissez « Lit en appartement partagé » dans la recherche : vous partagez un appartement réservé aux hommes ou réservé aux femmes, à prix réduit, souvent proche du Haram." },
        { q: "À quelle distance du Haram sont les logements ?", a: "Chaque annonce affiche la distance jusqu'à Masjid al-Haram et le temps à pied ou en voiture indiqué par l'hôte." },
        { q: "Comment se passe le paiement ?", a: "Vous payez en ligne uniquement les frais de réservation. Le prix du séjour est payé directement à l'hôte à votre arrivée." },
        { q: "Puis-je louer un appartement à l'année à Makkah ?", a: "Oui, la catégorie « Location longue durée » propose des locations à l'année. Vous nous contactez sur WhatsApp et nous organisons la visite." },
      ],
      cta: "Voir les logements à Makkah",
      all: "Tous les logements à Makkah",
    },
    en: {
      title: "Stays in Makkah near the Haram — Umrah & Hajj accommodation",
      description: "Apartments, rooms and affordable beds in Makkah, a few minutes' walk from the Grand Mosque. Distance to the Haram shown, verified hosts, easy booking.",
      h1: "Stays in Makkah near the Haram",
      intro: [
        "Planning your Umrah or Hajj? Al-Diyafa helps you find a place to stay in Makkah, as close as possible to Masjid al-Haram.",
        "Every listing shows the distance to the Haram and the time on foot or by car. Choose a whole apartment for your family, a room, or a bed in a men-only or women-only home for a smaller budget.",
        "Hosts are verified by our team. You only pay the booking fee online; the rest is paid to the host when you arrive.",
      ],
      faq: [
        { q: "How can I find cheap accommodation in Makkah?", a: "Choose “Bed in shared apartment” in the search: you share a men-only or women-only apartment at a lower price, often close to the Haram." },
        { q: "How far are the stays from the Haram?", a: "Each listing shows the distance to Masjid al-Haram and the time on foot or by car given by the host." },
        { q: "How does payment work?", a: "You only pay the booking fee online. The price of the stay is paid directly to the host when you arrive." },
        { q: "Can I rent an apartment for a year in Makkah?", a: "Yes, the “Long-term rental” category offers yearly rentals. Contact us on WhatsApp and we arrange the visit." },
      ],
      cta: "See stays in Makkah",
      all: "All stays in Makkah",
    },
    ar: {
      title: "سكن في مكة المكرمة قرب الحرم — للعمرة والحج",
      description: "شقق وغرف وأسرّة بأسعار مناسبة في مكة المكرمة على بُعد دقائق سيرًا من المسجد الحرام. المسافة إلى الحرم واضحة، مضيفون موثّقون، وحجز سهل.",
      h1: "سكن في مكة المكرمة قرب الحرم",
      intro: [
        "تستعد للعمرة أو الحج؟ تساعدك الضيافة على إيجاد سكن في مكة المكرمة في أقرب مكان ممكن من المسجد الحرام.",
        "كل إعلان يوضح المسافة إلى الحرم والوقت سيرًا أو بالسيارة. اختر شقة كاملة للعائلة، أو غرفة، أو سريرًا في سكن مخصص للرجال أو مخصص للنساء بميزانية أقل.",
        "يتحقق فريقنا من المضيفين. تدفع عبر الإنترنت رسوم الحجز فقط، والباقي تدفعه للمضيف عند وصولك.",
      ],
      faq: [
        { q: "كيف أجد سكنًا رخيصًا في مكة؟", a: "اختر «سرير في شقة مشتركة» في البحث: تشارك شقة مخصصة للرجال أو للنساء بسعر أقل، وغالبًا قريبة من الحرم." },
        { q: "كم تبعد أماكن السكن عن الحرم؟", a: "يعرض كل إعلان المسافة إلى المسجد الحرام والوقت سيرًا أو بالسيارة كما حدده المضيف." },
        { q: "كيف يتم الدفع؟", a: "تدفع عبر الإنترنت رسوم الحجز فقط، وتدفع سعر الإقامة للمضيف مباشرة عند وصولك." },
        { q: "هل يمكنني استئجار شقة سنويًا في مكة؟", a: "نعم، فئة «إيجار طويل الأمد» تعرض إيجارات سنوية. تواصل معنا عبر واتساب وننظم لك المعاينة." },
      ],
      cta: "عرض أماكن السكن في مكة",
      all: "كل أماكن السكن في مكة",
    },
  },
  MADINAH: {
    fr: {
      title: "Logement à Médine près de la Mosquée du Prophète ﷺ",
      description: "Appartements, chambres et lits pas chers à Médine, près de Masjid an-Nabawi. Distance indiquée, hôtes vérifiés, idéal pour la visite pendant la Omra ou le Hajj.",
      h1: "Logement à Médine près du Haram",
      intro: [
        "Vous allez visiter Médine ? Al-Diyafa vous aide à trouver un logement près de Masjid an-Nabawi, la Mosquée du Prophète ﷺ.",
        "Chaque annonce indique la distance jusqu'au Haram et le temps à pied ou en voiture. Appartement pour la famille, chambre, ou lit dans un logement réservé aux hommes ou réservé aux femmes : il y en a pour tous les budgets.",
        "Les hôtes sont vérifiés par notre équipe. Vous ne payez en ligne que les frais de réservation, le reste est réglé à l'hôte à votre arrivée.",
      ],
      faq: [
        { q: "Comment trouver un logement pas cher à Médine ?", a: "Choisissez « Lit en appartement partagé » dans la recherche : vous partagez un appartement réservé aux hommes ou réservé aux femmes, à prix réduit." },
        { q: "Les logements sont-ils proches de la Mosquée du Prophète ﷺ ?", a: "Chaque annonce affiche la distance jusqu'à Masjid an-Nabawi et le temps à pied ou en voiture." },
        { q: "Comment se passe le paiement ?", a: "Vous payez en ligne uniquement les frais de réservation. Le prix du séjour est payé directement à l'hôte à votre arrivée." },
        { q: "Puis-je louer un appartement à l'année à Médine ?", a: "Oui, la catégorie « Location longue durée » propose des locations à l'année. Vous nous contactez sur WhatsApp et nous organisons la visite." },
      ],
      cta: "Voir les logements à Médine",
      all: "Tous les logements à Médine",
    },
    en: {
      title: "Stays in Madinah near the Prophet's Mosque ﷺ",
      description: "Apartments, rooms and affordable beds in Madinah, close to Masjid an-Nabawi. Distance shown, verified hosts, ideal for your visit during Umrah or Hajj.",
      h1: "Stays in Madinah near the Haram",
      intro: [
        "Visiting Madinah? Al-Diyafa helps you find a place to stay near Masjid an-Nabawi, the Prophet's Mosque ﷺ.",
        "Every listing shows the distance to the Haram and the time on foot or by car. A family apartment, a room, or a bed in a men-only or women-only home: there is something for every budget.",
        "Hosts are verified by our team. You only pay the booking fee online; the rest is paid to the host when you arrive.",
      ],
      faq: [
        { q: "How can I find cheap accommodation in Madinah?", a: "Choose “Bed in shared apartment” in the search: you share a men-only or women-only apartment at a lower price." },
        { q: "Are the stays close to the Prophet's Mosque ﷺ?", a: "Each listing shows the distance to Masjid an-Nabawi and the time on foot or by car." },
        { q: "How does payment work?", a: "You only pay the booking fee online. The price of the stay is paid directly to the host when you arrive." },
        { q: "Can I rent an apartment for a year in Madinah?", a: "Yes, the “Long-term rental” category offers yearly rentals. Contact us on WhatsApp and we arrange the visit." },
      ],
      cta: "See stays in Madinah",
      all: "All stays in Madinah",
    },
    ar: {
      title: "سكن في المدينة المنورة قرب المسجد النبوي ﷺ",
      description: "شقق وغرف وأسرّة بأسعار مناسبة في المدينة المنورة قرب المسجد النبوي. المسافة واضحة، مضيفون موثّقون، مثالي لزيارتك أثناء العمرة أو الحج.",
      h1: "سكن في المدينة المنورة قرب الحرم",
      intro: [
        "ستزور المدينة المنورة؟ تساعدك الضيافة على إيجاد سكن قرب المسجد النبوي الشريف ﷺ.",
        "كل إعلان يوضح المسافة إلى الحرم والوقت سيرًا أو بالسيارة. شقة للعائلة، أو غرفة، أو سرير في سكن مخصص للرجال أو مخصص للنساء: هناك ما يناسب كل ميزانية.",
        "يتحقق فريقنا من المضيفين. تدفع عبر الإنترنت رسوم الحجز فقط، والباقي تدفعه للمضيف عند وصولك.",
      ],
      faq: [
        { q: "كيف أجد سكنًا رخيصًا في المدينة؟", a: "اختر «سرير في شقة مشتركة» في البحث: تشارك شقة مخصصة للرجال أو للنساء بسعر أقل." },
        { q: "هل أماكن السكن قريبة من المسجد النبوي ﷺ؟", a: "يعرض كل إعلان المسافة إلى المسجد النبوي والوقت سيرًا أو بالسيارة." },
        { q: "كيف يتم الدفع؟", a: "تدفع عبر الإنترنت رسوم الحجز فقط، وتدفع سعر الإقامة للمضيف مباشرة عند وصولك." },
        { q: "هل يمكنني استئجار شقة سنويًا في المدينة؟", a: "نعم، فئة «إيجار طويل الأمد» تعرض إيجارات سنوية. تواصل معنا عبر واتساب وننظم لك المعاينة." },
      ],
      cta: "عرض أماكن السكن في المدينة",
      all: "كل أماكن السكن في المدينة",
    },
  },
};

/** Morocco: one landing page per city, built from a shared structure + what makes each city special. */
const MA_CITY: Record<"TANGIER" | "AGADIR" | "MARRAKECH" | "TETOUAN", Record<Locale, { name: string; near: string; why: string }>> = {
  TANGIER: {
    fr: { name: "Tanger", near: "la médina, le Grand Socco et la corniche", why: "Porte de l'Afrique face à l'Espagne, Tanger mêle médina historique, plages et quartiers modernes." },
    en: { name: "Tangier", near: "the medina, the Grand Socco and the seafront", why: "Gateway to Africa facing Spain, Tangier blends a historic medina, beaches and modern districts." },
    ar: { name: "طنجة", near: "المدينة القديمة والسوق الكبير والكورنيش", why: "بوابة إفريقيا المطلة على إسبانيا، تجمع طنجة بين المدينة العتيقة والشواطئ والأحياء الحديثة." },
  },
  AGADIR: {
    fr: { name: "Agadir", near: "la plage, la marina et le souk El Had", why: "Agadir, c'est le soleil toute l'année, une longue plage de sable et une ville idéale pour les familles." },
    en: { name: "Agadir", near: "the beach, the marina and Souk El Had", why: "Agadir means sunshine all year, a long sandy beach and a city that is ideal for families." },
    ar: { name: "أكادير", near: "الشاطئ والمارينا وسوق الأحد", why: "أكادير مدينة الشمس طوال السنة، بشاطئ رملي طويل، ومثالية للعائلات." },
  },
  MARRAKECH: {
    fr: { name: "Marrakech", near: "la place Jemaa el-Fna, la Koutoubia et la médina", why: "La ville ocre : médina, souks, riads et jardins, à quelques heures de l'Atlas et du désert." },
    en: { name: "Marrakesh", near: "Jemaa el-Fna square, the Koutoubia and the medina", why: "The red city: medina, souks, riads and gardens, a few hours from the Atlas mountains and the desert." },
    ar: { name: "مراكش", near: "ساحة جامع الفنا والكتبية والمدينة القديمة", why: "المدينة الحمراء: المدينة العتيقة والأسواق والرياضات والحدائق، على بعد ساعات من الأطلس والصحراء." },
  },
  TETOUAN: {
    fr: { name: "Tétouan", near: "la médina classée à l'UNESCO et la place Hassan II", why: "La « colombe blanche » : une médina andalouse classée à l'UNESCO, entre montagnes et plages de Martil et M'diq." },
    en: { name: "Tetouan", near: "the UNESCO-listed medina and Hassan II square", why: "The “white dove”: an Andalusian medina listed by UNESCO, between mountains and the beaches of Martil and M'diq." },
    ar: { name: "تطوان", near: "المدينة العتيقة المصنفة لدى اليونسكو وساحة الحسن الثاني", why: "«الحمامة البيضاء»: مدينة أندلسية عتيقة مصنفة لدى اليونسكو، بين الجبال وشواطئ مرتيل والمضيق." },
  },
};

function moroccoPage(c: { name: string; near: string; why: string }, l: Locale): CityPage {
  if (l === "en")
    return {
      title: `Apartments and rooms to rent in ${c.name}, Morocco — Al-Diyafa`,
      description: `Apartments, rooms and long-term rentals in ${c.name}, close to ${c.near}. Verified hosts, distance to the city centre shown, easy booking.`,
      h1: `Stays in ${c.name}`,
      intro: [c.why, `On Al-Diyafa, every listing in ${c.name} shows the distance to the city centre and the time on foot or by car. Choose a whole apartment for the family, a room, a bed in a men-only or women-only home, or a long-term rental.`, "Hosts are verified by our team. You pay the whole stay online, securely; Al-Diyafa pays the host after you arrive."],
      faq: [
        { q: `Where should I stay in ${c.name}?`, a: `Most travellers look for a place close to ${c.near}. Each listing shows its distance to the city centre.` },
        { q: "How does payment work?", a: "In Morocco you pay the whole stay online by card, securely. Nothing to pay on site: Al-Diyafa pays the host after your arrival." },
        { q: `Can I rent for several months in ${c.name}?`, a: "Yes, the “Long-term rental” category offers yearly rentals. Contact us on WhatsApp and we arrange the visit." },
        { q: "Are the hosts verified?", a: "Yes, every host sends an ID document and is checked by our team before publishing." },
      ],
      cta: `See stays in ${c.name}`,
      all: `All stays in ${c.name}`,
    };
  if (l === "ar")
    return {
      title: `شقق وغرف للإيجار في ${c.name}، المغرب — الضيافة`,
      description: `شقق وغرف وإيجار طويل الأمد في ${c.name}، قرب ${c.near}. مضيفون موثّقون، المسافة إلى وسط المدينة واضحة، وحجز سهل.`,
      h1: `سكن في ${c.name}`,
      intro: [c.why, `على الضيافة، يوضح كل إعلان في ${c.name} المسافة إلى وسط المدينة والوقت سيرًا أو بالسيارة. اختر شقة كاملة للعائلة، أو غرفة، أو سريرًا في سكن مخصص للرجال أو للنساء، أو إيجارًا طويل الأمد.`, "يتحقق فريقنا من المضيفين. تدفع الإقامة كاملة عبر الإنترنت بأمان، وتدفع الضيافة للمضيف بعد وصولك."],
      faq: [
        { q: `أين أقيم في ${c.name}؟`, a: `يبحث أغلب المسافرين عن سكن قرب ${c.near}. يوضح كل إعلان المسافة إلى وسط المدينة.` },
        { q: "كيف يتم الدفع؟", a: "في المغرب تدفع الإقامة كاملة بالبطاقة عبر الإنترنت بأمان. لا شيء تدفعه في المكان: الضيافة تدفع للمضيف بعد وصولك." },
        { q: `هل يمكنني الاستئجار لعدة أشهر في ${c.name}؟`, a: "نعم، فئة «إيجار طويل الأمد» تعرض إيجارات سنوية. تواصل معنا عبر واتساب وننظم لك المعاينة." },
        { q: "هل المضيفون موثّقون؟", a: "نعم، يرسل كل مضيف وثيقة هويته ويراجعه فريقنا قبل النشر." },
      ],
      cta: `عرض أماكن السكن في ${c.name}`,
      all: `كل أماكن السكن في ${c.name}`,
    };
  return {
    title: `Location d'appartements et chambres à ${c.name}, Maroc — Al-Diyafa`,
    description: `Appartements, chambres et locations longue durée à ${c.name}, près de ${c.near}. Hôtes vérifiés, distance au centre-ville indiquée, réservation simple.`,
    h1: `Logement à ${c.name}`,
    intro: [c.why, `Sur Al-Diyafa, chaque annonce à ${c.name} indique la distance jusqu'au centre-ville et le temps à pied ou en voiture. Vous choisissez entre un appartement entier pour la famille, une chambre, un lit dans un logement réservé aux hommes ou réservé aux femmes, ou une location longue durée.`, "Les hôtes sont vérifiés par notre équipe. Vous payez tout le séjour en ligne, en toute sécurité ; Al-Diyafa paie l'hôte après votre arrivée."],
    faq: [
      { q: `Où loger à ${c.name} ?`, a: `La plupart des voyageurs cherchent un logement près de ${c.near}. Chaque annonce indique sa distance jusqu'au centre-ville.` },
      { q: "Comment se passe le paiement ?", a: "Au Maroc, vous payez tout le séjour en ligne par carte, en toute sécurité. Rien à payer sur place : Al-Diyafa paie l'hôte après votre arrivée." },
      { q: `Puis-je louer plusieurs mois à ${c.name} ?`, a: "Oui, la catégorie « Location longue durée » propose des locations à l'année. Vous nous contactez sur WhatsApp et nous organisons la visite." },
      { q: "Les hôtes sont-ils vérifiés ?", a: "Oui, chaque hôte envoie une pièce d'identité et il est vérifié par notre équipe avant de publier." },
    ],
    cta: `Voir les logements à ${c.name}`,
    all: `Tous les logements à ${c.name}`,
  };
}

const ma = (c: keyof typeof MA_CITY) => ({ fr: moroccoPage(MA_CITY[c].fr, "fr"), en: moroccoPage(MA_CITY[c].en, "en"), ar: moroccoPage(MA_CITY[c].ar, "ar") });

/** Landing pages of every city (/makkah, /madinah, /tanger, /agadir, /marrakech, /tetouan). */
export const CITY_PAGES: Record<City, Record<Locale, CityPage>> = {
  ...HOLY_PAGES,
  TANGIER: ma("TANGIER"),
  AGADIR: ma("AGADIR"),
  MARRAKECH: ma("MARRAKECH"),
  TETOUAN: ma("TETOUAN"),
};
