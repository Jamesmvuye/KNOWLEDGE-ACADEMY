/**
 * Adresses (slugs) des domaines et des formations, en FR et en EN.
 * Fichier volontairement séparé et minuscule : le sélecteur de langue en a besoin
 * dans le navigateur, sans charger tout le catalogue.
 */

export const DOMAIN_SLUGS = {
  languages: { fr: "langues", en: "languages" },
  office: { fr: "bureautique", en: "office-software" },
  data: { fr: "analyse-de-donnees", en: "data-analysis" },
} as const;

export const COURSE_SLUGS = {
  english: { fr: "anglais", en: "english" },
  spanish: { fr: "espagnol", en: "spanish" },
  german: { fr: "allemand", en: "german" },
  chinese: { fr: "chinois-mandarin", en: "mandarin-chinese" },

  "computer-basics": { fr: "initiation-ordinateur", en: "computer-basics" },
  windows: { fr: "windows", en: "windows" },
  "internet-email": { fr: "internet-et-messagerie", en: "internet-and-email" },
  word: { fr: "word", en: "word" },
  "excel-basics": { fr: "excel-base", en: "excel-basics" },
  "excel-intermediate": { fr: "excel-intermediaire", en: "excel-intermediate" },
  "excel-advanced": { fr: "excel-avance", en: "excel-advanced" },
  powerpoint: { fr: "powerpoint", en: "powerpoint" },
  outlook: { fr: "outlook", en: "outlook" },
  "google-workspace": { fr: "google-workspace", en: "google-workspace" },

  "excel-data": { fr: "excel-analyse-de-donnees", en: "excel-data-analysis" },
  "power-bi": { fr: "power-bi", en: "power-bi" },
  tableau: { fr: "tableau", en: "tableau" },
  spss: { fr: "spss", en: "spss" },
  stata: { fr: "stata", en: "stata" },
  r: { fr: "r-rstudio", en: "r-rstudio" },
  python: { fr: "python-analyse-de-donnees", en: "python-data-analysis" },
  "epi-info": { fr: "epi-info", en: "epi-info" },
  kobotoolbox: { fr: "kobotoolbox", en: "kobotoolbox" },
  odk: { fr: "odk-open-data-kit", en: "odk-open-data-kit" },
  qgis: { fr: "qgis", en: "qgis" },
} as const;

export type CourseId = keyof typeof COURSE_SLUGS;

/** Adresses des tests de niveau (src/data/placement). */
export const TEST_SLUGS = {
  english: { fr: "anglais", en: "english" },
  spanish: { fr: "espagnol", en: "spanish" },
  german: { fr: "allemand", en: "german" },
  chinese: { fr: "chinois", en: "chinese" },
  office: { fr: "bureautique", en: "office-software" },
  data: { fr: "analyse-de-donnees", en: "data-analysis" },
} as const;

/** Traduit un slug d'une langue vers l'autre (domaine ou formation). */
export function translateSlug(
  kind: "domain" | "course" | "test",
  slug: string,
  from: "fr" | "en",
  to: "fr" | "en",
): string | undefined {
  const table: Record<string, { fr: string; en: string }> =
    kind === "domain" ? DOMAIN_SLUGS : kind === "test" ? TEST_SLUGS : COURSE_SLUGS;
  return Object.values(table).find((s) => s[from] === slug)?.[to];
}
