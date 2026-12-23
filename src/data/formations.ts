/**
 * Catalogue statique de Knowledge Academy (Phase 2).
 * Source unique des formations jusqu'à la Phase 3, où il servira à remplir la base
 * (supabase/seed.sql). Ne pas importer ce fichier dans un composant "use client" :
 * il est volumineux et doit rester côté serveur.
 */
import { DATA_COURSES } from "./formations/analyse";
import { OFFICE_COURSES } from "./formations/bureautique";
import { LANGUAGE_COURSES } from "./formations/langues";
import { DOMAIN_SLUGS } from "./slugs";
import {
  type Audience,
  type Course,
  type Domain,
  type DomainId,
  type DurationBucket,
  type Locale,
  type Tier,
  l,
} from "./types";

export * from "./types";

export const DOMAINS: Domain[] = [
  {
    id: "languages",
    slug: DOMAIN_SLUGS.languages,
    name: l("Langues", "Languages"),
    description: l(
      "Anglais, espagnol, allemand et chinois (mandarin), du niveau débutant au niveau avancé : langue générale, professionnelle, conversation ou soutien scolaire.",
      "English, Spanish, German and Mandarin Chinese, from beginner to advanced: general, business, conversation or school support.",
    ),
    seoTitle: l("Cours de langues à Lubumbashi", "Language lessons in Lubumbashi"),
  },
  {
    id: "office",
    slug: DOMAIN_SLUGS.office,
    name: l("Bureautique", "Office software"),
    description: l(
      "De la première prise en main de l'ordinateur à Excel avancé : Windows, Internet, Word, Excel, PowerPoint, Outlook et Google Workspace.",
      "From your first steps on a computer to advanced Excel: Windows, internet, Word, Excel, PowerPoint, Outlook and Google Workspace.",
    ),
    seoTitle: l("Formations en bureautique à Lubumbashi", "Office software training in Lubumbashi"),
  },
  {
    id: "data",
    slug: DOMAIN_SLUGS.data,
    name: l("Analyse de données", "Data analysis"),
    description: l(
      "Les logiciels d'analyse, de collecte et de cartographie utilisés par les entreprises, les ONG et les chercheurs : Excel, Power BI, Tableau, SPSS, Stata, R, Python, Epi Info, KoboToolbox, ODK et QGIS.",
      "The analysis, data collection and mapping tools used by companies, NGOs and researchers: Excel, Power BI, Tableau, SPSS, Stata, R, Python, Epi Info, KoboToolbox, ODK and QGIS.",
    ),
    seoTitle: l(
      "Formations en analyse de données à Lubumbashi",
      "Data analysis training in Lubumbashi",
    ),
  },
];

export const COURSES: Course[] = [...LANGUAGE_COURSES, ...OFFICE_COURSES, ...DATA_COURSES];

export function getDomain(id: DomainId): Domain {
  return DOMAINS.find((d) => d.id === id)!;
}

export function getDomainBySlug(slug: string, locale: Locale): Domain | undefined {
  return DOMAINS.find((d) => d.slug[locale] === slug);
}

export function getCourse(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}

export function getCourseBySlug(slug: string, locale: Locale): Course | undefined {
  return COURSES.find((c) => c.slug[locale] === slug);
}

export function getCoursesByDomain(domain: DomainId): Course[] {
  return COURSES.filter((c) => c.domain === domain);
}

/** Tranches de durée du filtre : ≤ 12 h, 13 à 30 h, plus de 30 h. */
export function durationBucket(hours: number): DurationBucket {
  if (hours <= 12) return "short";
  if (hours <= 30) return "medium";
  return "long";
}

/** Minuscules sans accents, pour une recherche tolérante (« reseau » trouve « réseau »). */
export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export type CourseFilters = {
  domain?: DomainId;
  tier?: Tier;
  /** Lieu (home, office, online) ou « group ». */
  format?: "home" | "office" | "online" | "group";
  audience?: Audience;
  duration?: DurationBucket;
  q?: string;
};

export function filterCourses(filters: CourseFilters, locale: Locale): Course[] {
  const query = filters.q ? normalizeText(filters.q) : "";
  return COURSES.filter((c) => {
    if (filters.domain && c.domain !== filters.domain) return false;
    if (filters.tier && !c.tiers.includes(filters.tier)) return false;
    if (filters.format) {
      const ok =
        filters.format === "group" ? c.formats.includes("group") : c.modes.includes(filters.format);
      if (!ok) return false;
    }
    if (filters.audience && !c.audiences.includes(filters.audience)) return false;
    if (filters.duration && durationBucket(c.durationHours) !== filters.duration) return false;
    if (query) {
      const haystack = normalizeText(
        [c.title[locale], c.summary[locale], ...c.keywords[locale], c.title.fr, c.title.en].join(
          " ",
        ),
      );
      if (!query.split(/\s+/).every((word) => haystack.includes(word))) return false;
    }
    return true;
  });
}

/** Formations du même domaine, pour la rubrique « Vous aimerez aussi ». */
export function relatedCourses(course: Course, count = 3): Course[] {
  return COURSES.filter((c) => c.domain === course.domain && c.id !== course.id).slice(0, count);
}
