import {
  ArrowRightIcon,
  BarChart3Icon,
  BriefcaseIcon,
  Building2Icon,
  CalendarClockIcon,
  CarIcon,
  ClipboardCheckIcon,
  GraduationCapIcon,
  LanguagesIcon,
  MonitorIcon,
  MonitorSmartphoneIcon,
  QuoteIcon,
  SchoolIcon,
  UserCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { ContactBand } from "@/components/shared/contact-band";
import { DOMAIN_BADGE } from "@/components/shared/course-labels";
import { JsonLd } from "@/components/shared/json-ld";
import { Section } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DOMAINS, getCoursesByDomain } from "@/data/formations";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { organizationJsonLd, pageMetadata, sameHref } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return pageMetadata({
    locale,
    hrefs: sameHref("/"),
    title: t("title"),
    description: t("description"),
    absoluteTitle: true,
  });
}

const DOMAIN_ICONS = { languages: LanguagesIcon, office: MonitorIcon, data: BarChart3Icon };

const STRENGTHS = [
  { key: "trainers", icon: UserCheckIcon },
  { key: "flexible", icon: CalendarClockIcon },
  { key: "travel", icon: CarIcon },
  { key: "online", icon: MonitorSmartphoneIcon },
  { key: "test", icon: ClipboardCheckIcon },
] as const;

const AUDIENCES = [
  { key: "pupils", icon: SchoolIcon, href: "/students" },
  {
    key: "students",
    icon: GraduationCapIcon,
    href: { pathname: "/courses", query: { audience: "students" } },
  },
  {
    key: "professionals",
    icon: BriefcaseIcon,
    href: { pathname: "/courses", query: { audience: "professionals" } },
  },
  { key: "companies", icon: Building2Icon, href: "/companies" },
] as const;

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = use(params).locale as Locale;
  setRequestLocale(locale);
  const t = useTranslations();
  const testimonials = t.raw("Home.testimonials") as { quote: string; author: string }[];

  return (
    <>
      <JsonLd data={organizationJsonLd(locale, t("Metadata.description"))} />

      <section className="border-b bg-linear-to-b from-copper-50 to-background">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="mb-4 text-sm font-semibold tracking-wider text-copper-700 uppercase">
            {t("Home.eyebrow")}
          </p>
          <h1 className="max-w-3xl text-3xl leading-tight font-bold sm:text-5xl">
            {t("Home.title")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{t("Home.subtitle")}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {(["home", "office", "online"] as const).map((m) => (
              <li key={m}>
                <Badge variant="format">{t(`Labels.mode.${m}`)}</Badge>
              </li>
            ))}
            {(["individual", "group"] as const).map((f) => (
              <li key={f}>
                <Badge variant="format">{t(`Labels.format.${f}`)}</Badge>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg">
              <Link href="/book">{t("Home.ctaBook")}</Link>
            </Button>
            <Button asChild size="lg" variant="whatsapp">
              <a
                href={buildWhatsAppUrl(siteConfig.whatsapp, t("Contact.whatsappDefault"))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-5" />
                {t("Home.ctaWhatsApp")}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/courses">{t("Home.ctaCourses")}</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section title={t("Home.domainsTitle")}>
        <p className="-mt-3 mb-6 text-muted-foreground">{t("Home.domainsIntro")}</p>
        <ul className="grid gap-4 md:grid-cols-3">
          {DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id];
            const count = getCoursesByDomain(domain.id).length;
            return (
              <li key={domain.id}>
                <article className="relative flex h-full flex-col rounded-xl border bg-card p-6 shadow-xs transition-shadow focus-within:ring-3 focus-within:ring-ring/50 hover:shadow-md">
                  <Icon className="mb-3 size-8 text-copper-600" aria-hidden="true" />
                  <h3 className="text-xl font-semibold">
                    <Link
                      href={{
                        pathname: "/courses/[domain]",
                        params: { domain: domain.slug[locale] },
                      }}
                      className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none"
                    >
                      {domain.name[locale]}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{domain.description[locale]}</p>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <Badge variant={DOMAIN_BADGE[domain.id]}>
                      {t("Home.domainCount", { count })}
                    </Badge>
                    <span
                      className="inline-flex items-center gap-1 text-sm font-semibold text-copper-700"
                      aria-hidden="true"
                    >
                      {t("Home.domainLink")}
                      <ArrowRightIcon className="size-4" />
                    </span>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title={t("Home.strengthsTitle")} className="bg-card">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {STRENGTHS.map(({ key, icon: Icon }) => (
            <li key={key}>
              <Icon className="mb-3 size-7 text-copper-600" aria-hidden="true" />
              <h3 className="font-semibold">{t(`Home.strengths.${key}.title`)}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {t(`Home.strengths.${key}.text`)}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("Home.howTitle")}>
        <ol className="grid gap-4 md:grid-cols-3">
          {(["one", "two", "three"] as const).map((step, i) => (
            <li key={step} className="rounded-xl border bg-card p-6">
              <span
                className="mb-3 inline-flex size-10 items-center justify-center rounded-full bg-copper-600 text-lg font-bold text-white"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <h3 className="text-lg font-semibold">{t(`Home.steps.${step}.title`)}</h3>
              <p className="mt-1 text-muted-foreground">{t(`Home.steps.${step}.text`)}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t("Home.audiencesTitle")} className="bg-card">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map(({ key, icon: Icon, href }) => (
            <li key={key}>
              <Link
                href={href}
                className="flex h-full flex-col rounded-xl border bg-background p-5 transition-shadow hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <Icon className="mb-3 size-7 text-copper-600" aria-hidden="true" />
                <span className="font-semibold text-navy-900">
                  {t(`Home.audiences.${key}.title`)}
                </span>
                <span className="mt-1 text-sm text-muted-foreground">
                  {t(`Home.audiences.${key}.text`)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t("Home.testimonialsTitle")}>
        <ul className="grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <li key={item.author}>
              <figure className="flex h-full flex-col rounded-xl border bg-card p-6">
                <Badge variant="format" className="mb-3 self-start">
                  {t("Home.sampleBadge")}
                </Badge>
                <QuoteIcon className="mb-2 size-6 text-copper-600" aria-hidden="true" />
                <blockquote className="flex-1 text-navy-900">{item.quote}</blockquote>
                <figcaption className="mt-4 text-sm text-muted-foreground">
                  {item.author}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">{t("Home.testimonialsNote")}</p>
      </Section>

      <section className="px-4 pb-14">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 rounded-2xl bg-copper-50 p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">{t("Home.testCtaTitle")}</h2>
            <p className="mt-2 max-w-2xl text-copper-800">{t("Home.testCtaText")}</p>
          </div>
          <Button asChild size="lg">
            <Link href="/placement-test">{t("Home.testCtaButton")}</Link>
          </Button>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
