import type { MetadataRoute } from "next";

// Manifeste PWA : rend le site installable sur Android (« Ajouter à l'écran d'accueil »).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Knowledge Academy — Lubumbashi",
    short_name: "Knowledge Acad.",
    description:
      "Formations en langues, bureautique et analyse de données à domicile, au bureau ou en ligne, à Lubumbashi.",
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FBF8F4",
    theme_color: "#14213D",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
