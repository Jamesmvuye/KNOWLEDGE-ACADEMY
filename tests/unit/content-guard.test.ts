import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Règles métier (PROJET.md) vérifiées sur tous les textes publics :
 * - aucune mention de certificat, d'attestation ou de diplôme délivré ;
 * - aucune page ni texte de recrutement de formateurs ;
 * - aucun paiement en ligne.
 */
const FORBIDDEN = [
  { rule: "certificat / attestation", pattern: /certifi|attestation|dipl[oô]m/i },
  {
    rule: "recrutement de formateurs",
    pattern: /recrut|devenir formateur|become a trainer|join our trainers|we.?re hiring/i,
  },
  {
    rule: "paiement en ligne",
    pattern: /payer en ligne|paiement par carte|pay online|card payment|stripe|paypal/i,
  },
];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

const SOURCES = [
  "messages/fr.json",
  "messages/en.json",
  ...files("src/data"),
  ...files("src/app").filter((f) => /\.(tsx?|json)$/.test(f)),
  ...files("src/components").filter((f) => /\.tsx?$/.test(f)),
];

describe("contenus publics", () => {
  for (const { rule, pattern } of FORBIDDEN) {
    it(`ne contiennent rien sur : ${rule}`, () => {
      const hits = SOURCES.flatMap((file) =>
        readFileSync(file, "utf8")
          .split("\n")
          .map((line, i) => ({ file, line: i + 1, text: line.trim() }))
          .filter(({ text }) => pattern.test(text))
          // Les commentaires qui rappellent la règle elle-même sont autorisés.
          .filter(({ text }) => !/^(\/\/|\*|\/\*)/.test(text)),
      );
      expect(hits).toEqual([]);
    });
  }

  it("annoncent le paiement directement auprès de l'agence", () => {
    const fr = readFileSync("messages/fr.json", "utf8");
    expect(fr).toContain("Comment payer ?");
    expect(fr).toContain("directement auprès de l'agence");
  });
});
