import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  // Français sans préfixe (/), anglais sous /en.
  localePrefix: "as-needed",
  // Le français reste la langue par défaut, quelle que soit la langue du navigateur.
  localeDetection: false,
  // Clés = chemins internes (dossiers en anglais) ; valeurs = URL visibles.
  pathnames: {
    "/": "/",
    "/courses": { fr: "/formations", en: "/courses" },
    "/courses/[domain]": { fr: "/formations/[domain]", en: "/courses/[domain]" },
    "/courses/[domain]/[course]": {
      fr: "/formations/[domain]/[course]",
      en: "/courses/[domain]/[course]",
    },
    "/companies": { fr: "/entreprises", en: "/companies" },
    "/students": { fr: "/eleves", en: "/students" },
    "/placement-test": { fr: "/test-de-niveau", en: "/placement-test" },
    "/placement-test/[test]": { fr: "/test-de-niveau/[test]", en: "/placement-test/[test]" },
    "/about": { fr: "/a-propos", en: "/about" },
    "/contact": "/contact",
    "/faq": "/faq",
    "/book": { fr: "/reserver", en: "/book" },
    "/legal": { fr: "/mentions-legales", en: "/legal-notice" },
    "/privacy": { fr: "/confidentialite", en: "/privacy" },
    "/design-system": "/design-system",
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
