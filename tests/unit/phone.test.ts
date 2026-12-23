import { describe, expect, it } from "vitest";
import { formatDrcPhone, normalizeDrcPhone, toTelHref } from "@/lib/phone";

describe("normalizeDrcPhone", () => {
  it.each([
    ["+243 989 342 097"],
    ["+243989342097"],
    ["00243989342097"],
    ["243989342097"],
    ["0989342097"],
    ["989342097"],
    ["0989-342-097"],
    ["(+243) 989.342.097"],
  ])("normalise %s en +243989342097", (input) => {
    expect(normalizeDrcPhone(input)).toBe("+243989342097");
  });

  it("accepte les numéros commençant par 8 (ex. Vodacom 81, Orange 84)", () => {
    expect(normalizeDrcPhone("0812345678")).toBe("+243812345678");
  });

  it.each([[""], ["12345"], ["0123456789"], ["+33612345678"], ["+2439893420971"]])(
    "refuse %s",
    (input) => {
      expect(normalizeDrcPhone(input)).toBeNull();
    },
  );
});

describe("formatDrcPhone / toTelHref", () => {
  it("affiche le numéro par groupes de trois chiffres", () => {
    expect(formatDrcPhone("+243989342097")).toBe("+243 989 342 097");
  });

  it("construit un lien d'appel", () => {
    expect(toTelHref("+243989342097")).toBe("tel:+243989342097");
  });
});
