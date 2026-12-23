import { describe, expect, it } from "vitest";
import { COURSES } from "@/data/formations";
import { PLACEMENT_TESTS, getTest, question } from "@/data/placement";
import type { LanguageTest, SkillsTest } from "@/data/placement";
import { TEST_SLUGS } from "@/data/slugs";
import {
  type Answers,
  blocksFor,
  languageResult,
  maxQuestions,
  nextQuestion,
  passMark,
  profilesOf,
  skillsResult,
} from "@/features/placement-test/scoring";

const english = getTest("english") as LanguageTest;
const chinese = getTest("chinese") as LanguageTest;
const office = getTest("office") as SkillsTest;
const data = getTest("data") as SkillsTest;

/** Répond à toutes les questions posées, juste ou faux selon le niveau. */
function play(
  test: LanguageTest,
  profile: "adult" | "primary" | "secondary",
  good: (level: string) => boolean,
) {
  const blocks = blocksFor(test, profile);
  const answers: Answers = {};
  for (let q = nextQuestion(blocks, answers); q; q = nextQuestion(blocks, answers)) {
    const level = blocks.find((b) => b.questions.includes(q!))!.level;
    answers[q.id] = good(level) ? q.answer : (q.answer + 1) % q.choices.length;
  }
  return { blocks, answers, result: languageResult(test, blocks, answers) };
}

describe("banques de questions", () => {
  const all = PLACEMENT_TESTS.flatMap((t) =>
    t.kind === "language" ? Object.values(t.bank).flat() : t.practical,
  );

  it("ont des identifiants uniques et des réponses valides", () => {
    expect(new Set(all.map((q) => q.id)).size).toBe(all.length);
    for (const q of all) {
      expect(q.choices.length, q.id).toBeGreaterThanOrEqual(3);
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answer, q.id).toBeLessThan(q.choices.length);
      const labels = q.choices.map((c) => JSON.stringify(c));
      expect(new Set(labels).size, `${q.id} : réponses en double`).toBe(labels.length);
    }
  });

  it("contiennent assez de questions pour chaque profil", () => {
    for (const t of PLACEMENT_TESTS) {
      if (t.kind !== "language") continue;
      for (const [, plan] of Object.entries(t.plans)) {
        for (const [level, count] of plan!) {
          expect(t.bank[level]?.length ?? 0, `${t.id} ${level}`).toBeGreaterThanOrEqual(count);
        }
      }
    }
  });

  it("annoncent 30 questions (adultes), 20 (élèves) et 24 (chinois)", () => {
    expect(maxQuestions(blocksFor(english, "adult"))).toBe(30);
    expect(maxQuestions(blocksFor(english, "primary"))).toBe(20);
    expect(maxQuestions(blocksFor(english, "secondary"))).toBe(20);
    expect(maxQuestions(blocksFor(chinese, "adult"))).toBe(24);
    expect(profilesOf(english)).toEqual(["adult", "primary", "secondary"]);
    expect(profilesOf(chinese)).toEqual(["adult"]);
  });

  it("mettent la bonne réponse à des places variées", () => {
    const positions = new Set(all.map((q) => q.answer));
    expect(positions.size).toBeGreaterThanOrEqual(3);
  });

  it("gardent la bonne réponse quand l'ordre est mélangé", () => {
    const q = question("demo-1", "2 + 2 ?", ["4", "3", "5", "22"]);
    expect(q.choices[q.answer]).toBe("4");
  });

  it("utilisent les mêmes adresses que src/data/slugs.ts", () => {
    for (const t of PLACEMENT_TESTS) expect(t.slug).toEqual(TEST_SLUGS[t.id]);
  });

  it("recommandent des formations qui existent", () => {
    const ids = new Set(COURSES.map((c) => c.id));
    for (const t of PLACEMENT_TESTS)
      if (t.kind === "language") expect(ids.has(t.courseId)).toBe(true);
    for (const id of ["excel-basics", "excel-intermediate", "excel-advanced", "computer-basics"]) {
      expect(ids.has(id)).toBe(true);
    }
  });
});

