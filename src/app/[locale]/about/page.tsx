import { BarChart3Icon, CheckIcon, LanguagesIcon, MonitorIcon } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader, Section } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, sameHref } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "About" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/about"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

const ACTIVITY_ICONS = [LanguagesIcon, MonitorIcon, BarChart3Icon];

export default function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("About");
  const tHome = useTranslations("Home");
  const activities = t.raw("activities") as { title: string; text: string }[];
  const how = t.raw("how") as string[];
  const values = t.raw("values") as { title: string; text: string }[];

  return (
    <>
      <PageHeader title={t("title")} intro={t("lead")} />

      <Section title={t("missionTitle")}>
        <p className="max-w-3xl text-lg leading-relaxed">{t("missionText")}</p>
      </Section>

      <Section title={t("activitiesTitle")} className="bg-card">
        <ul className="grid gap-4 md:grid-cols-3">
          {activities.map((a, i) => {
            const Icon = ACTIVITY_ICONS[i] ?? LanguagesIcon;
            return (
              <li key={a.title} className="rounded-xl border bg-background p-6">
                <Icon className="mb-3 size-8 text-copper-600" aria-hidden="true" />
                <h3 className="text-lg font-semibold">{a.title}</h3>
                <p className="mt-2 text-muted-foreground">{a.text}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-6">
          <Button asChild variant="outline">
            <Link href="/courses">{tHome("ctaCourses")}</Link>
          </Button>
        </div>
      </Section>

      <Section title={t("howTitle")}>
        <ul className="grid max-w-4xl gap-3 sm:grid-cols-2">
          {how.map((item) => (
            <li key={item} className="flex gap-3">
              <CheckIcon className="mt-0.5 size-5 shrink-0 text-teal-800" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("audiencesTitle")} className="bg-card">
        <p className="max-w-3xl text-lg leading-relaxed">{t("audiencesText")}</p>
      </Section>

      <Section title={t("valuesTitle")}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="rounded-xl border bg-card p-5">
              <h3 className="font-semibold">{v.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("approachTitle")} className="bg-card">
        <p className="max-w-3xl text-lg leading-relaxed">{t("approachText")}</p>
      </Section>

      <ContactBand />
    </>
  );
}
