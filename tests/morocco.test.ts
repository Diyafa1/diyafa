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
    const l = await db.listing.create({ data: { hostId: host.id, city: "MARRAKECH", title: "Riad", description: "D", address: "A", distanceToHaramM: 600, status: "APPROVED", type: "SHORT_STAY", pricePerNight: 6000, maxGuests: 4 } });
    const found = await searchListings(parseSearch({ city: "MARRAKECH" }));
    expect(found.map((x) => x.id)).toContain(l.id);
    expect(parseSearch({ city: "PARIS" }).city).toBeUndefined();
  });
  it("long-term rents are shown in euros everywhere", () => {
    expect(formatListingPrice({ type: "LONG_TERM" }, 1200000, "fr")).toContain("€");
  });
});
