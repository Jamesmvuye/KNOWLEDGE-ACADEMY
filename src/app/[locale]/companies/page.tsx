import {
  BanknoteIcon,
  Building2Icon,
  CheckIcon,
  ClipboardListIcon,
  HandHeartIcon,
  MonitorSmartphoneIcon,
  PickaxeIcon,
  SlidersHorizontalIcon,
  StoreIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { FormsProvider } from "@/components/forms/forms-provider";
import { QuoteForm } from "@/components/forms/quote-form";
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader, Section } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, sameHref } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/companies">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Companies" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/companies"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

const OFFER = [
  { key: "onsite", icon: Building2Icon },
  { key: "online", icon: MonitorSmartphoneIcon },
  { key: "custom", icon: SlidersHorizontalIcon },
  { key: "followup", icon: ClipboardListIcon },
] as const;

const SECTORS = [
  { key: "mining", icon: PickaxeIcon },
  { key: "ngo", icon: HandHeartIcon },
  { key: "bank", icon: BanknoteIcon },
  { key: "sme", icon: StoreIcon },
] as const;

export default function CompaniesPage({ params }: PageProps<"/[locale]/companies">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("Companies");
  const points = t.raw("languagesPoints") as string[];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")}>
        <Button asChild size="lg">
          <a href="#devis">{t("ctaQuote")}</a>
        </Button>
      </PageHeader>

      <Section title={t("offerTitle")}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OFFER.map(({ key, icon: Icon }) => (
            <li key={key} className="rounded-xl border bg-card p-5">
              <Icon className="mb-3 size-7 text-copper-600" aria-hidden="true" />
              <h3 className="font-semibold">{t(`offer.${key}.title`)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t(`offer.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("sectorsTitle")} className="bg-card">
        <ul className="grid gap-4 sm:grid-cols-2">
          {SECTORS.map(({ key, icon: Icon }) => (
            <li key={key} className="flex gap-4 rounded-xl border bg-background p-5">
              <Icon className="size-8 shrink-0 text-copper-600" aria-hidden="true" />
              <div>
                <h3 className="font-semibold">{t(`sectors.${key}.title`)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t(`sectors.${key}.text`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("languagesTitle")}>
        <div className="grid gap-6 lg:grid-cols-2">
          <p className="text-lg leading-relaxed">{t("languagesText")}</p>
          <ul className="space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <CheckIcon className="mt-0.5 size-5 shrink-0 text-teal-800" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="devis" title={t("formTitle")} className="scroll-mt-20 bg-card">
        <p className="-mt-3 mb-6 max-w-2xl text-muted-foreground">{t("formIntro")}</p>
        <div className="max-w-3xl rounded-xl border bg-background p-5 sm:p-8">
          <FormsProvider>
            <QuoteForm whatsapp={siteConfig.whatsapp} />
          </FormsProvider>
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
