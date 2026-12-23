import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ContactBand } from "@/components/shared/contact-band";
import { FaqList } from "@/components/shared/faq-list";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHeader } from "@/components/shared/page-header";
import type { Locale } from "@/i18n/routing";
import { faqJsonLd, pageMetadata, sameHref } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Faq" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/faq"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("Faq");
  const items = t.raw("items") as { question: string; answer: string }[];

  return (
    <>
      <JsonLd data={faqJsonLd(items)} />
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <FaqList items={items} />
      </div>
      <ContactBand />
    </>
  );
}
