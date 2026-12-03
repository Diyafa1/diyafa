import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${BRAND.name.fr} ${BRAND.name.ar}`,
    short_name: BRAND.name.fr,
    description: `${BRAND.tagline.fr} — ${BRAND.tagline.en} — ${BRAND.tagline.ar}`,
    start_url: "/?source=app",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: BRAND.colors.brand,
    dir: "auto",
    categories: ["travel", "lifestyle"],
    icons: [
      { src: `${BRAND.iconsDir}/icon-192.png?v=2`, sizes: "192x192", type: "image/png" },
      { src: `${BRAND.iconsDir}/icon-512.png?v=2`, sizes: "512x512", type: "image/png" },
      { src: `${BRAND.iconsDir}/icon-maskable-512.png?v=2`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Makkah", url: "/makkah", icons: [{ src: `${BRAND.iconsDir}/icon-192.png?v=2`, sizes: "192x192" }] },
      { name: "Madinah", url: "/madinah", icons: [{ src: `${BRAND.iconsDir}/icon-192.png?v=2`, sizes: "192x192" }] },
      { name: "Mes voyages · Trips", url: "/trips", icons: [{ src: `${BRAND.iconsDir}/icon-192.png?v=2`, sizes: "192x192" }] },
    ],
  };
}
