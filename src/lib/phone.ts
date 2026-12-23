/**
 * Numéros de téléphone de RDC (+243).
 * Un numéro mobile congolais compte 9 chiffres après l'indicatif et commence par 8 ou 9
 * (Vodacom, Orange, Airtel, Africell…).
 */

const DRC_COUNTRY_CODE = "243";
const DRC_MOBILE_PATTERN = /^[89]\d{8}$/;

/**
 * Normalise un numéro saisi librement au format E.164 (+243XXXXXXXXX).
 * Accepte : "+243 989 342 097", "00243989342097", "243989342097", "0989342097", "989342097".
 * Renvoie null si le numéro n'est pas un mobile congolais valide.
 */
export function normalizeDrcPhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  let national: string;

  if (digits.startsWith(`00${DRC_COUNTRY_CODE}`)) {
    national = digits.slice(5);
  } else if (digits.startsWith(DRC_COUNTRY_CODE) && digits.length === 12) {
    national = digits.slice(3);
  } else if (digits.startsWith("0") && digits.length === 10) {
    national = digits.slice(1);
  } else {
    national = digits;
  }

  return DRC_MOBILE_PATTERN.test(national) ? `+${DRC_COUNTRY_CODE}${national}` : null;
}

/** Affichage lisible : "+243 989 342 097". */
export function formatDrcPhone(e164: string): string {
  const national = e164.replace(/^\+243/, "");
  return `+243 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`;
}

/** Lien d'appel direct : "tel:+243989342097". */
export function toTelHref(e164: string): string {
  return `tel:${e164}`;
}
