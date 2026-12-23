import { SearchIcon, XIcon } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactBand } from "@/components/shared/contact-band";
import { CourseCard } from "@/components/shared/course-card";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { type CourseFilters, DOMAINS, filterCourses } from "@/data/formations";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, sameHref } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/courses">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Catalog" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/courses"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

const FILTER_VALUES = {
  domain: ["languages", "office", "data"],
  level: ["beginner", "intermediate", "advanced"],
  format: ["home", "office", "online", "group"],
  audience: ["pupils", "students", "professionals", "companies"],
  duration: ["short", "medium", "long"],
} as const;

type FilterKey = keyof typeof FILTER_VALUES;

function pick<K extends FilterKey>(
  key: K,
  value: string | string[] | undefined,
): (typeof FILTER_VALUES)[K][number] | undefined {
  const v = Array.isArray(value) ? value[0] : value;
  return (FILTER_VALUES[key] as readonly string[]).includes(v ?? "")
    ? (v as (typeof FILTER_VALUES)[K][number])
    : undefined;
}

const LABEL_PATH: Record<FilterKey, string> = {
  domain: "Labels.domain",
  level: "Labels.tier",
  format: "Labels.filterFormat",
  audience: "Labels.audience",
  duration: "Labels.duration",
};

export default async function CatalogPage({
  params,
  searchParams,
}: PageProps<"/[locale]/courses">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations();

  const selected = {
    domain: pick("domain", sp.domain),
    level: pick("level", sp.level),
    format: pick("format", sp.format),
    audience: pick("audience", sp.audience),
    duration: pick("duration", sp.duration),
  };
  const rawQ = Array.isArray(sp.q) ? sp.q[0] : sp.q;
  const q = (rawQ ?? "").slice(0, 80).trim();

  const filters: CourseFilters = {
    domain: selected.domain,
    tier: selected.level,
    format: selected.format,
    audience: selected.audience,
    duration: selected.duration,
    q: q || undefined,
  };
  const courses = filterCourses(filters, locale);
  const hasFilters = Boolean(q) || Object.values(selected).some(Boolean);

  return (
    <>
      <PageHeader title={t("Catalog.title")} intro={t("Catalog.intro")} />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <form
          method="get"
          role="search"
          aria-labelledby="filtres-titre"
          className="rounded-xl border bg-card p-5"
        >
          <h2 id="filtres-titre" className="sr-only">
            {t("Catalog.filtersTitle")}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <div className="space-y-2 sm:col-span-2 lg:col-span-6">
              <Label htmlFor="q" className="text-base">
                {t("Catalog.search")}
              </Label>
              <div className="relative">
                <SearchIcon
                  className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="q"
                  name="q"
                  type="search"
                  defaultValue={q}
                  maxLength={80}
                  placeholder={t("Catalog.searchPlaceholder")}
                  className="pl-10"
                />
              </div>
            </div>

            {(Object.keys(FILTER_VALUES) as FilterKey[]).map((key) => (
              <div key={key} className="space-y-2 lg:col-span-1">
                <Label htmlFor={`filtre-${key}`} className="text-base">
                  {t(`Catalog.${key}`)}
                </Label>
                <select
                  id={`filtre-${key}`}
                  name={key}
                  defaultValue={selected[key] ?? ""}
                  className="h-11 w-full rounded-md border border-input bg-card px-3 text-base shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="">{t("Catalog.all")}</option>
                  {FILTER_VALUES[key].map((v) => (
                    <option key={v} value={v}>
                      {t(`${LABEL_PATH[key]}.${v}`)}
                    </option>
                  ))}
                </select>
              </div>
            ))}

            <div className="flex items-end lg:col-span-1">
              <Button type="submit" className="w-full">
                {t("Catalog.apply")}
              </Button>
            </div>
          </div>
        </form>

        <div className="mt-8 mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold text-navy-900" role="status">
            {t("Catalog.results", { count: courses.length })}
          </p>
          {hasFilters ? (
            <Button asChild variant="ghost" size="sm">
              <Link href="/courses">
                <XIcon aria-hidden="true" />
                {t("Catalog.reset")}
              </Link>
            </Button>
          ) : null}
        </div>

        {courses.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li key={course.id}>
                <CourseCard course={course} headingLevel="h2" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-xl border border-dashed bg-card p-8 text-center">
            <h2 className="text-xl font-semibold">{t("Catalog.emptyTitle")}</h2>
            <p className="mt-2 text-muted-foreground">{t("Catalog.emptyText")}</p>
          </div>
        )}

        <nav aria-labelledby="autres-domaines" className="mt-12">
          <h2 id="autres-domaines" className="mb-4 text-xl font-semibold">
            {t("Labels.domainsNav")}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {DOMAINS.map((d) => (
              <li key={d.id}>
                <Button asChild variant="outline">
                  <Link
                    href={{ pathname: "/courses/[domain]", params: { domain: d.slug[locale] } }}
                  >
                    {d.seoTitle[locale]}
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <ContactBand />
    </>
  );
}
