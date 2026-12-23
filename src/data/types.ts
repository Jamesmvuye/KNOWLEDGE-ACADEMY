/**
 * Types du catalogue statique (Phase 2).
 * Ils suivent le schéma prévu en base (PROJET.md §6.3) pour faciliter le passage
 * à Supabase en Phase 3 : chaque texte traduisible existe en FR et en EN.
 */

export type Locale = "fr" | "en";
export type Localized = Record<Locale, string>;

/** Raccourci d'écriture : l("texte FR", "texte EN"). */
export const l = (fr: string, en: string): Localized => ({ fr, en });

export type DomainId = "languages" | "office" | "data";
export type Mode = "home" | "office" | "online";
export type Format = "individual" | "group";
export type Audience = "pupils" | "students" | "professionals" | "companies";
/** Niveau général, utilisé pour le filtre du catalogue. */
export type Tier = "beginner" | "intermediate" | "advanced";
export type LevelScale = "cefr" | "chinese" | "progressive";
export type FormulaId = "general" | "professional" | "conversation" | "school_support";
export type DurationBucket = "short" | "medium" | "long";

export type Domain = {
  id: DomainId;
  slug: Localized;
  name: Localized;
  description: Localized;
  seoTitle: Localized;
};

export type CourseModule = {
  title: Localized;
  hours: number;
  content: Localized;
};

export type CourseFaq = { question: Localized; answer: Localized };

export type Course = {
  id: string;
  domain: DomainId;
  slug: Localized;
  title: Localized;
  /** Titre pour Google, ex. « Cours d'anglais à Lubumbashi ». */
  seoTitle: Localized;
  summary: Localized;
  description: Localized;
  objectives: Localized[];
  modules: CourseModule[];
  prerequisites: Localized;
  /** Durée indicative en heures (pour une langue : durée d'un niveau). */
  durationHours: number;
  durationNote?: Localized;
  levelScale: LevelScale;
  /** Niveaux couverts (codes : A1…C2, beginner…, ou basic/intermediate/advanced). */
  levels: string[];
  tiers: Tier[];
  formulas?: FormulaId[];
  modes: Mode[];
  formats: Format[];
  audiences: Audience[];
  /**
   * Tarif indicatif en USD. null = « sur devis » tant que la grille de prix
   * n'est pas fournie (décision D2.2).
   */
  priceFromUsd: number | null;
  faq: CourseFaq[];
  keywords: Record<Locale, string[]>;
};
