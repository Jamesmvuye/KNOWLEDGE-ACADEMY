import type { AbstractIntlMessages } from "next-intl";

/**
 * Ne garde que certains « namespaces » de traduction.
 * Seuls les textes utilisés par des composants interactifs ("use client") doivent être
 * envoyés au navigateur : le reste est rendu côté serveur. Cela allège chaque page.
 */
export function pickMessages(
  messages: AbstractIntlMessages,
  namespaces: readonly string[],
): AbstractIntlMessages {
  return Object.fromEntries(
    namespaces.filter((ns) => ns in messages).map((ns) => [ns, messages[ns]]),
  );
}

/** Textes nécessaires aux composants interactifs du layout (menu mobile, langue, WhatsApp). */
export const LAYOUT_CLIENT_NAMESPACES = [
  "Nav",
  "Header",
  "LanguageSwitcher",
  "Floating",
  "Pages",
  "Contact",
] as const;
