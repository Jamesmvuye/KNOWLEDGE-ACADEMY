import { CompassIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** Page 404 aux couleurs du site, en FR et EN, avec un accès direct à WhatsApp. */
export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      <CompassIcon className="mb-6 size-14 text-copper-600" aria-hidden="true" />
      <h1 className="text-2xl font-bold sm:text-3xl">{t("title")}</h1>
      <p className="mt-4 text-muted-foreground">{t("text")}</p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button asChild size="lg">
          <Link href="/">{t("home")}</Link>
        </Button>
        <Button asChild size="lg" variant="whatsapp">
          <a
            href={buildWhatsAppUrl(siteConfig.whatsapp, t("whatsappMessage"))}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="size-5" />
            {t("whatsapp")}
          </a>
        </Button>
      </div>
    </section>
  );
}
