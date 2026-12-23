import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo-mark";

/** Logo texte provisoire « Knowledge Academy » (aucune image à télécharger). */
export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  const t = useTranslations("Header");

  return (
    <Link
      href="/"
      aria-label={t("homeLink")}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
        className,
      )}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[1.05rem] font-bold tracking-tight",
            inverted ? "text-white" : "text-navy-900",
          )}
        >
          Knowledge
        </span>
        <span
          className={cn(
            "text-[0.7rem] font-semibold tracking-[0.2em] uppercase",
            inverted ? "text-copper-50" : "text-copper-700",
          )}
        >
          Academy
        </span>
      </span>
    </Link>
  );
}
