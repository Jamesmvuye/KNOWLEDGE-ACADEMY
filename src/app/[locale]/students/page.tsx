import { HomeIcon, LanguagesIcon, LaptopIcon } from "lucide-react";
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
}: PageProps<"/[locale]/students">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Students" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/students"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

const OFFER = [
  { key: "languages", icon: LanguagesIcon },
  { key: "computing", icon: LaptopIcon },
  { key: "home", icon: HomeIcon },
] as const;

export default function StudentsPage({ params }: PageProps<"/[locale]/students">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations();
  const parents = t.raw("Students.parents") as { title: string; text: string }[];

  return (
    <>
      <PageHeader
        eyebrow={t("Students.eyebrow")}
        title={t("Students.title")}
        intro={t("Students.intro")}
      >
        <Button asChild size="lg">
          <Link href="/book">{t("Students.cta")}</Link>
        </Button>
      </PageHeader>

      <Section>
        <ul className="grid gap-4 md:grid-cols-3">
          {OFFER.map(({ key, icon: Icon }) => (
            <li key={key} className="rounded-xl border bg-card p-6">
              <Icon className="mb-3 size-8 text-copper-600" aria-hidden="true" />
              <h2 className="text-xl font-semibold">{t(`Students.${key}Title`)}</h2>
              <p className="mt-2 text-muted-foreground">{t(`Students.${key}Text`)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("Students.parentsTitle")} className="bg-card">
        <ul className="grid gap-4 sm:grid-cols-2">
          {parents.map((p) => (
            <li key={p.title} className="rounded-xl border bg-background p-5">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-1 text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("Students.levelsTitle")}>
        <p className="max-w-3xl text-lg">{t("Students.levelsText")}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/book">{t("Students.cta")}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={{ pathname: "/courses", query: { audience: "pupils" } }}>
              {t("Home.ctaCourses")}
            </Link>
          </Button>
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
