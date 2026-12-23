import { ArrowRightIcon, ClockIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Course } from "@/data/types";
import { DOMAIN_SLUGS } from "@/data/slugs";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import { DOMAIN_BADGE, levelRange } from "./course-labels";

/** Carte d'une formation (catalogue, page domaine, formations liées). */
export function CourseCard({
  course,
  headingLevel = "h3",
}: {
  course: Course;
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const Heading = headingLevel;

  return (
    <article className="relative flex h-full flex-col rounded-xl border bg-card p-5 shadow-xs transition-shadow focus-within:ring-3 focus-within:ring-ring/50 hover:shadow-md">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant={DOMAIN_BADGE[course.domain]}>{t(`Labels.domain.${course.domain}`)}</Badge>
        <Badge variant="level">{levelRange(course, t)}</Badge>
      </div>
      <Heading className="text-lg leading-snug font-semibold">
        <Link
          href={{
            pathname: "/courses/[domain]/[course]",
            params: { domain: DOMAIN_SLUGS[course.domain][locale], course: course.slug[locale] },
          }}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none"
        >
          {course.title[locale]}
        </Link>
      </Heading>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{course.summary[locale]}</p>
      <div className="mt-4 flex items-center justify-between gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 text-navy-900">
          <ClockIcon className="size-4" aria-hidden="true" />
          {t("CourseCard.hours", { hours: course.durationHours })}
          {course.domain === "languages" ? ` ${t("CourseCard.perLevel")}` : null}
        </span>
        <span
          className="inline-flex items-center gap-1 font-semibold text-copper-700"
          aria-hidden="true"
        >
          {t("CourseCard.view")}
          <ArrowRightIcon className="size-4" />
        </span>
      </div>
    </article>
  );
}
