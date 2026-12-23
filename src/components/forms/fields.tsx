"use client";

import { useTranslations } from "next-intl";
import type { ComponentProps, ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type BaseProps = {
  name: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
};

function FieldShell({
  name,
  label,
  required,
  hint,
  error,
  className,
  children,
}: BaseProps & { children: ReactNode }) {
  const t = useTranslations("Forms");
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={`f-${name}`} className="text-base">
        {label}
        {required ? (
          <span className="text-destructive" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted-foreground"> ({t("optional")})</span>
        )}
      </Label>
      {children}
      {hint ? (
        <p id={`f-${name}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`f-${name}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function describedBy({ name, hint, error }: BaseProps) {
  const ids = [hint ? `f-${name}-hint` : null, error ? `f-${name}-error` : null].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

export function TextField(props: BaseProps & Omit<ComponentProps<"input">, "name">) {
  const { name, label, required, hint, error, className, ...rest } = props;
  return (
    <FieldShell {...{ name, label, required, hint, error, className }}>
      <Input
        id={`f-${name}`}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(props)}
        {...rest}
      />
    </FieldShell>
  );
}

export function TextAreaField(props: BaseProps & Omit<ComponentProps<"textarea">, "name">) {
  const { name, label, required, hint, error, className, ...rest } = props;
  return (
    <FieldShell {...{ name, label, required, hint, error, className }}>
      <Textarea
        id={`f-${name}`}
        name={name}
        required={required}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(props)}
        {...rest}
      />
    </FieldShell>
  );
}

export type Option = { value: string; label: string };
export type OptionGroup = { label: string; options: Option[] };

/** Liste déroulante native : légère et parfaitement utilisable sur mobile. */
export function SelectField(
  props: BaseProps &
    Omit<ComponentProps<"select">, "name"> & {
      options?: Option[];
      groups?: OptionGroup[];
      placeholder?: string;
    },
) {
  const { name, label, required, hint, error, className, options, groups, placeholder, ...rest } =
    props;
  return (
    <FieldShell {...{ name, label, required, hint, error, className }}>
      <select
        id={`f-${name}`}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(props)}
        className="h-11 w-full rounded-md border border-input bg-card px-3 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive"
        {...rest}
      >
        {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
        {options?.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
        {groups?.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </FieldShell>
  );
}
