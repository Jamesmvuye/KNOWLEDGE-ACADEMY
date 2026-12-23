/**
 * Construit un lien wa.me qui ouvre WhatsApp avec un message prérempli.
 * @param phoneE164 numéro au format +243XXXXXXXXX
 * @param message texte prérempli (facultatif)
 */
export function buildWhatsAppUrl(phoneE164: string, message?: string): string {
  const number = phoneE164.replace(/\D/g, "");
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
