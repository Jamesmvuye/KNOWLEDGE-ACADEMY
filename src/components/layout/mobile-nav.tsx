"use client";

import { MenuIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { LanguageSwitcher } from "./language-switcher";
import { NAV_ITEMS } from "./nav-items";
import { WhatsAppIcon } from "./whatsapp-icon";

/**
 * Menu mobile : panneau latéral basé sur l'élément HTML natif <dialog>.
 * Le navigateur gère la modale, le piège du focus et la touche Échap :
 * aucune bibliothèque à télécharger (budget de poids, voir PROJET.md §5.5).
 */
export function MobileNav() {
  const t = useTranslations();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label={t("Header.openMenu")}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <MenuIcon className="size-6" />
      </Button>

      <dialog
        ref={dialogRef}
        aria-labelledby="mobile-menu-title"
        // Un clic sur le fond assombri ferme le menu.
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-[85vw] max-w-sm flex-col border-0 bg-background p-0 text-foreground shadow-xl backdrop:bg-navy-900/50 open:flex"
      >
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 id="mobile-menu-title" className="text-lg font-semibold">
            {t("Header.menuTitle")}
          </h2>
          <Button variant="ghost" size="icon" aria-label={t("Header.closeMenu")} onClick={close}>
            <XIcon className="size-6" />
          </Button>
        </div>

        <nav aria-label={t("Header.mainNav")} className="flex flex-col p-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-navy-900 hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {t(`Nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-3 border-t p-4">
          <LanguageSwitcher />
          <Button asChild size="lg">
            <Link href="/book" onClick={close}>
              {t("Nav.book")}
            </Link>
          </Button>
          <Button asChild size="lg" variant="whatsapp">
            <a
              href={buildWhatsAppUrl(siteConfig.whatsapp, t("Contact.whatsappDefault"))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp
            </a>
          </Button>
        </div>
      </dialog>
    </>
  );
}
