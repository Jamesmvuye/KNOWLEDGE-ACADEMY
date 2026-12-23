import type { Locale } from "../types";
import { CHINESE_TEST, DATA_TEST, OFFICE_TEST } from "./chinois-et-competences";
import { LANGUAGE_TESTS } from "./langues";
import type { PlacementTest, TestId } from "./types";

export * from "./types";

export const PLACEMENT_TESTS: PlacementTest[] = [
  ...LANGUAGE_TESTS,
  CHINESE_TEST,
  OFFICE_TEST,
  DATA_TEST,
];

export function getTest(id: TestId): PlacementTest {
  return PLACEMENT_TESTS.find((t) => t.id === id)!;
}

export function getTestBySlug(slug: string, locale: Locale): PlacementTest | undefined {
  return PLACEMENT_TESTS.find((t) => t.slug[locale] === slug);
}
