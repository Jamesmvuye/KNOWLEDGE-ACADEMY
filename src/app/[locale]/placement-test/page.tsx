import { ArrowRightIcon, BarChart3Icon, LanguagesIcon, MonitorIcon } from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader, Section } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { PLACEMENT_TESTS, type PlacementTest } from "@/data/placement";
import { testLength } from "@/features/placement-test/scoring";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, sameHref } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/placement-test">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "PlacementTest" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/placement-test"),
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

function iconOf(test: PlacementTest) {
  if (test.kind === "language") return LanguagesIcon;
  return test.domain === "office" ? MonitorIcon : BarChart3Icon;
}

/** Accueil du test de niveau : choix du test (corrigé automatiquement en ligne). */
export default function PlacementTestPage({ params }: PageProps<"/[locale]/placement-test">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations("PlacementTest");
  const steps = t.raw("steps") as { title: string; text: string }[];

  const groups = [
    { title: t("languageGroup"), tests: PLACEMENT_TESTS.filter((x) => x.kind === "language") },
    { title: t("skillsGroup"), tests: PLACEMENT_TESTS.filter((x) => x.kind === "skills") },
  ];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} intro={t("intro")}>
        <Button asChild size="lg">
          <a href="#tests">{t("chooseTitle")}</a>
        </Button>
      </PageHeader>

      <Section title={t("howTitle")}>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-xl border bg-card p-6">
              <span
                className="mb-3 inline-flex size-10 items-center justify-center rounded-full bg-copper-600 text-lg font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="tests" title={t("chooseTitle")} className="scroll-mt-20 bg-card">
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-lg font-semibold text-copper-700">{group.title}</h3>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.tests.map((test) => {
                  const Icon = iconOf(test);
                  const count = testLength(test);
                  return (
                    <li key={test.id}>
                      <article className="relative flex h-full flex-col rounded-xl border bg-background p-5 transition-shadow focus-within:ring-3 focus-within:ring-ring/50 hover:shadow-md">
                        <Icon className="mb-3 size-7 text-copper-600" aria-hidden="true" />
                        <h4 className="text-lg font-semibold">
                          <Link
                            href={{
                              pathname: "/placement-test/[test]",
                              params: { test: test.slug[locale] },
                            }}
                            className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none"
                          >
                            {test.name[locale]}
                          </Link>
                        </h4>
                        <p className="mt-1 flex-1 text-sm text-muted-foreground">
                          {t("questions", { count })} ·{" "}
                          {t("minutes", { minutes: Math.ceil(count / 2) })}
                        </p>
                        <span
                          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-copper-700"
                          aria-hidden="true"
                        >
                          {t("startTest")}
                          <ArrowRightIcon className="size-4" />
                        </span>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <ContactBand whatsappMessage={t("whatsappMessage")} />
    </>
  );
}
