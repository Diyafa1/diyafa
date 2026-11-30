import type { City } from "@prisma/client";

/**
 * Reference point of each city, used for the map and distances:
 * the Haram in Makkah and Madinah, the city centre / medina in Morocco.
 */
export const HARAM_COORDS: Record<City, { lat: number; lng: number }> = {
  MAKKAH: { lat: 21.4225, lng: 39.8262 }, // Masjid al-Haram
  MADINAH: { lat: 24.4672, lng: 39.6112 }, // Al-Masjid an-Nabawi
  TANGIER: { lat: 35.7847, lng: -5.8126 }, // Grand Socco
  AGADIR: { lat: 30.4202, lng: -9.5982 }, // city centre
  MARRAKECH: { lat: 31.6258, lng: -7.9891 }, // Jemaa el-Fna
  TETOUAN: { lat: 35.5717, lng: -5.3724 }, // medina
};

/** Label of the reference point on the map. */
export const refPointKey = (c: City | string) => (c === "MAKKAH" ? "map.haram" : c === "MADINAH" ? "map.nabawi" : "map.center");

/** Straight-line distance in metres (haversine). */
export function distanceMeters(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371000;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

/** Walking time at ~4.5 km/h (75 m per minute). */
export const walkMinutes = (meters: number) => Math.max(1, Math.ceil(meters / 75));
