import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import type { ReactNode } from "react";
import { pickMessages } from "@/i18n/client-messages";

/** Envoie au navigateur les seuls textes des formulaires (namespaces Forms et Labels). */
export async function FormsProvider({ children }: { children: ReactNode }) {
  const messages = await getMessages();
  return (
    <NextIntlClientProvider messages={pickMessages(messages, ["Forms", "Labels"])}>
      {children}
    </NextIntlClientProvider>
  );
}
