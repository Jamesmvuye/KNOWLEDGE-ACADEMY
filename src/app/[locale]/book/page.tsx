import { InfoIcon } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { BookingForm } from "@/components/forms/booking-form";
import { FormsProvider } from "@/components/forms/forms-provider";
import { PageHeader } from "@/components/shared/page-header";
import { DOMAINS, getCoursesByDomain } from "@/data/formations";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, sameHref } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata({ params }: PageProps<"/[locale]/book">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Book" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/book"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/** Réservation provisoire par WhatsApp (décision D2.4), en attendant la Phase 4. */
export default function BookPage({ params }: PageProps<"/[locale]/book">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("Book");

  // Seuls l'identifiant et le titre des formations sont envoyés au navigateur.
  const courseGroups = DOMAINS.map((d) => ({
    label: d.name[locale],
    options: getCoursesByDomain(d.id).map((c) => ({ value: c.id, label: c.title[locale] })),
  }));

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <p className="mb-6 flex gap-3 rounded-xl border bg-teal-50 p-4 text-teal-800">
          <InfoIcon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <span>{t("payNote")}</span>
        </p>
        <div className="rounded-xl border bg-card p-5 sm:p-8">
          <FormsProvider>
            <BookingForm
              whatsapp={siteConfig.whatsapp}
              courseGroups={courseGroups}
              communes={siteConfig.communes}
            />
          </FormsProvider>
        </div>
      </div>
    </>
  );
}
