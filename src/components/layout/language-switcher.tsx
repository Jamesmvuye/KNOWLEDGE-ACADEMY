"use client";

import { useParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { translateSlug } from "@/data/slugs";
import { Link, usePathname } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Sélecteur FR | EN : des liens vers la même page dans l'autre langue.
 * Sur les pages de domaine et de formation, usePathname renvoie le chemin rempli
 * (ex. /courses/langues/anglais) : on repart des paramètres et on traduit les slugs
 * avec src/data/slugs.ts.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("LanguageSwitcher");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const params = useParams<{ domain?: string; course?: string; test?: string }>();

  function hrefFor(target: Locale) {
    if (params.test) {
      const test = translateSlug("test", params.test, locale, target);
      return test
        ? ({ pathname: "/placement-test/[test]", params: { test } } as const)
        : ("/placement-test" as const);
    }
    if (params.domain && params.course) {
      const domain = translateSlug("domain", params.domain, locale, target);
      const course = translateSlug("course", params.course, locale, target);
      return domain && course
        ? ({ pathname: "/courses/[domain]/[course]", params: { domain, course } } as const)
        : ("/courses" as const);
    }
    if (params.domain) {
      const domain = translateSlug("domain", params.domain, locale, target);
      return domain
        ? ({ pathname: "/courses/[domain]", params: { domain } } as const)
        : ("/courses" as const);
    }
    // Pages sans paramètre : le chemin interne suffit.
    return pathname as "/";
  }

  return (
    <nav aria-label={t("label")} className={cn("flex items-center gap-1", className)}>
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={hrefFor(l)}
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
