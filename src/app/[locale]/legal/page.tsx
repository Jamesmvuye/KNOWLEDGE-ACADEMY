import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { LegalPage } from "@/components/shared/legal-page";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, sameHref } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Legal" });
  const sections = t.raw("sections") as { text: string }[];
  return pageMetadata({
    locale,
    hrefs: sameHref("/legal"),
    title: t("metaTitle"),
    description: sections[0]?.text ?? t("title"),
  });
}

export default function Page({ params }: PageProps<"/[locale]/legal">) {
  setRequestLocale(use(params).locale);
  return <LegalPage namespace="Legal" />;
}
