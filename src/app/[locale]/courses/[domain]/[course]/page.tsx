import {
  CalendarDaysIcon,
  CheckCircle2Icon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  TagIcon,
  UsersIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CourseCard } from "@/components/shared/course-card";
import { DOMAIN_BADGE, levelLabel, levelRange } from "@/components/shared/course-labels";
import { FaqList } from "@/components/shared/faq-list";
import { JsonLd } from "@/components/shared/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  COURSES,
  type Course,
  getCourseBySlug,
  getDomain,
  relatedCourses,
} from "@/data/formations";
import { DOMAIN_SLUGS } from "@/data/slugs";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, breadcrumbJsonLd, localizedPath, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  return COURSES.map((c) => ({ domain: DOMAIN_SLUGS[c.domain][locale], course: c.slug[locale] }));
}

function courseHrefs(course: Course) {
  const href = (locale: Locale) =>
    ({
      pathname: "/courses/[domain]/[course]",
      params: { domain: DOMAIN_SLUGS[course.domain][locale], course: course.slug[locale] },
    }) as const;
  return { fr: href("fr"), en: href("en") };
}

/** La formation existe-t-elle, et sous le bon domaine ? */
function resolveCourse(domainSlug: string, courseSlug: string, locale: Locale) {
  const course = getCourseBySlug(courseSlug, locale);
  if (!course || DOMAIN_SLUGS[course.domain][locale] !== domainSlug) return undefined;
  return course;
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/courses/[domain]/[course]">): Promise<Metadata> {
  const { locale: l, domain, course: slug } = await params;
  const locale = l as Locale;
  const course = resolveCourse(domain, slug, locale);
  if (!course) return {};
  return pageMetadata({
    locale,
    hrefs: courseHrefs(course),
    title: course.seoTitle[locale],
    description: course.summary[locale],
  });
}

