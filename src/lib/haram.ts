import { CITY_LIST, cityConfig, type City } from "./cities";

/**
 * Reference point of each city (from the brand configuration), used for the map and distances:
 * the Haram in Makkah and Madinah, the city centre elsewhere.
 */
export const HARAM_COORDS: Record<City, { lat: number; lng: number }> = Object.fromEntries(CITY_LIST.map((c) => [c.id, c.ref]));
export const refCoords = (c: City | null | undefined) => cityConfig(c)?.ref ?? CITY_LIST[0].ref;

/** Label of the reference point on the map. */
export const refPointKey = (c: City | null | undefined) => {
  const k = cityConfig(c)?.refKind;
  return k === "haram" ? "map.haram" : k === "nabawi" ? "map.nabawi" : "map.center";
};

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
