"use client";

import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { Button } from "@/components/ui/button";

export function FormFooter({ hasErrors }: { hasErrors: boolean }) {
  const t = useTranslations("Forms");
  return (
    <div className="space-y-3">
      <p role="alert" className="text-sm font-medium text-destructive empty:hidden">
        {hasErrors ? t("errorSummary") : null}
      </p>
      <Button type="submit" size="lg" variant="whatsapp" className="w-full sm:w-auto">
        <WhatsAppIcon className="size-5" />
        {t("submit")}
      </Button>
      <p className="text-sm text-muted-foreground">{t("submitNote")}</p>
    </div>
  );
}
