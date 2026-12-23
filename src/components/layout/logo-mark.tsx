import { cn } from "@/lib/utils";

/**
 * Pastille « K » du logo provisoire (cuivre, lettre blanche).
 * Même dessin que les icônes PWA (scripts/generate-icons.mjs) et que src/app/icon.svg.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" className={cn("size-9 shrink-0", className)}>
      <rect width="512" height="512" rx="112" fill="#B4531B" />
      <path
        d="M168 128v256M344 128 200 272M236 240l120 144"
        stroke="#fff"
        strokeWidth="64"
        strokeLinecap="square"
        fill="none"
      />
    </svg>
  );
}
