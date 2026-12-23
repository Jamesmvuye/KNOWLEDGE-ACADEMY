import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Logo } from "./logo";
import { WhatsAppIcon } from "./whatsapp-icon";

const linkClass =
  "rounded underline-offset-4 hover:underline focus-visible:ring-3 focus-visible:ring-white/60 focus-visible:outline-none";

export function SiteFooter() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    // pb-24 sur mobile : laisse la place aux boutons flottants.
    <footer className="bg-navy-900 pb-24 text-white/90 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo inverted />
          <p className="text-sm leading-relaxed text-white/80">{t("Footer.tagline")}</p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
            {t("Footer.contactTitle")}
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPinIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{t("Footer.location")}</span>
            </li>
            <li className="flex gap-2">
              <PhoneIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="sr-only">{t("Footer.phone")} : </span>
                <a href={siteConfig.phoneHref} className={linkClass}>
                  {siteConfig.phoneDisplay}
                </a>
              </span>
            </li>
            <li className="flex gap-2">
              <WhatsAppIcon className="mt-0.5 size-4 shrink-0" />
              <span>
                <span className="sr-only">{t("Footer.whatsapp")} : </span>
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsapp, t("Contact.whatsappDefault"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {siteConfig.phoneDisplay}
                </a>
              </span>
            </li>
            <li className="flex gap-2">
              <MailIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="sr-only">{t("Footer.email")} : </span>
                {siteConfig.email ? (
                  <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                    {siteConfig.email}
                  </a>
                ) : (
                  t("Common.toBeCompleted")
                )}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
            {t("Footer.zonesTitle")}
          </h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {siteConfig.communes.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-white uppercase">
            {t("Footer.socialTitle")}
          </h2>
          {siteConfig.social.length > 0 ? (
            <ul className="space-y-2 text-sm">
              {siteConfig.social.map((s) => (
                <li key={s.key}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-white/80">{t("Footer.socialSoon")}</p>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("Footer.rights", { year })}</p>
          <nav aria-label={t("Footer.linksTitle")}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <Link href="/faq" className={`${linkClass} inline-block py-2 text-sm`}>
                  {t("Nav.faq")}
                </Link>
              </li>
              <li>
                <Link href="/legal" className={`${linkClass} inline-block py-2 text-sm`}>
                  {t("Footer.legal")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={`${linkClass} inline-block py-2 text-sm`}>
                  {t("Footer.privacy")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
