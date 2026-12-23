import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { LegalPage } from "@/components/shared/legal-page";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, sameHref } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  const sections = t.raw("sections") as { text: string }[];
  return pageMetadata({
    locale,
    hrefs: sameHref("/privacy"),
    title: t("metaTitle"),
    description: sections[0]?.text ?? t("title"),
  });
}

export default function Page({ params }: PageProps<"/[locale]/privacy">) {
  setRequestLocale(use(params).locale);
  return <LegalPage namespace="Privacy" />;
}
