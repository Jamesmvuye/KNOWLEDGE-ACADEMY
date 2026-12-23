"use client";

import { useTranslations } from "next-intl";
import { SelectField, TextAreaField, TextField } from "./fields";
import { FormFooter } from "./form-footer";
import { useWhatsAppForm } from "./use-whatsapp-form";

const SECTORS = ["mining", "ngo", "bank", "sme", "other"] as const;
const MODES = ["office", "online"] as const;

/** Demande de devis entreprise (page Entreprises). */
export function QuoteForm({ whatsapp }: { whatsapp: string }) {
  const t = useTranslations("Forms");
  const tl = useTranslations("Labels");
  const sectorOptions = SECTORS.map((s) => ({ value: s, label: t(`sectors.${s}`) }));
  const modeOptions = MODES.map((m) => ({ value: m, label: tl(`mode.${m}`) }));
  const labelOf = (options: { value: string; label: string }[]) => (v: string) =>
    options.find((o) => o.value === v)?.label ?? v;

  const { errors, onSubmit } = useWhatsAppForm({
    whatsapp,
    intro: t("waQuote"),
    fields: [
      { name: "company", label: t("company"), required: true },
      { name: "sector", label: t("sector"), required: true, display: labelOf(sectorOptions) },
      { name: "name", label: t("name"), required: true },
      { name: "jobTitle", label: t("jobTitle") },
      { name: "phone", label: t("phone"), required: true, phone: true },
      { name: "email", label: t("email") },
      { name: "courses", label: t("coursesWanted"), required: true },
      { name: "participants", label: t("participants") },
      { name: "mode", label: t("mode"), display: labelOf(modeOptions) },
      { name: "message", label: t("message") },
    ],
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <TextField
        name="company"
        label={t("company")}
        required
        autoComplete="organization"
        error={errors.company}
      />
      <SelectField
        name="sector"
        label={t("sector")}
        required
        placeholder={t("choose")}
        options={sectorOptions}
        defaultValue=""
        error={errors.sector}
      />
      <TextField name="name" label={t("name")} required autoComplete="name" error={errors.name} />
      <TextField name="jobTitle" label={t("jobTitle")} autoComplete="organization-title" />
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
      <TextField
        name="courses"
        label={t("coursesWanted")}
        required
        placeholder={t("coursesWantedPlaceholder")}
        error={errors.courses}
        className="sm:col-span-2"
      />
      <TextField
        name="participants"
        label={t("participants")}
        type="number"
        min={1}
        inputMode="numeric"
      />
      <SelectField
        name="mode"
        label={t("mode")}
        placeholder={t("choose")}
        options={modeOptions}
        defaultValue=""
      />
      <TextAreaField
        name="message"
        label={t("message")}
        placeholder={t("messagePlaceholder")}
        className="sm:col-span-2"
      />
      <div className="sm:col-span-2">
        <FormFooter hasErrors={Object.keys(errors).length > 0} />
      </div>
    </form>
  );
}
