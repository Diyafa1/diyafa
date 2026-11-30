import "server-only";
import type { ListingType } from "@prisma/client";
import bcrypt from "bcryptjs";
import { db } from "./db";
import { CITY_LIST } from "./cities";
import { computeQuote, DEFAULT_RATES } from "./pricing";
import { addDays, todayUTC } from "./dates";

/**
 * DEMO ONLY (DemoTestImmo): wipes the database and fills it with a believable platform —
 * hosts, listings with real photos, six months of bookings, revenue, reviews and payouts.
 * Only runs when DEMO_MODE=1 on a brand other than Al-Diyafa.
 */
export const demoMode = () => process.env.DEMO_MODE?.trim() === "1" && (process.env.NEXT_PUBLIC_BRAND ?? "").trim() !== "" && process.env.NEXT_PUBLIC_BRAND !== "diyafa";

export const DEMO_ACCOUNTS = [
  { email: "admin@demo.com", role: "Admin" },
  { email: "hote@demo.com", role: "Hôte" },
  { email: "client@demo.com", role: "Client" },
];
export const DEMO_PASSWORD = "123456";

// deterministic "random" so the demo always looks the same after a reset
let seed = 42;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)];
const between = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));

const INTERIOR = [0, 1, 2, 3, 6, 7, 9, 10, 11, 15, 16, 17, 20, 23];
const VILLA = [5, 12, 13, 14, 18, 19, 21, 22];
const photo = (i: number) => `/demo/photos/${i}.webp`;

const FIRST = ["Yassine", "Sara", "Karim", "Nadia", "Omar", "Leila", "Mehdi", "Inès", "Adam", "Yasmine", "Rayan", "Amira", "Sofiane", "Lina", "Hamza", "Salma", "Bilal", "Meriem", "Ilyes", "Asma", "Walid", "Hiba", "Anis", "Rania", "Samir", "Dounia", "Nabil", "Kenza", "Farid", "Imane"];
const LAST = ["Benali", "El Amrani", "Haddad", "Bouzid", "Mansouri", "Cherif", "Belkacem", "Toumi", "Saidi", "Rahmani", "Ziani", "Kaci", "Ouali", "Brahimi", "Gharbi"];
const COMMENTS = [
  "Appartement impeccable, très bien situé. Hôte très réactif, je recommande !",
  "Séjour parfait en famille, tout était propre et conforme aux photos.",
  "Très bon rapport qualité-prix, quartier calme et proche de tout.",
  "Superbe vue et logement confortable. Nous reviendrons !",
  "Accueil chaleureux, check-in rapide, rien à redire.",
  "Logement spacieux et lumineux, idéal pour un long week-end.",
  "Bien placé, propre, literie confortable. Merci !",
  "Excellent séjour, l'hôte nous a donné plein de bons conseils.",
];

type Spec = { title: string; type: ListingType; price: number; guests: number; bedrooms: number; villa?: boolean; desc: string };
const SPECS: Spec[] = [
  { title: "Appartement lumineux avec balcon", type: "SHORT_STAY", price: 6500, guests: 4, bedrooms: 2, desc: "Bel appartement rénové, lumineux, avec balcon, cuisine équipée et Wi-Fi rapide. Idéal pour les familles et les couples." },
  { title: "Villa avec piscine privée", type: "SHORT_STAY", price: 22000, guests: 8, bedrooms: 4, villa: true, desc: "Grande villa moderne avec piscine privée, jardin, terrasse et parking. Parfaite pour les séjours en famille ou entre amis." },
  { title: "Studio moderne en centre-ville", type: "SHORT_STAY", price: 4200, guests: 2, bedrooms: 1, desc: "Studio design à deux pas des commerces et restaurants. Climatisation, Wi-Fi et literie de qualité hôtelière." },
  { title: "Duplex familial avec terrasse", type: "SHORT_STAY", price: 9800, guests: 6, bedrooms: 3, desc: "Duplex spacieux avec grande terrasse, deux salles de bain et salon convivial. Quartier calme et sécurisé." },
  { title: "Penthouse vue panoramique", type: "SHORT_STAY", price: 15500, guests: 4, bedrooms: 2, desc: "Penthouse haut de gamme avec vue panoramique, salon lumineux et terrasse. Accès piscine et salle de sport." },
  { title: "Lits en appartement partagé", type: "SHARED_BED", price: 1800, guests: 1, bedrooms: 2, desc: "Lits confortables dans un appartement partagé, propre et bien équipé. Idéal pour les petits budgets et les longs séjours." },
  { title: "Maison avec jardin et piscine", type: "SHORT_STAY", price: 18000, guests: 6, bedrooms: 3, villa: true, desc: "Maison indépendante avec jardin, piscine et barbecue. Calme absolu, à quelques minutes du centre." },
  { title: "Appartement à louer à l'année", type: "LONG_TERM", price: 0, guests: 5, bedrooms: 3, desc: "Bel appartement de 3 chambres, cuisine équipée, parking. Disponible pour une location longue durée." },
];

