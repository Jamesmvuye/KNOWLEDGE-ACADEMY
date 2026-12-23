import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { ContactBand } from "@/components/shared/contact-band";
import { CourseCard } from "@/components/shared/course-card";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { DOMAINS, getCoursesByDomain, getDomainBySlug } from "@/data/formations";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { breadcrumbJsonLd, localizedPath, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  return DOMAINS.map((d) => ({ domain: d.slug[locale] }));
}

function domainHrefs(slug: { fr: string; en: string }) {
  return {
    fr: { pathname: "/courses/[domain]", params: { domain: slug.fr } },
    en: { pathname: "/courses/[domain]", params: { domain: slug.en } },
  } as const;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/courses/[domain]">): Promise<Metadata> {
  const { locale: l, domain: slug } = await params;
  const locale = l as Locale;
  const domain = getDomainBySlug(slug, locale);
  if (!domain) return {};
  return pageMetadata({
    locale,
    hrefs: domainHrefs(domain.slug),
    title: domain.seoTitle[locale],
    description: domain.description[locale],
  });
}

export default async function DomainPage({ params }: PageProps<"/[locale]/courses/[domain]">) {
  const { locale: l, domain: slug } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const domain = getDomainBySlug(slug, locale);
  if (!domain) notFound();

  const t = await getTranslations();
  const courses = getCoursesByDomain(domain.id);
  const crumbs = [
    { name: t("Pages.home"), href: "/" as const },
    { name: t("Pages.courses"), href: "/courses" as const },
    { name: domain.name[locale] },
  ];
  const selfPath = localizedPath(domainHrefs(domain.slug)[locale], locale);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: crumbs[0].name, path: localizedPath("/", locale) },
          { name: crumbs[1].name, path: localizedPath("/courses", locale) },
          { name: crumbs[2].name, path: selfPath },
        ])}
      />
      <PageHeader
        before={<Breadcrumbs items={crumbs} />}
        eyebrow={t("Catalog.results", { count: courses.length })}
        title={domain.seoTitle[locale]}
        intro={domain.description[locale]}
      />

      <div className="mx-auto max-w-6xl px-4 py-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} headingLevel="h2" />
            </li>
          ))}
        </ul>

        <nav aria-labelledby="autres-domaines" className="mt-12">
          <h2 id="autres-domaines" className="mb-4 text-xl font-semibold">
            {t("Catalog.otherDomains")}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {DOMAINS.filter((d) => d.id !== domain.id).map((d) => (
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
