"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";

/** Démonstrations interactives : champs de formulaire, modale, notifications. */
export function DesignSystemDemos() {
  const t = useTranslations();
  const modes = ["home", "office", "online"] as const;

  return (
    <>
      {/* Les notifications ne sont chargées que sur les pages qui en affichent. */}
      <Toaster position="top-center" />
      <section aria-labelledby="ds-forms" className="space-y-4">
        <h2 id="ds-forms" className="text-2xl font-bold">
          {t("DesignSystem.forms")}
        </h2>
        <form className="grid max-w-xl gap-5" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-2">
            <Label htmlFor="ds-name">{t("DesignSystem.nameLabel")}</Label>
            <Input
              id="ds-name"
              autoComplete="name"
              placeholder={t("DesignSystem.namePlaceholder")}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="ds-phone">{t("DesignSystem.phoneLabel")}</Label>
            <Input
              id="ds-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder={t("DesignSystem.phonePlaceholder")}
              defaultValue="0123"
              aria-invalid="true"
              aria-describedby="ds-phone-error"
            />
            <p id="ds-phone-error" className="text-sm font-medium text-destructive">
              {t("DesignSystem.phoneError")}
            </p>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="ds-commune">{t("DesignSystem.communeLabel")}</Label>
            <Select>
              <SelectTrigger id="ds-commune" className="w-full">
                <SelectValue placeholder={t("DesignSystem.communePlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                {siteConfig.communes.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="ds-landmark">{t("DesignSystem.landmarkLabel")}</Label>
            <Textarea
              id="ds-landmark"
              rows={3}
              placeholder={t("DesignSystem.landmarkPlaceholder")}
            />
          </div>

          <fieldset className="grid gap-3">
            <legend className="mb-1 text-sm font-medium">{t("DesignSystem.modeLabel")}</legend>
            <RadioGroup defaultValue="home">
              {modes.map((m) => (
                <div key={m} className="flex items-center gap-3">
                  <RadioGroupItem value={m} id={`ds-mode-${m}`} />
                  <Label htmlFor={`ds-mode-${m}`} className="font-normal">
                    {t(`Labels.mode.${m}`)}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </fieldset>

          <div className="flex items-start gap-3">
            <Checkbox id="ds-consent" className="mt-0.5" />
            <Label htmlFor="ds-consent" className="leading-snug font-normal">
              {t("DesignSystem.consentLabel")}
            </Label>
          </div>
        </form>
      </section>

      <section aria-labelledby="ds-dialogs" className="space-y-4">
        <h2 id="ds-dialogs" className="text-2xl font-bold">
          {t("DesignSystem.dialogs")}
        </h2>
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">{t("DesignSystem.openDialog")}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("DesignSystem.dialogTitle")}</DialogTitle>
                <DialogDescription>{t("DesignSystem.dialogDescription")}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">{t("DesignSystem.dialogCancel")}</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>{t("DesignSystem.dialogConfirm")}</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            variant="secondary"
            onClick={() =>
              toast.success(t("DesignSystem.toastSuccess"), {
                description: t("DesignSystem.toastSuccessText"),
              })
            }
          >
            {t("DesignSystem.showToast")}
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error(t("DesignSystem.toastError"), {
                description: t("DesignSystem.toastErrorText"),
              })
            }
          >
            {t("DesignSystem.showErrorToast")}
          </Button>
        </div>
      </section>
    </>
  );
}
