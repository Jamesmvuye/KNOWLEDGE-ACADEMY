import { BarChart3Icon, LanguagesIcon, MonitorIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Accueil provisoire (Phase 1) : accroche, domaines et contacts.
 * La page d'accueil complète est prévue en Phase 2.
 */
export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();

  const domains = [
    { key: "languages", icon: LanguagesIcon, badge: "domain-languages" },
    { key: "office", icon: MonitorIcon, badge: "domain-office" },
    { key: "data", icon: BarChart3Icon, badge: "domain-data" },
  ] as const;

  return (
    <>
      <section className="border-b bg-linear-to-b from-copper-50 to-background">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="mb-4 text-sm font-semibold tracking-wider text-copper-700 uppercase">
            {t("Home.eyebrow")}
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight font-bold sm:text-5xl">
            {t("Home.title")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("Home.subtitle")}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            <li>
              <Badge variant="format">{t("Badges.mode.home")}</Badge>
            </li>
            <li>
              <Badge variant="format">{t("Badges.mode.office")}</Badge>
            </li>
            <li>
              <Badge variant="format">{t("Badges.mode.online")}</Badge>
            </li>
            <li>
              <Badge variant="format">{t("Badges.format.individual")}</Badge>
            </li>
            <li>
              <Badge variant="format">{t("Badges.format.group")}</Badge>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/book">{t("Home.ctaBook")}</Link>
            </Button>
            <Button asChild size="lg" variant="whatsapp">
              <a
                href={buildWhatsAppUrl(siteConfig.whatsapp, t("Contact.whatsappDefault"))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-5" />
                {t("Home.ctaWhatsApp")}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-6 text-2xl font-bold sm:text-3xl">{t("Home.domainsTitle")}</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {domains.map(({ key, icon: Icon, badge }) => (
            <li key={key}>
              <Card className="h-full">
                <CardHeader>
                  <Icon className="mb-2 size-8 text-copper-600" aria-hidden="true" />
                  <CardTitle className="text-lg">{t(`Home.domains.${key}`)}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-muted-foreground">{t(`Home.domains.${key}Text`)}</p>
                  <Badge variant={badge}>{t(`Badges.domain.${key}`)}</Badge>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        <p className="mt-10 rounded-xl border bg-card p-5 text-center">
          {t.rich("Home.notice", {
            number: siteConfig.phoneDisplay,
            phone: (chunks) => (
              <a
                href={siteConfig.phoneHref}
                className="font-semibold whitespace-nowrap text-copper-700 underline underline-offset-4"
              >
                {chunks}
              </a>
            ),
          })}
        </p>
      </section>
    </>
  );
}
