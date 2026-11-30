import { describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { searchListings } from "@/lib/listings";
import { formatListingPrice } from "@/lib/money";
import { CITIES, cityName, isHolyCity } from "@/lib/cities";
import { parseSearch } from "@/lib/search-params";

describe("Morocco", () => {
  it("has the four Moroccan cities, distances to the city centre there", () => {
    expect(CITIES).toEqual(expect.arrayContaining(["TANGIER", "AGADIR", "MARRAKECH", "TETOUAN"]));
    expect(isHolyCity("MARRAKECH")).toBe(false);
    expect(isHolyCity("MAKKAH")).toBe(true);
    expect(cityName("TETOUAN", "ar")).toBe("تطوان");
  });
  it("a listing in Marrakech is found by the city filter", async () => {
    const host = await db.user.create({ data: { email: "ma-host@t", name: "H", passwordHash: "x", role: "HOST", hostProfile: { create: { displayName: "H", whatsapp: "1", idNumber: "I", status: "APPROVED" } } } });
    const l = await db.listing.create({ data: { hostId: host.id, city: "MARRAKECH", title: "Riad", description: "D", address: "A", distanceToHaramM: 600, status: "APPROVED", type: "SHORT_STAY", pricePerNight: 16000, maxGuests: 4 } });
    const found = await searchListings(parseSearch({ city: "MARRAKECH" }));
    expect(found.map((x) => x.id)).toContain(l.id);
    expect(parseSearch({ city: "PARIS" }).city).toBeUndefined();
  });
  it("long-term: riyals in Saudi Arabia, euros in Morocco; short stays always euros", () => {
    expect(formatListingPrice({ type: "LONG_TERM", city: "MARRAKECH" }, 1200000, "fr")).toContain("€");
    expect(formatListingPrice({ type: "LONG_TERM", city: "MAKKAH" }, 1200000, "fr")).toContain("SAR");
    expect(formatListingPrice({ type: "SHORT_STAY", city: "MAKKAH" }, 1200000, "fr")).toContain("€");
  });
});

import { computeQuote, DEFAULT_RATES } from "@/lib/pricing";
describe("Morocco: whole stay paid online", () => {
  it("guest pays everything online, Diyafa owes the host their share", () => {
    const q = computeQuote(10000, DEFAULT_RATES.SHORT_STAY, 0, true); // 100 € set by the host
    expect(q.serviceFee).toBe(1000);
    expect(q.onlineAmount).toBe(11000); // 100 + 10 % fee, all online
    expect(q.payOnSite).toBe(0);
    expect(q.hostPayout).toBe(8000); // 100 − 20 % commission, by bank transfer
    expect(q.total).toBe(11000);
  });
  it("Makkah / Madinah unchanged: only Diyafa's share online, the rest on site", () => {
    const q = computeQuote(10000, DEFAULT_RATES.SHORT_STAY);
    expect(q.onlineAmount).toBe(3000);
    expect(q.payOnSite).toBe(8000);
    expect(q.hostPayout).toBe(0);
  });
});

import { cancelBooking, createBooking, markPaymentPaid } from "@/lib/bookings";
import { addDays, todayUTC } from "@/lib/dates";
describe("Morocco booking flow", () => {
  it("charges the whole stay online and keeps the host's share proportional on a late cancellation", async () => {
    const host = await db.user.create({ data: { email: "ma2-host@t", name: "H", passwordHash: "x", role: "HOST", hostProfile: { create: { displayName: "H", whatsapp: "1", idNumber: "I", status: "APPROVED", iban: "MA64011519000001205000534921" } } } });
    const guest = await db.user.create({ data: { email: "ma2-guest@t", name: "G", passwordHash: "x" } });
    const l = await db.listing.create({ data: { hostId: host.id, city: "AGADIR", title: "Flat", description: "D", address: "A", distanceToHaramM: 900, status: "APPROVED", type: "SHORT_STAY", pricePerNight: 15000, maxGuests: 2, instantBook: true, cancellationPolicy: "STRICT" } });
    const r = await createBooking(guest, { listingId: l.id, checkIn: addDays(todayUTC(), 3), checkOut: addDays(todayUTC(), 5), guests: 1 });
    const booking = await db.booking.findUniqueOrThrow({ where: { id: r.booking.id } });
    // (other test files change commission rates at the same time, so check the rule rather than fixed amounts)
    expect(booking.subtotal).toBe(30000);
    expect(booking.onlineAmount).toBe(booking.subtotal + booking.serviceFee + booking.vat - booking.discount);
    expect(booking.payOnSite).toBe(0);
    expect(booking.hostPayout).toBe(booking.subtotal - booking.hostCommission);
    const pay = await db.payment.findFirstOrThrow({ where: { bookingId: booking.id } });
    expect(pay.amount).toBe(booking.onlineAmount);
    await markPaymentPaid(pay.id);
    // strict policy, 3 days before: no refund → the host keeps their whole share
    await cancelBooking(booking.id, guest, "change of plans");
    const after = await db.booking.findUniqueOrThrow({ where: { id: booking.id } });
    expect(after.refundedAmount).toBe(0);
    expect(after.hostPayout).toBe(booking.hostPayout);
  });
});