/** Wipes everything and creates the demo platform. Returns a short summary. */
export async function seedDemo() {
  if (!demoMode()) throw new Error("demo_mode_off");
  seed = 42;
  await db.$transaction([
    db.message.deleteMany(), db.conversation.deleteMany(), db.review.deleteMany(), db.dispute.deleteMany(),
    db.payment.deleteMany(), db.booking.deleteMany(), db.payout.deleteMany(), db.favorite.deleteMany(),
    db.calendarDay.deleteMany(), db.bed.deleteMany(), db.room.deleteMany(), db.listingPhoto.deleteMany(),
    db.listing.deleteMany(), db.hostProfile.deleteMany(), db.passwordReset.deleteMany(), db.searchLog.deleteMany(),
    db.emailLog.deleteMany(), db.contactMessage.deleteMany(), db.season.deleteMany(), db.promoCode.deleteMany(),
    db.user.deleteMany(),
  ]);
  for (const [type, r] of Object.entries(DEFAULT_RATES))
    await db.commissionSetting.upsert({ where: { listingType: type as ListingType }, create: { listingType: type as ListingType, ...r }, update: r });

  const hash = bcrypt.hashSync(DEMO_PASSWORD, 10);
  await db.user.create({ data: { email: "admin@demo.com", name: "Admin Démo", passwordHash: hash, role: "ADMIN", locale: "fr" } });
  const profile = (name: string, i: number) => ({ create: { displayName: name, whatsapp: `+21260000${String(1000 + i)}`, idNumber: `ID${100000 + i}`, iban: `FR7630006000011234567890${String(100 + i)}`, bankName: "Banque Démo", status: "APPROVED" as const, verifiedAt: new Date(), reviewedBy: "Admin Démo", reviewedAt: new Date(), bio: "Hôte vérifié, disponible et à l'écoute de ses voyageurs." } });
  const hosts = [await db.user.create({ data: { email: "hote@demo.com", name: "Karim Benali", passwordHash: hash, role: "HOST", locale: "fr", hostProfile: profile("Karim — Résidences", 0) } })];
  for (let i = 1; i < 8; i++) {
    const n = `${FIRST[(i * 7) % FIRST.length]} ${LAST[(i * 3) % LAST.length]}`;
    hosts.push(await db.user.create({ data: { email: `hote${i}@demo.com`, name: n, passwordHash: hash, role: "HOST", locale: "fr", hostProfile: profile(n.split(" ")[0] + " — Locations", i) } }));
  }
  const guests = [await db.user.create({ data: { email: "client@demo.com", name: "Sara El Amrani", passwordHash: hash, role: "GUEST", gender: "FEMALE", locale: "fr" } })];
  for (let i = 1; i < 45; i++) {
    const n = `${FIRST[i % FIRST.length]} ${LAST[(i * 5) % LAST.length]}`;
    guests.push(await db.user.create({ data: { email: `client${i}@demo.com`, name: n, passwordHash: hash, role: "GUEST", gender: i % 2 ? "MALE" : "FEMALE", locale: "fr", createdAt: addDays(todayUTC(), -between(1, 200)) } }));
  }

  // 2 listings per city (3 in the first cities) with real photos
  const listings: { id: string; type: ListingType; price: number; guests: number; bedIds: string[] }[] = [];
  let k = 0;
  for (const city of CITY_LIST) {
    const count = k < 3 ? 3 : 2;
    for (let j = 0; j < count; j++, k++) {
      const s = SPECS[k % SPECS.length];
      const host = hosts[k % hosts.length];
      const dist = between(250, 3500);
      const imgs = s.villa ? [pick(VILLA), pick(INTERIOR), pick(INTERIOR), pick(VILLA)] : [pick(INTERIOR), pick(INTERIOR), pick(INTERIOR)];
      if (city.id === "DUBAI" && j === 0) imgs.unshift(4);
      if (city.id === "MARRAKECH" && j === 0) imgs.unshift(8);
      const cityName = city.name.fr;
      const l = await db.listing.create({
        data: {
          hostId: host.id, city: city.id, type: s.type, status: "APPROVED", reviewedBy: "Admin Démo", reviewedAt: new Date(),
          title: `${s.title} — ${cityName}`, description: s.desc, address: `${between(2, 180)} avenue principale, ${cityName}`,
          neighborhood: pick(["Centre", "Quartier des affaires", "Bord de mer", "Médina", "Résidentiel", "Marina"]),
          latitude: city.ref.lat + (rnd() - 0.5) * 0.03, longitude: city.ref.lng + (rnd() - 0.5) * 0.03,
          distanceToHaramM: dist, walkMinutes: Math.ceil(dist / 75), driveMinutes: Math.max(3, Math.ceil(dist / 400)),
          maxGuests: s.guests, bedrooms: s.bedrooms, bathrooms: Math.max(1, s.bedrooms - 1),
          amenities: ["wifi", "ac", "kitchen", "tv", ...(s.villa ? ["parking", "familyFriendly", "washer"] : ["elevator", "cleaning"])],
          pricePerNight: s.type === "SHORT_STAY" ? s.price + between(-5, 5) * 100 : null,
          pricePerYear: s.type === "LONG_TERM" ? between(60, 140) * 10000 : null,
          ownerPhone: s.type === "LONG_TERM" ? "+212600009999" : null,
          bedGender: s.type === "SHARED_BED" ? (k % 2 ? "MALE" : "FEMALE") : null,
          instantBook: k % 4 !== 0, cancellationPolicy: pick(["FLEXIBLE", "MODERATE", "STRICT"]),
          photos: { create: [...new Set(imgs)].map((i, pos) => ({ url: photo(i), position: pos })) },
        },
      });
      const bedIds: string[] = [];
      if (s.type === "SHARED_BED") {
        const room = await db.room.create({ data: { listingId: l.id, name: "Chambre 1", gender: k % 2 ? "MALE" : "FEMALE" } });
        for (let b = 1; b <= 4; b++) bedIds.push((await db.bed.create({ data: { roomId: room.id, label: `Lit ${b}`, pricePerNight: s.price } })).id);
      }
      listings.push({ id: l.id, type: s.type, price: l.pricePerNight ?? s.price, guests: s.guests, bedIds });
    }
  }

  // ~6 months of bookings (no overlaps per unit), a few upcoming ones and requests
  const today = todayUTC();
  let codeN = 1000;
  let bookings = 0;
  let revenue = 0;
  for (const l of listings) {
    if (l.type === "LONG_TERM") continue;
    const units = l.bedIds.length ? l.bedIds : [l.id];
    for (const unit of units) {
      let day = -between(170, 185);
      while (day < 45) {
        day += between(1, 6);
        const nights = between(2, 6);
        const checkIn = addDays(today, day);
        const checkOut = addDays(today, day + nights);
        const guest = pick(guests);
        const past = day + nights <= 0;
        const cancelled = past && rnd() < 0.08;
        const requested = !past && day > 10 && rnd() < 0.12;
        const status = cancelled ? "CANCELLED" : past ? "COMPLETED" : requested ? "REQUESTED" : "CONFIRMED";
        const rates = DEFAULT_RATES[l.type];
        const q = computeQuote(l.price * nights, rates, 0, true);
        const createdAt = addDays(checkIn, -between(3, 40));
        const b = await db.booking.create({
          data: {
            code: `DT${codeN++}`, guestId: guest.id, listingId: l.id, bedId: l.bedIds.length ? unit : null, unitKey: unit,
            checkIn, checkOut, nights, guests: l.bedIds.length ? 1 : between(1, l.guests), status,
            subtotal: q.subtotal, serviceFee: q.serviceFee, vat: q.vat, total: q.total, onlineAmount: q.onlineAmount, payOnSite: q.payOnSite,
            hostCommission: q.hostCommission, hostPayout: cancelled ? 0 : q.hostPayout, hostPercent: rates.hostPercent, guestFeePercent: rates.guestFeePercent, vatPercent: rates.vatPercent,
            cancellationPolicy: "MODERATE", refundedAmount: cancelled ? q.onlineAmount : 0,
            cancelledBy: cancelled ? "guest" : null, cancelledAt: cancelled ? addDays(checkIn, -5) : null, cancelReason: cancelled ? "Changement de programme" : null,
            requestedAt: requested ? new Date() : null, createdAt,
            payments: { create: [{ provider: "stripe", amount: q.onlineAmount, status: cancelled ? "REFUNDED" : "PAID", createdAt }] },
          },
        });
        bookings++;
        if (!cancelled) revenue += q.serviceFee + q.hostCommission;
        if (status === "COMPLETED" && rnd() < 0.6)
          await db.review.create({ data: { bookingId: b.id, listingId: l.id, authorId: guest.id, rating: rnd() < 0.75 ? 5 : 4, comment: pick(COMMENTS), createdAt: addDays(checkOut, between(1, 4)) } });
        day += nights;
      }
    }
  }

  // hosts already paid for stays older than 30 days
  for (const h of hosts) {
    const due = await db.booking.findMany({ where: { listing: { hostId: h.id }, status: "COMPLETED", payoutId: null, checkIn: { lt: addDays(today, -30) } }, select: { id: true, hostPayout: true } });
    if (!due.length) continue;
    const p = await db.payout.create({ data: { hostId: h.id, amount: due.reduce((s, b) => s + b.hostPayout, 0), status: "PAID", paidAt: addDays(today, -15), reference: `VIR-${h.id.slice(-5).toUpperCase()}` } });
    await db.booking.updateMany({ where: { id: { in: due.map((b) => b.id) } }, data: { payoutId: p.id } });
  }

  return { hosts: hosts.length, guests: guests.length, listings: listings.length, bookings, revenue };
}