export default async function CoursePage({
  params,
}: PageProps<"/[locale]/courses/[domain]/[course]">) {
  const { locale: l, domain: domainSlug, course: slug } = await params;
  const locale = l as Locale;
  setRequestLocale(locale);
  const course = resolveCourse(domainSlug, slug, locale);
  if (!course) notFound();

  const t = await getTranslations();
  const domain = getDomain(course.domain);
  const title = course.title[locale];
  const selfPath = localizedPath(courseHrefs(course)[locale], locale);
  const domainHref = {
    pathname: "/courses/[domain]",
    params: { domain: domain.slug[locale] },
  } as const;
  const crumbs = [
    { name: t("Pages.home"), href: "/" as const },
    { name: t("Pages.courses"), href: "/courses" as const },
    { name: domain.name[locale], href: domainHref },
    { name: title },
  ];
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsapp,
    t("Course.whatsappMessage", { course: title }),
  );
  const duration =
    course.durationNote?.[locale] ?? t("Course.hoursTotal", { hours: course.durationHours });
  const price =
    course.priceFromUsd === null
      ? t("Course.priceOnQuote")
      : t("Course.priceFrom", { price: course.priceFromUsd });
  const related = relatedCourses(course, 3);
  const faq = course.faq.map((f) => ({ question: f.question[locale], answer: f.answer[locale] }));

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: title,
    description: course.summary[locale],
    url: absoluteUrl(selfPath),
    inLanguage: locale,
    teaches: course.objectives.map((o) => o[locale]),
    coursePrerequisites: course.prerequisites[locale],
    educationalLevel: levelRange(course, t),
    keywords: course.keywords[locale].join(", "),
    provider: {
      "@type": "EducationalOrganization",
      "@id": absoluteUrl("/#organisation"),
      name: siteConfig.name,
      url: absoluteUrl(localizedPath("/", locale)),
    },
    hasCourseInstance: course.modes.map((mode) => ({
      "@type": "CourseInstance",
      courseMode: mode === "online" ? "online" : "onsite",
      ...(mode === "online"
        ? {}
        : {
            location: {
              "@type": "Place",
              name: t(`Labels.mode.${mode}`),
              address: {
                "@type": "PostalAddress",
                addressLocality: siteConfig.city,
                addressRegion: siteConfig.region,
                addressCountry: "CD",
              },
            },
          }),
      courseWorkload: `PT${course.durationHours}H`,
    })),
    ...(course.priceFromUsd === null
      ? {}
      : {
          offers: {
            "@type": "Offer",
            category: "Paid",
            price: course.priceFromUsd,
            priceCurrency: "USD",
          },
        }),
  };

  return (
    <>
      <JsonLd data={courseJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: crumbs[0].name, path: localizedPath("/", locale) },
          { name: crumbs[1].name, path: localizedPath("/courses", locale) },
          { name: crumbs[2].name, path: localizedPath(domainHref, locale) },
          { name: title, path: selfPath },
        ])}
      />

      <section className="border-b bg-linear-to-b from-copper-50 to-background">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <Breadcrumbs items={crumbs} />
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge variant={DOMAIN_BADGE[course.domain]}>{domain.name[locale]}</Badge>
            <Badge variant="level">{levelRange(course, t)}</Badge>
          </div>
          <h1 className="max-w-3xl text-3xl leading-tight font-bold sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{course.summary[locale]}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg">
              <Link href={{ pathname: "/book", query: { formation: course.id } }}>
                <CalendarDaysIcon aria-hidden="true" />
                {t("Course.book")}
              </Link>
            </Button>
            <Button asChild size="lg" variant="whatsapp">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" />
                {t("Course.whatsapp")}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={siteConfig.phoneHref}>
                <PhoneIcon aria-hidden="true" />
                {t("Course.call")}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-10">
          <section aria-labelledby="presentation">
            <h2 id="presentation" className="mb-3 text-2xl font-bold">
              {t("Course.presentation")}
            </h2>
            <p className="text-lg leading-relaxed">{course.description[locale]}</p>
          </section>

          <section aria-labelledby="objectifs">
            <h2 id="objectifs" className="mb-4 text-2xl font-bold">
              {t("Course.objectivesTitle")}
            </h2>
            <ul className="space-y-3">
              {course.objectives.map((o) => (
                <li key={o.fr} className="flex gap-3">
                  <CheckCircle2Icon
                    className="mt-0.5 size-5 shrink-0 text-teal-800"
                    aria-hidden="true"
                  />
                  <span>{o[locale]}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="programme">
            <h2 id="programme" className="mb-4 text-2xl font-bold">
              {t("Course.programTitle")}
            </h2>
            <ol className="space-y-3">
              {course.modules.map((m, i) => (
                <li key={m.title.fr} className="rounded-xl border bg-card p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold">
                      <span className="text-copper-700">{i + 1}. </span>
                      {m.title[locale]}
                    </h3>
                    <span className="text-sm whitespace-nowrap text-muted-foreground">
                      {t("Course.moduleHours", { hours: m.hours })}
                    </span>
                  </div>
                  <p className="mt-2 text-muted-foreground">{m.content[locale]}</p>
                </li>
              ))}
            </ol>
          </section>

          {course.formulas?.length ? (
            <section aria-labelledby="formules">
              <h2 id="formules" className="mb-4 text-2xl font-bold">
                {t("Course.formulasTitle")}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {course.formulas.map((f) => (
                  <li key={f} className="rounded-xl border bg-card p-5">
                    <h3 className="font-semibold">{t(`Labels.formula.${f}`)}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t(`Labels.formulaText.${f}`)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section aria-labelledby="prerequis">
            <h2 id="prerequis" className="mb-3 text-2xl font-bold">
              {t("Course.prerequisitesTitle")}
            </h2>
            <p>{course.prerequisites[locale]}</p>
          </section>

          {faq.length ? (
            <section aria-labelledby="faq-formation">
              <h2 id="faq-formation" className="mb-4 text-2xl font-bold">
                {t("Course.faqTitle")}
              </h2>
              <FaqList items={faq} />
            </section>
          ) : null}
        </div>

        <aside aria-labelledby="en-bref" className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border bg-card p-5">
            <h2 id="en-bref" className="mb-4 text-lg font-bold">
              {t("Course.keyFacts")}
            </h2>
            <dl className="space-y-4 text-sm">
              <Fact icon={ClockIcon} term={t("Course.duration")}>
                {duration}
              </Fact>
              <Fact icon={TagIcon} term={t("Course.levels")}>
                {course.levels.map((lv) => levelLabel(course, lv, t)).join(", ")}
              </Fact>
              <Fact icon={MapPinIcon} term={t("Course.formats")}>
                {[
                  ...course.modes.map((m) => t(`Labels.mode.${m}`)),
                  ...course.formats.map((f) => t(`Labels.format.${f}`)),
                ].join(" · ")}
              </Fact>
              <Fact icon={UsersIcon} term={t("Course.audiences")}>
                {course.audiences.map((a) => t(`Labels.audience.${a}`)).join(", ")}
              </Fact>
              <Fact icon={TagIcon} term={t("Course.price")}>
                <span className="font-semibold text-navy-900">{price}</span>
              </Fact>
            </dl>
            <p className="mt-4 border-t pt-4 text-xs text-muted-foreground">
              {t("Course.priceNote")}
            </p>
          </div>

          <div className="mt-4 rounded-xl bg-navy-900 p-5 text-white">
            <h2 className="text-lg font-bold text-white">{t("Course.ctaTitle")}</h2>
            <p className="mt-1 text-sm text-white/85">{t("Course.ctaText")}</p>
            <div className="mt-4 flex flex-col gap-2">
              <Button asChild>
                <Link href={{ pathname: "/book", query: { formation: course.id } }}>
                  {t("Course.book")}
                </Link>
              </Button>
              <Button asChild variant="whatsapp">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-5" />
                  {t("Course.whatsapp")}
                </a>
              </Button>
              <Button asChild variant="outline" className="text-navy-900">
                <a href={siteConfig.phoneHref}>
                  <PhoneIcon aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {related.length ? (
        <section aria-labelledby="formations-liees" className="bg-card">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <h2 id="formations-liees" className="mb-6 text-2xl font-bold">
              {t("Course.relatedTitle")}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <li key={c.id}>
                  <CourseCard course={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}

function Fact({
  icon: Icon,
  term,
  children,
}: {
  icon: typeof ClockIcon;
  term: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-copper-600" aria-hidden="true" />
      <div>
        <dt className="font-semibold text-navy-900">{term}</dt>
        <dd className="text-muted-foreground">{children}</dd>
      </div>
    </div>
  );
}
