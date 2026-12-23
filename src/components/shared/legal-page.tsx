import { useTranslations } from "next-intl";
import { PageHeader } from "./page-header";

/** Page de texte juridique (mentions légales, confidentialité). */
export function LegalPage({ namespace }: { namespace: "Legal" | "Privacy" }) {
  const t = useTranslations(namespace);
  const sections = t.raw("sections") as { title: string; text: string }[];

  return (
    <>
      <PageHeader title={t("title")} />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-10">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="mb-2 text-xl font-bold">{s.title}</h2>
            <p className="leading-relaxed">{s.text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
