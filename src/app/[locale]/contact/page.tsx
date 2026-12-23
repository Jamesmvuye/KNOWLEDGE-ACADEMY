import { ClockIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ContactForm } from "@/components/forms/contact-form";
import { FormsProvider } from "@/components/forms/forms-provider";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { JsonLd } from "@/components/shared/json-ld";
import { MapEmbed } from "@/components/shared/map-embed";
import { PageHeader } from "@/components/shared/page-header";
import type { Locale } from "@/i18n/routing";
import { organizationJsonLd, pageMetadata, sameHref } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "ContactPage" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/contact"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations();
  const linkClass = "font-semibold text-copper-700 underline underline-offset-4";

  return (
    <>
      <JsonLd data={organizationJsonLd(locale, t("Metadata.description"))} />
      <PageHeader title={t("ContactPage.title")} intro={t("ContactPage.intro")} />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[22rem_1fr]">
        <div className="space-y-6">
          <ul className="space-y-5 rounded-xl border bg-card p-5">
            <li className="flex gap-3">
              <PhoneIcon className="mt-1 size-5 shrink-0 text-copper-600" aria-hidden="true" />
              <div>
                <h2 className="font-semibold">{t("ContactPage.phoneTitle")}</h2>
                <a href={siteConfig.phoneHref} className={linkClass}>
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <WhatsAppIcon className="mt-1 size-5 shrink-0 text-whatsapp" />
              <div>
                <h2 className="font-semibold">{t("ContactPage.whatsappTitle")}</h2>
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsapp, t("Contact.whatsappDefault"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <ClockIcon className="mt-1 size-5 shrink-0 text-copper-600" aria-hidden="true" />
              <div>
                <h2 className="font-semibold">{t("ContactPage.hoursTitle")}</h2>
                <p>{t("ContactPage.hours")}</p>
                <p className="text-sm text-muted-foreground">({t("ContactPage.hoursNote")})</p>
              </div>
            </li>
            <li className="flex gap-3">
              <MapPinIcon className="mt-1 size-5 shrink-0 text-copper-600" aria-hidden="true" />
              <div>
                <h2 className="font-semibold">{t("ContactPage.zoneTitle")}</h2>
                <p className="text-sm">
                  {t("ContactPage.zoneText", { communes: siteConfig.communes.join(", ") })}
                </p>
              </div>
            </li>
          </ul>

          <MapEmbed
            labels={{
              title: t("ContactPage.mapTitle"),
              button: t("ContactPage.mapButton"),
              note: t("ContactPage.mapNote"),
              open: t("ContactPage.mapOpen"),
              frameTitle: t("ContactPage.mapFrameTitle"),
            }}
          />
        </div>

        <section aria-labelledby="formulaire" className="rounded-xl border bg-card p-5 sm:p-8">
          <h2 id="formulaire" className="mb-6 text-2xl font-bold">
            {t("ContactPage.formTitle")}
          </h2>
          <FormsProvider>
            <ContactForm whatsapp={siteConfig.whatsapp} />
          </FormsProvider>
        </section>
      </div>
    </>
  );
}
