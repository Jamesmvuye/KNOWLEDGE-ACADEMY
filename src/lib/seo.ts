import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { siteConfig } from "./site-config";

/** Lien interne typé, tel qu'accepté par getPathname (avec paramètres pour les pages dynamiques). */
export type Href = Parameters<typeof getPathname>[0]["href"];

/** Une adresse par langue : les pages dynamiques ont des slugs différents en FR et en EN. */
export type HrefByLocale = Record<Locale, Href>;

export function sameHref(href: Href): HrefByLocale {
  return { fr: href, en: href };
}

/** Chemin public localisé, ex. /formations (FR) ou /en/courses (EN). */
export function localizedPath(href: Href, locale: Locale): string {
  return getPathname({ href, locale });
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

/** URL absolue de la page dans chaque langue, plus x-default (le français). */
export function languageAlternates(hrefs: HrefByLocale): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const l of routing.locales) entries[l] = absoluteUrl(localizedPath(hrefs[l], l));
  entries["x-default"] = entries[routing.defaultLocale];
  return entries;
}

type PageMetadataInput = {
  locale: Locale;
  hrefs: HrefByLocale;
  title: string;
  description: string;
  /** Titre complet, sans le suffixe « | Knowledge Academy » (accueil). */
  absoluteTitle?: boolean;
  noindex?: boolean;
};

/** Métadonnées d'une page publique : titre, description, canonique, langues, Open Graph. */
export function pageMetadata({
  locale,
  hrefs,
  title,
  description,
  absoluteTitle,
  noindex,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(localizedPath(hrefs[locale], locale));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(hrefs) },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: locale === "fr" ? "fr_CD" : "en_US",
      alternateLocale: locale === "fr" ? ["en_US"] : ["fr_CD"],
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

/** Description de l'agence pour les données structurées (accueil et contact). */
export function organizationJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": absoluteUrl("/#organisation"),
    name: siteConfig.name,
    description,
    url: absoluteUrl(localizedPath("/", locale)),
    logo: absoluteUrl("/icons/icon-512.png"),
    image: absoluteUrl("/og-image.png"),
    telephone: siteConfig.phone,
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      addressCountry: "CD",
    },
    areaServed: siteConfig.communes.map((name) => ({
      "@type": "AdministrativeArea",
      name: `${name}, Lubumbashi`,
    })),
    knowsLanguage: ["fr", "en"],
    priceRange: "$$",
    paymentAccepted: "Cash, Mobile Money, Bank transfer",
    currenciesAccepted: "USD, CDF",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: siteConfig.social.map((s) => s.url),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
