"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Sélecteur FR | EN : de simples liens vers la même page dans l'autre langue. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("LanguageSwitcher");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className={cn("flex items-center gap-1", className)}>
      {routing.locales.map((l) => (
        <Link
          key={l}
          // Les pages pas encore créées n'ont pas de chemin typé : on garde le chemin tel quel.
          href={pathname as "/"}
          locale={l}
          lang={l}
          aria-label={t(l)}
          aria-current={l === locale ? "true" : undefined}
          className={cn(
            "inline-flex h-9 min-w-9 items-center justify-center rounded-md px-2 text-sm font-semibold uppercase transition-colors",
            l === locale
              ? "bg-navy-900 text-white"
              : "text-navy-900 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
          )}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}
