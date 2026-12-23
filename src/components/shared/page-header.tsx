import type { ReactNode } from "react";

/** En-tête de page : surtitre facultatif, titre H1, introduction et actions. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
  before,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
  /** Contenu au-dessus du titre (fil d'Ariane). */
  before?: ReactNode;
}) {
  return (
    <section className="border-b bg-linear-to-b from-copper-50 to-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {before}
        {eyebrow ? (
          <p className="mb-3 text-sm font-semibold tracking-wider text-copper-700 uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-3xl text-3xl leading-tight font-bold sm:text-4xl">{title}</h1>
        {intro ? <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{intro}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}

export function Section({
  title,
  id,
  children,
  className,
}: {
  title?: string;
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto max-w-6xl px-4 py-12">
        {title ? <h2 className="mb-6 text-2xl font-bold sm:text-3xl">{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}

/** Bandeau « contenu provisoire » (décision D2.7, à propos, témoignages…). */
export function ProvisionalNotice({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-copper-600/50 bg-copper-50 px-4 py-3 text-sm text-copper-800">
      {children}
    </p>
  );
}
