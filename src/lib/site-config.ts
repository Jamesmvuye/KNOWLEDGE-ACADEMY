import { formatDrcPhone, normalizeDrcPhone, toTelHref } from "./phone";

/**
 * Coordonnées et informations générales du site : source unique.
 * Phase 1 : lues dans les variables d'environnement, avec des valeurs par défaut.
 * Phase 7 : elles seront lues en base (paramètres modifiables par l'admin).
 */

const DEFAULT_PHONE = "+243989342097";
const DEFAULT_EMAIL = "teachingdep@gmail.com";

const phone = normalizeDrcPhone(process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "") ?? DEFAULT_PHONE;
const whatsapp = normalizeDrcPhone(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "") ?? phone;

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

const socialCandidates = [
  { key: "facebook", label: "Facebook", url: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK },
  { key: "instagram", label: "Instagram", url: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM },
  { key: "linkedin", label: "LinkedIn", url: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN },
  { key: "tiktok", label: "TikTok", url: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK },
  { key: "youtube", label: "YouTube", url: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE },
] as const;

export const siteConfig = {
  name: "Knowledge Academy",
  url: resolveSiteUrl(),
  phone,
  phoneDisplay: formatDrcPhone(phone),
  phoneHref: toTelHref(phone),
  whatsapp,
  /** E-mail public : NEXT_PUBLIC_CONTACT_EMAIL, sinon l'adresse de l'agence. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || DEFAULT_EMAIL,
  city: "Lubumbashi",
  region: "Haut-Katanga",
  country: "RDC",
  communes: ["Lubumbashi", "Kampemba", "Kamalondo", "Kenya", "Katuba", "Rwashi", "Annexe"],
  /** Seuls les réseaux renseignés sont affichés. */
  social: socialCandidates.filter((s): s is typeof s & { url: string } => Boolean(s.url)),
} as const;
