"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { type OptionGroup, SelectField, TextAreaField, TextField } from "./fields";
import { FormFooter } from "./form-footer";
import { useWhatsAppForm } from "./use-whatsapp-form";

const FOR_WHOM = ["self", "child", "employees"] as const;
const MODES = ["home", "office", "online"] as const;
const FORMATS = ["individual", "group"] as const;

/**
 * Demande de réservation (décision D2.4) : envoyée sur WhatsApp en attendant
 * le parcours de réservation complet de la Phase 4.
 */
export function BookingForm({
  whatsapp,
  courseGroups,
  communes,
}: {
  whatsapp: string;
  courseGroups: OptionGroup[];
  communes: readonly string[];
}) {
  const t = useTranslations("Forms");
  const tl = useTranslations("Labels");
  const courseRef = useRef<HTMLSelectElement>(null);
  const [mode, setMode] = useState("");

  // Formation présélectionnée depuis une fiche : /reserver?formation=<id>
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("formation");
    const valid = id && courseGroups.some((g) => g.options.some((o) => o.value === id));
    if (valid && courseRef.current) courseRef.current.value = id;
  }, [courseGroups]);

  const courseOptions = courseGroups.flatMap((g) => g.options);
  const forWhomOptions = FOR_WHOM.map((v) => ({ value: v, label: t(`forWhomOptions.${v}`) }));
  const modeOptions = MODES.map((v) => ({ value: v, label: tl(`mode.${v}`) }));
  const formatOptions = FORMATS.map((v) => ({ value: v, label: tl(`format.${v}`) }));
  const communeOptions = communes.map((c) => ({ value: c, label: c }));
  const labelOf = (options: { value: string; label: string }[]) => (v: string) =>
    options.find((o) => o.value === v)?.label ?? v;
  const needsAddress = mode === "home" || mode === "office";

  const { errors, onSubmit } = useWhatsAppForm({
    whatsapp,
    intro: t("waBook"),
    fields: [
      { name: "course", label: t("course"), required: true, display: labelOf(courseOptions) },
      { name: "forWhom", label: t("forWhom"), display: labelOf(forWhomOptions) },
      { name: "name", label: t("name"), required: true },
      { name: "phone", label: t("phone"), required: true, phone: true },
      { name: "mode", label: t("mode"), required: true, display: labelOf(modeOptions) },
      ...(needsAddress
        ? [
            { name: "commune", label: t("commune"), required: true },
            { name: "landmark", label: t("landmark") },
          ]
        : []),
      { name: "format", label: t("format"), display: labelOf(formatOptions) },
      { name: "schedule", label: t("schedule") },
      { name: "message", label: t("message") },
    ],
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <SelectField
        name="course"
        label={t("course")}
        required
        placeholder={t("choose")}
        groups={courseGroups}
        ref={courseRef}
        defaultValue=""
        error={errors.course}
        className="sm:col-span-2"
      />
      <SelectField
        name="forWhom"
        label={t("forWhom")}
        placeholder={t("choose")}
        options={forWhomOptions}
        defaultValue=""
      />
      <SelectField
        name="format"
        label={t("format")}
        placeholder={t("choose")}
        options={formatOptions}
        defaultValue=""
      />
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
      <SelectField
        name="mode"
        label={t("mode")}
        required
        placeholder={t("choose")}
        options={modeOptions}
        value={mode}
        onChange={(e) => setMode(e.target.value)}
        error={errors.mode}
      />
      {needsAddress ? (
        <>
          <SelectField
            name="commune"
            label={t("commune")}
            required
            placeholder={t("choose")}
            options={communeOptions}
            defaultValue=""
            error={errors.commune}
          />
          <TextField
            name="landmark"
            label={t("landmark")}
            placeholder={t("landmarkPlaceholder")}
            className="sm:col-span-2"
          />
        </>
      ) : null}
      <TextField
        name="schedule"
        label={t("schedule")}
        placeholder={t("schedulePlaceholder")}
        className="sm:col-span-2"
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
