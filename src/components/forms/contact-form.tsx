"use client";

import { useTranslations } from "next-intl";
import { TextAreaField, TextField } from "./fields";
import { FormFooter } from "./form-footer";
import { useWhatsAppForm } from "./use-whatsapp-form";

export function ContactForm({ whatsapp }: { whatsapp: string }) {
  const t = useTranslations("Forms");
  const { errors, onSubmit } = useWhatsAppForm({
    whatsapp,
    intro: t("waContact"),
    fields: [
      { name: "name", label: t("name"), required: true },
      { name: "phone", label: t("phone"), required: true, phone: true },
      { name: "email", label: t("email") },
      { name: "subject", label: t("subject") },
      { name: "message", label: t("message"), required: true },
    ],
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <TextField name="name" label={t("name")} required autoComplete="name" error={errors.name} />
      <TextField
        name="phone"
        label={t("phone")}
        required
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        hint={t("phoneHint")}
        error={errors.phone}
      />
      <TextField name="email" label={t("email")} type="email" autoComplete="email" />
      <TextField name="subject" label={t("subject")} />
      <TextAreaField
        name="message"
        label={t("message")}
        required
        placeholder={t("messagePlaceholder")}
        error={errors.message}
      />
      <FormFooter hasErrors={Object.keys(errors).length > 0} />
    </form>
  );
}
