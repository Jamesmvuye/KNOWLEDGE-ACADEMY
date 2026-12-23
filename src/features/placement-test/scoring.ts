/**
 * Correction automatique des tests de niveau.
 * - Langues : les questions sont groupées par niveau, du plus facile au plus difficile.
 *   Un niveau est validé avec au moins 60 % de bonnes réponses. Le test s'arrête au
 *   premier niveau non validé (arrêt anticipé).
 * - Bureautique / analyse : auto-évaluation (0 à 3) + questions pratiques.
 */
import type {
  LanguageTest,
  PlacementTest,
  Profile,
  QuizQuestion,
  SkillsTest,
} from "@/data/placement/types";

export type Answers = Record<string, number>;
export type Block = { level: string; questions: QuizQuestion[] };

export const PASS_RATE = 0.6;

export function passMark(count: number): number {
  return Math.ceil(count * PASS_RATE);
}

/** Profils proposés pour un test (adulte toujours en premier). */
export function profilesOf(test: LanguageTest): Profile[] {
  return (["adult", "primary", "secondary"] as const).filter((p) => test.plans[p]);
}

export function blocksFor(test: LanguageTest, profile: Profile): Block[] {
  const plan = test.plans[profile] ?? test.plans.adult ?? [];
  return plan.map(([level, count]) => ({
    level,
    questions: test.bank[level].slice(0, count),
  }));
}

export function maxQuestions(blocks: Block[]): number {
  return blocks.reduce((n, b) => n + b.questions.length, 0);
}

export type BlockScore = {
  level: string;
  correct: number;
  answered: number;
  total: number;
  complete: boolean;
  passed: boolean;
};

export function blockScore(block: Block, answers: Answers): BlockScore {
  let correct = 0;
  let answered = 0;
  for (const q of block.questions) {
    if (q.id in answers) {
      answered++;
      if (answers[q.id] === q.answer) correct++;
    }
  }
  const total = block.questions.length;
  const complete = answered === total;
  return {
    level: block.level,
    correct,
    answered,
    total,
    complete,
    passed: complete && correct >= passMark(total),
  };
}

/** Prochaine question à poser, ou null quand le test est terminé. */
export function nextQuestion(blocks: Block[], answers: Answers): QuizQuestion | null {
  for (const block of blocks) {
    const score = blockScore(block, answers);
    if (!score.complete) return block.questions.find((q) => !(q.id in answers)) ?? null;
    if (!score.passed) return null;
  }
  return null;
}

/** Nombre de questions déjà posées (pour la barre de progression). */
export function answeredCount(blocks: Block[], answers: Answers): number {
  return blocks.reduce((n, b) => n + blockScore(b, answers).answered, 0);
}

export type LanguageResult = {
  /** Dernier niveau validé ; null = aucun niveau validé (grand débutant). */
  reached: string | null;
  /** Niveau de la formation conseillé pour commencer. */
  start: string;
  /** Le profil ne permet pas d'aller plus haut (ex. C2, ou A2 au primaire). */
  capped: boolean;
  correct: number;
  asked: number;
  perLevel: BlockScore[];
};

export function languageResult(
  test: LanguageTest,
  blocks: Block[],
  answers: Answers,
): LanguageResult {
  const perLevel = blocks.map((b) => blockScore(b, answers));
  let reached: string | null = null;
  for (const s of perLevel) {
    if (s.passed) reached = s.level;
    else break;
  }
  const lastLevel = blocks[blocks.length - 1]?.level;
  const capped = reached !== null && reached === lastLevel;
  const start =
    reached === null
      ? test.levels[0]
      : capped
        ? reached
        : test.levels[test.levels.indexOf(reached) + 1];
  return {
    reached,
    start,
    capped,
    correct: perLevel.reduce((n, s) => n + s.correct, 0),
    asked: perLevel.reduce((n, s) => n + s.answered, 0),
    perLevel,
  };
}

export type SkillsInput = {
  courseId: string;
  /** Fréquence d'utilisation de l'ordinateur, 0 à 3. */
  comfort: number;
  /** Niveau ressenti sur la formation choisie, 0 à 3. */
  self: number;
  answers: Answers;
};

export type SkillsResult = {
  correct: number;
  total: number;
  score: number;
  max: number;
  tier: "beginner" | "intermediate" | "advanced";
  /** Formation conseillée (peut différer du choix : Excel base / intermédiaire / avancé). */
  recommended: string;
  /** Conseiller d'abord l'initiation à l'ordinateur. */
  basicsFirst: boolean;
};

const EXCEL_BY_TIER = {
  beginner: "excel-basics",
  intermediate: "excel-intermediate",
  advanced: "excel-advanced",
} as const;

export const SELF_MAX = 3;

export function skillsResult(test: SkillsTest, input: SkillsInput): SkillsResult {
  const correct = test.practical.filter((q) => input.answers[q.id] === q.answer).length;
  const total = test.practical.length;
  const score = correct + input.self;
  const max = total + SELF_MAX;
  const ratio = score / max;
  const tier = ratio < 0.45 ? "beginner" : ratio < 0.8 ? "intermediate" : "advanced";
  const recommended =
    input.courseId.startsWith("excel-") && test.domain === "office"
      ? EXCEL_BY_TIER[tier]
      : input.courseId;
  return {
    correct,
    total,
    score,
    max,
    tier,
    recommended,
    basicsFirst: input.comfort === 0 && recommended !== "computer-basics",
  };
}

/** Nombre maximal de questions, pour l'annonce « 30 questions au maximum ». */
export function testLength(test: PlacementTest): number {
  return test.kind === "language"
    ? maxQuestions(blocksFor(test, "adult"))
    : test.practical.length + 2; // + fréquence d'utilisation et niveau ressenti
}
