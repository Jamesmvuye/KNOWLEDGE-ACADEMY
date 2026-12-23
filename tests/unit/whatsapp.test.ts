import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

describe("buildWhatsAppUrl", () => {
  it("construit un lien wa.me sans le + ni les espaces", () => {
    expect(buildWhatsAppUrl("+243989342097")).toBe("https://wa.me/243989342097");
  });

  it("encode le message prérempli (accents, guillemets, espaces)", () => {
    const url = buildWhatsAppUrl("+243989342097", "Bonjour, page « Formations » ?");
    expect(url.startsWith("https://wa.me/243989342097?text=")).toBe(true);
    expect(decodeURIComponent(url.split("?text=")[1])).toBe("Bonjour, page « Formations » ?");
  });
});
