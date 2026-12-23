import type { Course } from "@/data/types";

type Translate = (key: string) => string;

/** Libellé lisible d'un niveau : les codes CECRL (A1…C2) restent tels quels. */
export function levelLabel(course: Course, level: string, t: Translate): string {
  return course.levelScale === "cefr" ? level : t(`Labels.level.${level}`);
}

/** « A1 – C2 » ou « Débutant – Avancé ». */
export function levelRange(course: Course, t: Translate): string {
  const first = course.levels[0];
  const last = course.levels[course.levels.length - 1];
  if (!first) return "";
  return first === last
    ? levelLabel(course, first, t)
    : `${levelLabel(course, first, t)} – ${levelLabel(course, last, t)}`;
}

export const DOMAIN_BADGE = {
  languages: "domain-languages",
  office: "domain-office",
  data: "domain-data",
} as const;
