import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, useMessages, useTranslations } from "next-intl";
import { pickMessages } from "@/i18n/client-messages";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { LogoMark } from "@/components/layout/logo-mark";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DesignSystemDemos } from "./demos";

/**
 * Vitrine interne du design system (non indexée).
 * Désactivable en production avec DISABLE_DESIGN_SYSTEM=true (voir .env.example).
 */

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/design-system">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "DesignSystem" });
  return { title: t("metaTitle"), robots: { index: false, follow: false } };
}

const COLORS = [
  {
    name: "Cuivre / Copper 600",
    hex: "#B4531B",
    className: "bg-copper-600 text-white",
    ratio: "5,0",
  },
  {
    name: "Cuivre / Copper 700",
    hex: "#9A4215",
    className: "bg-copper-700 text-white",
    ratio: "6,6",
  },
  {
    name: "Cuivre clair / Copper 50",
    hex: "#FBEFE6",
    className: "bg-copper-50 text-copper-800",
    ratio: "6,9",
  },
  {
    name: "Bleu nuit / Navy 900",
    hex: "#14213D",
    className: "bg-navy-900 text-white",
    ratio: "16",
  },
  {
    name: "Fond / Background",
    hex: "#FBF8F4",
    className: "bg-background text-navy-900 border",
    ratio: "15",
  },
  {
    name: "Texte secondaire / Muted",
    hex: "#5B6475",
    className: "bg-card text-muted-foreground border",
    ratio: "5,6",
  },
  { name: "WhatsApp", hex: "#0E7A4F", className: "bg-whatsapp text-white", ratio: "5,4" },
  { name: "Danger", hex: "#B42318", className: "bg-destructive text-white", ratio: "6,6" },
];

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export default function DesignSystemPage({ params }: PageProps<"/[locale]/design-system">) {
  if (process.env.DISABLE_DESIGN_SYSTEM === "true") notFound();
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations();
  const messages = useMessages();

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold sm:text-4xl">{t("DesignSystem.title")}</h1>
        <p className="text-muted-foreground">{t("DesignSystem.intro")}</p>
      </header>

      <section aria-labelledby="ds-logo" className="space-y-4">
        <h2 id="ds-logo" className="text-2xl font-bold">
          {t("DesignSystem.logo")}
        </h2>
        <div className="flex items-center gap-4">
          <LogoMark className="size-16" />
          <span className="flex flex-col leading-none">
            <span className="text-2xl font-bold text-navy-900">Knowledge</span>
            <span className="text-sm font-semibold tracking-[0.2em] text-copper-700 uppercase">
              Academy
            </span>
          </span>
        </div>
      </section>

      <section aria-labelledby="ds-colors" className="space-y-4">
        <h2 id="ds-colors" className="text-2xl font-bold">
          {t("DesignSystem.colors")}
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COLORS.map((c) => (
            <li
              key={c.hex}
              className={`flex min-h-28 flex-col justify-end rounded-xl p-3 ${c.className}`}
            >
              <span className="text-sm font-semibold">{c.name}</span>
              <span className="font-mono text-xs">{c.hex}</span>
              <span className="text-xs">{t("DesignSystem.contrast", { ratio: c.ratio })}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ds-type" className="space-y-3">
        <h2 id="ds-type" className="text-2xl font-bold">
          {t("DesignSystem.typography")}
        </h2>
        <p className="text-3xl font-bold text-navy-900 sm:text-4xl">
          {t("DesignSystem.sampleHeading1")}
        </p>
        <p className="text-2xl font-bold text-navy-900">{t("DesignSystem.sampleHeading2")}</p>
        <p className="text-lg font-semibold text-navy-900">{t("DesignSystem.sampleHeading3")}</p>
        <p>{t("DesignSystem.sampleBody")}</p>
        <p className="text-sm text-muted-foreground">{t("DesignSystem.sampleMuted")}</p>
      </section>

      <section aria-labelledby="ds-buttons" className="space-y-4">
        <h2 id="ds-buttons" className="text-2xl font-bold">
          {t("DesignSystem.buttons")}
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button>{t("DesignSystem.primary")}</Button>
          <Button variant="secondary">{t("DesignSystem.secondary")}</Button>
          <Button variant="outline">{t("DesignSystem.outline")}</Button>
          <Button variant="ghost">{t("DesignSystem.ghost")}</Button>
          <Button variant="link">{t("DesignSystem.link")}</Button>
          <Button variant="destructive">{t("DesignSystem.destructive")}</Button>
          <Button variant="whatsapp">
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </Button>
          <Button disabled>{t("DesignSystem.disabled")}</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">{t("DesignSystem.small")}</Button>
          <Button>{t("DesignSystem.primary")}</Button>
          <Button size="lg">{t("DesignSystem.large")}</Button>
        </div>
      </section>

      <section aria-labelledby="ds-badges" className="space-y-4">
        <h2 id="ds-badges" className="text-2xl font-bold">
          {t("DesignSystem.badges")}
        </h2>
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground">
            {t("DesignSystem.domainBadges")}
          </h3>
          <div className="flex flex-wrap gap-2">
            <Badge variant="domain-languages">{t("Badges.domain.languages")}</Badge>
            <Badge variant="domain-office">{t("Badges.domain.office")}</Badge>
            <Badge variant="domain-data">{t("Badges.domain.data")}</Badge>
          </div>
          <h3 className="text-sm font-semibold text-muted-foreground">
            {t("DesignSystem.levelBadges")}
          </h3>
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((l) => (
              <Badge key={l} variant="level">
                {l}
              </Badge>
            ))}
          </div>
          <h3 className="text-sm font-semibold text-muted-foreground">
            {t("DesignSystem.formatBadges")}
          </h3>
          <div className="flex flex-wrap gap-2">
            <Badge variant="format">{t("Badges.mode.home")}</Badge>
            <Badge variant="format">{t("Badges.mode.office")}</Badge>
            <Badge variant="format">{t("Badges.mode.online")}</Badge>
            <Badge variant="format">{t("Badges.format.individual")}</Badge>
            <Badge variant="format">{t("Badges.format.group")}</Badge>
          </div>
        </div>
      </section>

      <section aria-labelledby="ds-cards" className="space-y-4">
        <h2 id="ds-cards" className="text-2xl font-bold">
          {t("DesignSystem.cards")}
        </h2>
        <Card className="max-w-sm">
          <CardHeader>
            <div className="mb-2 flex gap-2">
              <Badge variant="domain-languages">{t("Badges.domain.languages")}</Badge>
              <Badge variant="level">A1 – C2</Badge>
            </div>
            <CardTitle>{t("DesignSystem.cardTitle")}</CardTitle>
            <CardDescription>{t("DesignSystem.cardDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{t("DesignSystem.cardBody")}</p>
          </CardContent>
          <CardFooter>
            <Button className="w-full">{t("DesignSystem.cardAction")}</Button>
          </CardFooter>
        </Card>
      </section>

      {/* Seuls les textes des démonstrations interactives sont envoyés au navigateur. */}
      <NextIntlClientProvider messages={pickMessages(messages, ["DesignSystem", "Badges"])}>
        <DesignSystemDemos />
      </NextIntlClientProvider>
    </div>
  );
}
