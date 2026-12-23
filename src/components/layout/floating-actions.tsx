"use client";

import { PhoneIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PAGE_KEYS } from "./nav-items";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Boutons flottants, sur toutes les pages :
 * - WhatsApp (message prérempli avec le nom de la page) ;
 * - appel direct, sur mobile uniquement.
 */
export function FloatingActions() {
  const t = useTranslations();
  const pathname = usePathname();
  const params = useParams<{ domain?: string; course?: string; test?: string }>();
  // Pages de domaine et de formation : le chemin est rempli (ex. /courses/langues).
  const key = params.test
    ? "placementTest"
    : params.course
      ? "course"
      : params.domain
        ? "courses"
        : PAGE_KEYS[pathname];
  const page = t(`Pages.${key ?? "other"}`);
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsapp, t("Floating.message", { page }));

  const base =
    "flex size-14 items-center justify-center rounded-full text-white shadow-lg shadow-navy-900/25 transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-ring/50 focus-visible:outline-none";

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-center gap-3 print:hidden">
      <a
        href={siteConfig.phoneHref}
        aria-label={t("Floating.call")}
        className={`${base} bg-navy-900 md:hidden`}
      >
        <PhoneIcon className="size-6" aria-hidden="true" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("Floating.whatsapp")}
        className={`${base} bg-whatsapp hover:bg-whatsapp-hover`}
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </div>
  );
}