describe("correction automatique des langues", () => {
  it("valide un niveau à partir de 60 %", () => {
    expect(passMark(5)).toBe(3);
    expect(passMark(10)).toBe(6);
    expect(passMark(8)).toBe(5);
  });

  it("tout juste (adulte) → C2, plafond atteint", () => {
    const { result } = play(english, "adult", () => true);
    expect(result.reached).toBe("C2");
    expect(result.start).toBe("C2");
    expect(result.capped).toBe(true);
    expect(result.asked).toBe(30);
    expect(result.correct).toBe(30);
  });

  it("tout faux → grand débutant, arrêt après le premier niveau", () => {
    const { result } = play(english, "adult", () => false);
    expect(result.reached).toBeNull();
    expect(result.start).toBe("A1");
    expect(result.asked).toBe(5);
  });

  it("A1 et A2 réussis, B1 raté → niveau A2, formation conseillée B1, test arrêté", () => {
    const { result } = play(english, "adult", (lv) => lv === "A1" || lv === "A2");
    expect(result.reached).toBe("A2");
    expect(result.start).toBe("B1");
    expect(result.asked).toBe(15);
    expect(result.perLevel.find((s) => s.level === "C1")?.answered).toBe(0);
  });

  it("élève du primaire : plafond A2", () => {
    const { result } = play(english, "primary", () => true);
    expect(result.reached).toBe("A2");
    expect(result.start).toBe("A2");
    expect(result.capped).toBe(true);
    expect(result.asked).toBe(20);
  });

  it("chinois : débutant réussi → intermédiaire conseillé", () => {
    const { result } = play(chinese, "adult", (lv) => lv === "beginner");
    expect(result.reached).toBe("beginner");
    expect(result.start).toBe("intermediate");
  });

  it("3 bonnes réponses sur 5 suffisent, 2 ne suffisent pas", () => {
    const blocks = blocksFor(english, "adult");
    const a1 = blocks[0].questions;
    const answers = (good: number): Answers =>
      Object.fromEntries(
        a1.map((q, i) => [q.id, i < good ? q.answer : (q.answer + 1) % q.choices.length]),
      );
    expect(languageResult(english, blocks, answers(3)).reached).toBe("A1");
    expect(languageResult(english, blocks, answers(2)).reached).toBeNull();
    expect(nextQuestion(blocks, answers(2))).toBeNull();
  });
});

describe("correction automatique bureautique / analyse", () => {
  const all = (test: SkillsTest, good: number): Answers =>
    Object.fromEntries(
      test.practical.map((q, i) => [q.id, i < good ? q.answer : (q.answer + 1) % q.choices.length]),
    );

  it("Excel : le niveau choisit entre base, intermédiaire et avancé", () => {
    const run = (good: number, self: number) =>
      skillsResult(office, {
        courseId: "excel-intermediate",
        comfort: 3,
        self,
        answers: all(office, good),
      });
    expect(run(0, 0).recommended).toBe("excel-basics");
    expect(run(3, 1).recommended).toBe("excel-intermediate");
    expect(run(5, 3).recommended).toBe("excel-advanced");
    expect(run(5, 3).score).toBe(8);
    expect(run(5, 3).max).toBe(8);
  });

  it("autre formation : conservée, et initiation conseillée si l'ordinateur est nouveau", () => {
    const r = skillsResult(office, {
      courseId: "word",
      comfort: 0,
      self: 0,
      answers: all(office, 1),
    });
    expect(r.recommended).toBe("word");
    expect(r.tier).toBe("beginner");
    expect(r.basicsFirst).toBe(true);
  });

  it("analyse de données : niveau calculé, formation choisie conservée", () => {
    const r = skillsResult(data, { courseId: "spss", comfort: 3, self: 2, answers: all(data, 4) });
    expect(r.correct).toBe(4);
    expect(r.tier).toBe("intermediate");
    expect(r.recommended).toBe("spss");
    expect(r.basicsFirst).toBe(false);
  });
});
