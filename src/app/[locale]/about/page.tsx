import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader, ProvisionalNotice, Section } from "@/components/shared/page-header";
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

export default function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("About");
  const values = t.raw("values") as { title: string; text: string }[];

  return (
    <>
      <PageHeader title={t("title")}>
        <ProvisionalNotice>{t("provisional")}</ProvisionalNotice>
      </PageHeader>

      <Section title={t("missionTitle")}>
        <p className="max-w-3xl text-lg leading-relaxed">{t("missionText")}</p>
      </Section>

      <Section title={t("valuesTitle")} className="bg-card">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="rounded-xl border bg-background p-5">
              <h3 className="font-semibold">{v.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("approachTitle")}>
        <p className="max-w-3xl text-lg leading-relaxed">{t("approachText")}</p>
      </Section>

      <ContactBand />
    </>
  );
}
