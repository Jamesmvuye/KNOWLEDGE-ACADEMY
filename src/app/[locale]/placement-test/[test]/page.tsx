import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import { COURSES, getCourse, getCoursesByDomain } from "@/data/formations";
import { PLACEMENT_TESTS, getTestBySlug } from "@/data/placement";
import type { PlacementTest } from "@/data/placement";
import { DOMAIN_SLUGS } from "@/data/slugs";
import { pickMessages } from "@/i18n/client-messages";
import type { Locale } from "@/i18n/routing";
import { type CourseLink, PlacementQuiz } from "@/features/placement-test/placement-quiz";
import { testLength } from "@/features/placement-test/scoring";
import { breadcrumbJsonLd, localizedPath, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  return PLACEMENT_TESTS.map((t) => ({ test: t.slug[locale] }));
}

function testHrefs(test: PlacementTest) {
  return {
    fr: { pathname: "/placement-test/[test]", params: { test: test.slug.fr } },
    en: { pathname: "/placement-test/[test]", params: { test: test.slug.en } },
  } as const;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/placement-test/[test]">): Promise<Metadata> {
  const { locale: l, test: slug } = await params;
  const locale = l as Locale;
  const test = getTestBySlug(slug, locale);
  if (!test) return {};
  return pageMetadata({
    locale,
    hrefs: testHrefs(test),
    title: test.seoTitle[locale],
    description: test.description[locale],
  });
}

export default async function PlacementTestRunPage({
  params,
}: PageProps<"/[locale]/placement-test/[test]">) {
  const { locale: l, test: slug } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const test = getTestBySlug(slug, locale);
  if (!test) notFound();

  const t = await getTranslations();
  const messages = await getMessages();
  const name = test.name[locale];
  const count = testLength(test);

  // Formations qui peuvent être conseillées : seuls titres et adresses vont au navigateur.
  const ids =
    test.kind === "language"
      ? [test.courseId]
      : [...getCoursesByDomain(test.domain).map((c) => c.id), "computer-basics"];
  const courses: Record<string, CourseLink> = {};
  for (const id of ids) {
    const c = getCourse(id);
    if (c) {
      courses[id] = {
        title: c.title[locale],
        domainSlug: DOMAIN_SLUGS[c.domain][locale],
        slug: c.slug[locale],
      };
    }
  }
  const courseOptions =
    test.kind === "skills"
      ? COURSES.filter((c) => c.domain === test.domain).map((c) => ({
          value: c.id,
          label: c.title[locale],
        }))
      : [];

  const crumbs = [
    { name: t("Pages.home"), href: "/" as const },
    { name: t("Pages.placementTest"), href: "/placement-test" as const },
    { name },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: crumbs[0].name, path: localizedPath("/", locale) },
          { name: crumbs[1].name, path: localizedPath("/placement-test", locale) },
          { name, path: localizedPath(testHrefs(test)[locale], locale) },
        ])}
      />
      <PageHeader
        before={<Breadcrumbs items={crumbs} />}
        eyebrow={`${t("PlacementTest.questions", { count })} · ${t("PlacementTest.minutes", { minutes: Math.ceil(count / 2) })}`}
        title={t("PlacementTest.testTitle", { name })}
        intro={test.description[locale]}
      />
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="rounded-xl border bg-card p-5 sm:p-8">
          <NextIntlClientProvider messages={pickMessages(messages, ["Quiz", "Forms", "Labels"])}>
            <PlacementQuiz
              test={test}
              testName={name}
              locale={locale}
              whatsapp={siteConfig.whatsapp}
              phoneHref={siteConfig.phoneHref}
              courses={courses}
              courseOptions={courseOptions}
            />
          </NextIntlClientProvider>
        </div>
      </div>
    </>
  );
}
