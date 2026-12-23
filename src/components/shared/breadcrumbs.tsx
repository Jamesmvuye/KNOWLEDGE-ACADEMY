import { ChevronRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Href } from "@/lib/seo";

export type Crumb = { name: string; href?: Href };

/** Fil d'Ariane visible ; le dernier élément est la page courante. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const t = useTranslations("Common");
  return (
    <nav aria-label={t("breadcrumb")} className="mb-5 text-sm">
      <ol className="flex flex-wrap items-center gap-1 text-muted-foreground">
        {items.map((item, i) => (
          <li key={i} className="inline-flex items-center gap-1">
            {i > 0 ? <ChevronRightIcon className="size-4" aria-hidden="true" /> : null}
            {item.href && i < items.length - 1 ? (
              <Link
                href={item.href}
                className="underline-offset-4 hover:text-navy-900 hover:underline"
              >
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-navy-900">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
