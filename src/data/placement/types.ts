/**
 * Tests de niveau (version autonome, décision DT.1) : questions, plans par profil
 * et règles de correction. La correction est faite automatiquement dans le navigateur
 * (src/features/placement-test/scoring.ts) ; en Phase 4, elle passera côté serveur.
 */
import type { Locale, Localized } from "../types";

/** Texte simple (ex. une phrase en anglais) ou texte traduit FR / EN. */
export type Text = string | Localized;

export function txt(text: Text, locale: Locale): string {
  return typeof text === "string" ? text : text[locale];
}

export type QuizQuestion = {
  id: string;
  prompt: Text;
  choices: Text[];
  /** Index de la bonne réponse dans `choices`. */
  answer: number;
};

export type Profile = "adult" | "primary" | "secondary";
export type TestId = "english" | "spanish" | "german" | "chinese" | "office" | "data";

type BaseTest = {
  id: TestId;
  slug: Localized;
  name: Localized;
  seoTitle: Localized;
  description: Localized;
};

export type LanguageTest = BaseTest & {
  kind: "language";
  courseId: string;
  scale: "cefr" | "chinese";
  /** Niveaux de la formation, du plus facile au plus difficile. */
  levels: string[];
  /** Pour chaque profil : niveaux testés et nombre de questions par niveau. */
  plans: Partial<Record<Profile, [level: string, count: number][]>>;
  bank: Record<string, QuizQuestion[]>;
};

export type SkillsTest = BaseTest & {
  kind: "skills";
  domain: "office" | "data";
  practical: QuizQuestion[];
};

export type PlacementTest = LanguageTest | SkillsTest;

/** Code court et stable, pour mélanger les réponses toujours de la même façon. */
function hash(id: string): number {
  let h = 7;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 100_003;
  return h;
}

/**
 * Crée une question. On écrit toujours la bonne réponse en premier :
 * l'ordre des réponses est ensuite décalé de façon fixe selon l'identifiant.
 */
export function question(id: string, prompt: Text, choices: Text[]): QuizQuestion {
  const n = choices.length;
  const shift = hash(id) % n;
  return {
    id,
    prompt,
    choices: choices.map((_, i) => choices[(i + shift) % n]),
    answer: (n - shift) % n,
  };
}

/** Une série de questions d'un même niveau : [énoncé, bonne réponse, autres réponses…]. */
export function levelBank(prefix: string, level: string, rows: Text[][]): QuizQuestion[] {
  return rows.map(([prompt, ...choices], i) =>
    question(`${prefix}-${level}-${String(i + 1).padStart(2, "0")}`, prompt, choices),
  );
}
