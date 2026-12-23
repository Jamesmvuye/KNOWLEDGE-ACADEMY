import { describe, expect, it } from "vitest";
import {
  COURSES,
  DOMAINS,
  durationBucket,
  filterCourses,
  getCourseBySlug,
  normalizeText,
} from "@/data/formations";
import { COURSE_SLUGS, DOMAIN_SLUGS, translateSlug } from "@/data/slugs";

describe("catalogue", () => {
  it("contient les 25 formations prévues (4 langues, 10 bureautique, 11 analyse)", () => {
    expect(COURSES).toHaveLength(25);
    expect(COURSES.filter((c) => c.domain === "languages")).toHaveLength(4);
    expect(COURSES.filter((c) => c.domain === "office")).toHaveLength(10);
    expect(COURSES.filter((c) => c.domain === "data")).toHaveLength(11);
    expect(DOMAINS).toHaveLength(3);
  });

  it("a des identifiants et des adresses uniques dans chaque langue", () => {
    for (const locale of ["fr", "en"] as const) {
      const slugs = COURSES.map((c) => c.slug[locale]);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
    expect(new Set(COURSES.map((c) => c.id)).size).toBe(COURSES.length);
    expect(Object.keys(COURSE_SLUGS)).toHaveLength(COURSES.length);
  });

  it("a un contenu complet en FR et en EN pour chaque formation", () => {
    for (const c of COURSES) {
      for (const text of [c.title, c.seoTitle, c.summary, c.description, c.prerequisites]) {
        expect(text.fr.length, `${c.id} FR`).toBeGreaterThan(0);
        expect(text.en.length, `${c.id} EN`).toBeGreaterThan(0);
      }
      expect(c.objectives.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.modules.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.faq.length, c.id).toBeGreaterThanOrEqual(1);
    }
  });

  it("a des modules dont le total d'heures correspond à la durée (hors langues)", () => {
    for (const c of COURSES.filter((x) => x.domain !== "languages")) {
      const total = c.modules.reduce((sum, m) => sum + m.hours, 0);
      expect(total, c.id).toBe(c.durationHours);
    }
  });

  it("affiche « sur devis » tant que la grille de prix n'est pas fournie (D2.2)", () => {
    expect(COURSES.every((c) => c.priceFromUsd === null)).toBe(true);
  });
});

describe("recherche et filtres", () => {
  it("ignore les accents et la casse", () => {
    expect(normalizeText("Équipe ÉLÈVES")).toBe("equipe eleves");
    expect(filterCourses({ q: "geographique" }, "fr").map((c) => c.id)).toContain("qgis");
  });

  it("filtre par domaine, format, public et durée", () => {
    expect(filterCourses({ domain: "languages" }, "fr")).toHaveLength(4);
    expect(filterCourses({ format: "group" }, "fr").length).toBe(25);
    expect(filterCourses({ audience: "pupils", domain: "data" }, "fr")).toHaveLength(0);
    expect(
      filterCourses({ duration: "short", domain: "office" }, "fr").every(
        (c) => c.durationHours <= 12,
      ),
    ).toBe(true);
  });

  it("trouve une formation par son adresse dans chaque langue", () => {
    expect(getCourseBySlug("anglais", "fr")?.id).toBe("english");
    expect(getCourseBySlug("english", "en")?.id).toBe("english");
    expect(getCourseBySlug("anglais", "en")).toBeUndefined();
  });

  it("classe les durées en tranches", () => {
    expect(durationBucket(8)).toBe("short");
    expect(durationBucket(24)).toBe("medium");
    expect(durationBucket(40)).toBe("long");
  });

  it("traduit les adresses d'une langue à l'autre", () => {
    expect(translateSlug("domain", DOMAIN_SLUGS.data.fr, "fr", "en")).toBe("data-analysis");
    expect(translateSlug("course", "chinois-mandarin", "fr", "en")).toBe("mandarin-chinese");
  });
});
