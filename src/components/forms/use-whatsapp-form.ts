"use client";

import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";
import { formatDrcPhone, normalizeDrcPhone } from "@/lib/phone";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export type FieldSpec = {
  name: string;
  /** Libellé repris dans le message WhatsApp. */
  label: string;
  required?: boolean;
  phone?: boolean;
  /** Valeur affichée dans le message (ex. libellé d'une option). */
  display?: (value: string) => string;
};

/**
 * Formulaires de la Phase 2 (décision D2.1) : on valide, puis on ouvre WhatsApp avec
 * un message prérempli. Rien n'est enregistré sur le site avant la Phase 3.
 */
export function useWhatsAppForm({
  whatsapp,
  intro,
  fields,
}: {
  whatsapp: string;
  intro: string;
  fields: FieldSpec[];
}) {
  const t = useTranslations("Forms");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Record<string, string> = {};
    const lines: string[] = [intro, ""];

    for (const field of fields) {
      const raw = String(data.get(field.name) ?? "").trim();
      if (!raw) {
        if (field.required) nextErrors[field.name] = t("required");
        continue;
      }
      let value = field.display ? field.display(raw) : raw;
      if (field.phone) {
        const normalized = normalizeDrcPhone(raw);
        if (!normalized) {
          nextErrors[field.name] = t("phoneInvalid");
          continue;
        }
        value = formatDrcPhone(normalized);
      }
      lines.push(`*${field.label}* : ${value}`);
    }

    setErrors(nextErrors);
    const firstError = fields.find((f) => nextErrors[f.name]);
    if (firstError) {
      form.querySelector<HTMLElement>(`[name="${firstError.name}"]`)?.focus();
      return;
    }
    window.location.assign(buildWhatsAppUrl(whatsapp, lines.join("\n")));
  }

  return { errors, onSubmit };
}
