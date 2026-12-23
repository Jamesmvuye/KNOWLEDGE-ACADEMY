import type { AppPathname } from "@/i18n/routing";

/** Entrées du menu principal (libellés dans messages/*.json, namespace « Nav »). */
export const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/courses", key: "courses" },
  { href: "/companies", key: "companies" },
  { href: "/students", key: "students" },
  { href: "/placement-test", key: "placementTest" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const satisfies ReadonlyArray<{ href: AppPathname; key: string }>;

/** Nom de la page pour le message WhatsApp prérempli (namespace « Pages »). */
export const PAGE_KEYS: Record<string, string> = {
  "/": "home",
  "/courses": "courses",
  "/companies": "companies",
  "/students": "students",
  "/placement-test": "placementTest",
  "/about": "about",
  "/contact": "contact",
  "/faq": "faq",
  "/book": "book",
  "/legal": "legal",
  "/privacy": "privacy",
  "/design-system": "designSystem",
};
