import type { MetadataRoute } from "next";
import { COURSES, DOMAINS } from "@/data/formations";
import { PLACEMENT_TESTS } from "@/data/placement";
import { DOMAIN_SLUGS } from "@/data/slugs";
import { routing } from "@/i18n/routing";
import {
  type HrefByLocale,
  absoluteUrl,
  languageAlternates,
  localizedPath,
  sameHref,
} from "@/lib/seo";

const STATIC_PAGES = [
  { href: "/", priority: 1 },
  { href: "/courses", priority: 0.9 },
  { href: "/companies", priority: 0.8 },
  { href: "/students", priority: 0.8 },
  { href: "/placement-test", priority: 0.7 },
  { href: "/contact", priority: 0.7 },
  { href: "/faq", priority: 0.6 },
  { href: "/about", priority: 0.5 },
  { href: "/book", priority: 0.6 },
  { href: "/legal", priority: 0.2 },
  { href: "/privacy", priority: 0.2 },
] as const;

/** Toutes les pages publiques, dans les deux langues, avec leurs équivalents. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: { hrefs: HrefByLocale; priority: number }[] = [
    ...STATIC_PAGES.map((p) => ({ hrefs: sameHref(p.href), priority: p.priority })),
    ...DOMAINS.map((d) => ({
      hrefs: {
        fr: { pathname: "/courses/[domain]", params: { domain: d.slug.fr } },
        en: { pathname: "/courses/[domain]", params: { domain: d.slug.en } },
      } as HrefByLocale,
      priority: 0.8,
    })),
    ...COURSES.map((c) => ({
      hrefs: {
        fr: {
          pathname: "/courses/[domain]/[course]",
          params: { domain: DOMAIN_SLUGS[c.domain].fr, course: c.slug.fr },
        },
        en: {
          pathname: "/courses/[domain]/[course]",
          params: { domain: DOMAIN_SLUGS[c.domain].en, course: c.slug.en },
        },
      } as HrefByLocale,
      priority: 0.7,
    })),
    ...PLACEMENT_TESTS.map((t) => ({
      hrefs: {
        fr: { pathname: "/placement-test/[test]", params: { test: t.slug.fr } },
        en: { pathname: "/placement-test/[test]", params: { test: t.slug.en } },
      } as HrefByLocale,
      priority: 0.6,
    })),
  ];

  return entries.flatMap(({ hrefs, priority }) => {
    const languages = languageAlternates(hrefs);
    return routing.locales.map((locale) => ({
      url: absoluteUrl(localizedPath(hrefs[locale], locale)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: locale === routing.defaultLocale ? priority : Math.round(priority * 9) / 10,
      alternates: { languages },
    }));
  });
}
