import { PhoneIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** Bandeau de contact (appel + WhatsApp), en bas des pages publiques. */
export function ContactBand({ whatsappMessage }: { whatsappMessage?: string }) {
  const t = useTranslations();
  return (
    <section className="bg-navy-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">{t("ContactBand.title")}</h2>
          <p className="mt-2 text-white/85">
            {t("ContactBand.text", { phone: siteConfig.phoneDisplay })}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" variant="whatsapp">
            <a
              href={buildWhatsAppUrl(
                siteConfig.whatsapp,
                whatsappMessage ?? t("Contact.whatsappDefault"),
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-5" />
              {t("ContactBand.whatsapp")}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-navy-900">
            <a href={siteConfig.phoneHref}>
              <PhoneIcon aria-hidden="true" />
              {t("ContactBand.call")} {siteConfig.phoneDisplay}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
