import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader, ProvisionalNotice, Section } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, sameHref } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/placement-test">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "PlacementTest" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/placement-test"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/** Page d'information (décision D2.4) : le test en ligne arrive en Phase 4. */
export default function PlacementTestPage({ params }: PageProps<"/[locale]/placement-test">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("PlacementTest");
  const steps = t.raw("steps") as { title: string; text: string }[];
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsapp, t("whatsappMessage"));

  const cta = (
    <Button asChild size="lg" variant="whatsapp">
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className="size-5" />
        {t("cta")}
      </a>
    </Button>
  );

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")}>
        {cta}
      </PageHeader>

      <Section title={t("howTitle")}>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-xl border bg-card p-6">
              <span
                className="mb-3 inline-flex size-10 items-center justify-center rounded-full bg-copper-600 text-lg font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t("domainsTitle")} className="bg-card">
        <p className="max-w-3xl text-lg">{t("domainsText")}</p>
        <div className="mt-6 max-w-3xl">
          <ProvisionalNotice>{t("soon")}</ProvisionalNotice>
        </div>
        <div className="mt-6">{cta}</div>
      </Section>

      <ContactBand whatsappMessage={t("whatsappMessage")} />
    </>
  );
}
