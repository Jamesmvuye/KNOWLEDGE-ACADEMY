"use client";

import { CalendarDaysIcon, PhoneIcon, RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { SelectField, TextField } from "@/components/forms/fields";
import { WhatsAppIcon } from "@/components/layout/whatsapp-icon";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/data/types";
import {
  type PlacementTest,
  type Profile,
  type QuizQuestion,
  type SkillsTest,
  txt,
} from "@/data/placement/types";
import { Link } from "@/i18n/navigation";
import { formatDrcPhone, normalizeDrcPhone } from "@/lib/phone";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  type Answers,
  answeredCount,
  blocksFor,
  languageResult,
  maxQuestions,
  nextQuestion,
  profilesOf,
  skillsResult,
} from "./scoring";

export type CourseLink = { title: string; domainSlug: string; slug: string };

type Props = {
  test: PlacementTest;
  testName: string;
  locale: Locale;
  whatsapp: string;
  phoneHref: string;
  /** Titres et adresses des formations qui peuvent être conseillées. */
  courses: Record<string, CourseLink>;
  /** Formations proposées dans le test de compétences (bureautique ou analyse). */
  courseOptions: { value: string; label: string }[];
};

type Contact = { name: string; phone: string; email: string };
type Skills = { courseId: string; comfort: number; self: number };
type Saved = { profile: Profile; answers: Answers; skills: Skills | null };
type Stage = "intro" | "skills" | "quiz";

const storageKey = (id: string) => `ka-test-${id}`;

function loadSaved(id: string): Saved | null {
  try {
    const raw = window.localStorage.getItem(storageKey(id));
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

function save(id: string, state: Saved) {
  try {
    window.localStorage.setItem(storageKey(id), JSON.stringify(state));
  } catch {
    // Stockage indisponible (navigation privée) : le test continue sans sauvegarde.
  }
}

function clearSaved(id: string) {
  try {
    window.localStorage.removeItem(storageKey(id));
  } catch {
    // ignoré
  }
}

/**
 * Test de niveau en ligne, corrigé automatiquement dans le navigateur.
 * Les réponses sont gardées sur l'appareil (coupure de réseau) ; rien n'est envoyé
 * au site : le visiteur transmet lui-même son résultat par WhatsApp.
 */
export function PlacementQuiz(props: Props) {
  const { test } = props;
  const t = useTranslations("Quiz");
  const tf = useTranslations("Forms");
  const tl = useTranslations("Labels");

  const [stage, setStage] = useState<Stage>("intro");
  const [profile, setProfile] = useState<Profile>("adult");
  const [contact, setContact] = useState<Contact>({ name: "", phone: "", email: "" });
  const [answers, setAnswers] = useState<Answers>({});
  const [skills, setSkills] = useState<Skills | null>(null);
  const [resumed, setResumed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phoneRaw = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const chosen = (String(data.get("profile") ?? "adult") as Profile) || "adult";
    const phone = normalizeDrcPhone(phoneRaw);

    const next: Record<string, string> = {};
    if (!name) next.name = tf("required");
    if (!phoneRaw) next.phone = tf("required");
    else if (!phone) next.phone = tf("phoneInvalid");
    if (!data.get("consent")) next.consent = t("consentRequired");
    setErrors(next);
    if (Object.keys(next).length) {
      const first = ["name", "phone", "consent"].find((k) => next[k]);
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setContact({ name, phone: formatDrcPhone(phone!), email });
    setProfile(chosen);

    // Reprise après une coupure : mêmes réponses si le profil n'a pas changé.
    const saved = loadSaved(test.id);
    if (saved && saved.profile === chosen && Object.keys(saved.answers).length > 0) {
      setAnswers(saved.answers);
      setSkills(saved.skills);
      setResumed(true);
      setStage(test.kind === "skills" && !saved.skills ? "skills" : "quiz");
      return;
    }
    setAnswers({});
    setSkills(null);
    setResumed(false);
    setStage(test.kind === "skills" ? "skills" : "quiz");
  }

  function saveSkills(value: Skills) {
    setSkills(value);
    save(test.id, { profile, answers, skills: value });
    setStage("quiz");
  }

  function answer(questionId: string, choice: number) {
    const nextAnswers = { ...answers, [questionId]: choice };
    setAnswers(nextAnswers);
    const finished =
      test.kind === "language"
        ? nextQuestion(blocksFor(test, profile), nextAnswers) === null
        : test.practical.every((q) => q.id in nextAnswers);
    // Test terminé : la sauvegarde n'est plus utile.
    if (finished) clearSaved(test.id);
    else save(test.id, { profile, answers: nextAnswers, skills });
  }

  function restart() {
    clearSaved(test.id);
    setAnswers({});
    setSkills(null);
    setResumed(false);
    setStage("intro");
  }

  if (stage === "intro") {
    return (
      <IntroStep
        test={test}
        errors={errors}
        defaults={contact}
        defaultProfile={profile}
        onSubmit={start}
      />
    );
  }

  if (stage === "skills" || (test.kind === "skills" && !skills)) {
    return <SkillsStep courseOptions={props.courseOptions} onDone={saveSkills} />;
  }

  // Question en cours, ou résultat si le test est terminé.
  let current: QuizQuestion | null;
  let position: number;
  let total: number;
  let levelLabel: string | null = null;

  if (test.kind === "language") {
    const blocks = blocksFor(test, profile);
    current = nextQuestion(blocks, answers);
    position = answeredCount(blocks, answers) + 1;
    total = maxQuestions(blocks);
    const block = blocks.find((b) => b.questions.some((q) => q.id === current?.id));
    if (block) {
      levelLabel =
        test.scale === "cefr"
          ? block.level
          : tl(`level.${block.level as "beginner" | "intermediate" | "advanced"}`);
    }
  } else {
    current = test.practical.find((q) => !(q.id in answers)) ?? null;
    position = Object.keys(answers).length + 1;
    total = test.practical.length;
  }

  if (!current) {
    return (
      <ResultView
        {...props}
        profile={profile}
        contact={contact}
        answers={answers}
        skills={skills}
        onRestart={restart}
      />
    );
  }

  return (
    <QuestionStep
      key={current.id}
      question={current}
      locale={props.locale}
      position={position}
      total={total}
      levelLabel={levelLabel}
      isSkills={test.kind === "skills"}
      resumed={resumed && position > 1}
      onAnswer={(choice) => answer(current!.id, choice)}
    />
  );
}

function IntroStep({
  test,
  errors,
  defaults,
  defaultProfile,
  onSubmit,
}: {
  test: PlacementTest;
  errors: Record<string, string>;
  defaults: Contact;
  defaultProfile: Profile;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}) {
  const t = useTranslations("Quiz");
  const tf = useTranslations("Forms");
  const profiles = test.kind === "language" ? profilesOf(test) : [];

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {profiles.length > 1 ? (
        <fieldset className="space-y-3">
          <legend className="mb-2 text-lg font-semibold text-navy-900">{t("profileTitle")}</legend>
          {profiles.map((p) => (
            <label
              key={p}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border bg-background px-4 py-2 has-checked:border-copper-600 has-checked:bg-copper-50"
            >
              <input
                type="radio"
                name="profile"
                value={p}
                defaultChecked={p === defaultProfile}
                className="size-5 accent-copper-600"
              />
              <span>{t(`profiles.${p}`)}</span>
            </label>
          ))}
        </fieldset>
      ) : null}

      <fieldset className="space-y-4">
        <legend className="text-lg font-semibold text-navy-900">{t("contactTitle")}</legend>
        <p className="text-sm text-muted-foreground">{t("contactIntro")}</p>
        <TextField
          name="name"
          label={tf("name")}
          required
          autoComplete="name"
          defaultValue={defaults.name}
          error={errors.name}
        />
        <TextField
          name="phone"
          label={tf("phone")}
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          hint={tf("phoneHint")}
          defaultValue={defaults.phone}
          error={errors.phone}
        />
        <TextField
          name="email"
          label={tf("email")}
          type="email"
          autoComplete="email"
          defaultValue={defaults.email}
        />
        <div className="space-y-1">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              className="mt-0.5 size-5 shrink-0 accent-copper-600"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <span>{t("consent")}</span>
          </label>
          {errors.consent ? (
            <p id="consent-error" className="text-sm font-medium text-destructive">
              {errors.consent}
            </p>
          ) : null}
        </div>
      </fieldset>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        {t("start")}
      </Button>
    </form>
  );
}

function ChoiceList({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: string[];
  value: number | null;
  onChange: (index: number) => void;
}) {
  return (
    <div className="space-y-3">
      {options.map((label, i) => (
        <label
          key={i}
          className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border bg-background px-4 py-2 transition-colors hover:bg-muted has-checked:border-copper-600 has-checked:bg-copper-50"
        >
          <input
            type="radio"
            name={name}
            value={i}
            checked={value === i}
            onChange={() => onChange(i)}
            className="size-5 shrink-0 accent-copper-600"
          />
          <span className="text-base">{label}</span>
        </label>
      ))}
    </div>
  );
}

function SkillsStep({
  courseOptions,
  onDone,
}: {
  courseOptions: { value: string; label: string }[];
  onDone: (skills: Skills) => void;
}) {
  const t = useTranslations("Quiz");
  const tf = useTranslations("Forms");
  const [courseId, setCourseId] = useState("");
  const [comfort, setComfort] = useState<number | null>(null);
  const [self, setSelf] = useState<number | null>(null);
  const [error, setError] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!courseId || comfort === null || self === null) {
      setError(true);
      return;
    }
    onDone({ courseId, comfort, self });
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <h2 className="text-xl font-bold">{t("skillsTitle")}</h2>
      <SelectField
        name="courseId"
        label={t("skillsCourse")}
        required
        placeholder={tf("choose")}
        options={courseOptions}
        value={courseId}
        onChange={(e) => setCourseId(e.target.value)}
      />
      <fieldset>
        <legend className="mb-3 font-semibold text-navy-900">{t("comfortQuestion")}</legend>
        <ChoiceList
          name="comfort"
          options={t.raw("comfort") as string[]}
          value={comfort}
          onChange={setComfort}
        />
      </fieldset>
      <fieldset>
        <legend className="mb-3 font-semibold text-navy-900">{t("selfQuestion")}</legend>
        <ChoiceList
          name="self"
          options={t.raw("self") as string[]}
          value={self}
          onChange={setSelf}
        />
      </fieldset>
      <p role="alert" className="text-sm font-medium text-destructive empty:hidden">
        {error ? t("chooseAnswer") : null}
      </p>
      <Button type="submit" size="lg">
        {t("continue")}
      </Button>
    </form>
  );
}

function QuestionStep({
  question,
  locale,
  position,
  total,
  levelLabel,
  isSkills,
  resumed,
  onAnswer,
}: {
  question: QuizQuestion;
  locale: Locale;
  position: number;
  total: number;
  levelLabel: string | null;
  isSkills: boolean;
  resumed: boolean;
  onAnswer: (choice: number) => void;
}) {
  const t = useTranslations("Quiz");
  const [choice, setChoice] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const legendRef = useRef<HTMLLegendElement>(null);

  // À chaque nouvelle question, on place le focus sur l'énoncé (lecteurs d'écran, clavier).
  useEffect(() => {
    if (position > 1) legendRef.current?.focus();
  }, [position]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (choice === null) {
      setError(true);
      return;
    }
    onAnswer(choice);
  }

  const percent = Math.min(100, Math.round(((position - 1) / total) * 100));

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {resumed ? (
        <p className="rounded-lg bg-teal-50 px-4 py-3 text-sm text-teal-800">{t("resumed")}</p>
      ) : null}
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <span>{t(isSkills ? "progressSkills" : "progress", { current: position, total })}</span>
          {levelLabel ? (
            <span className="font-semibold text-navy-900">
              {t("levelBlock", { level: levelLabel })}
            </span>
          ) : isSkills ? (
            <span className="font-semibold text-navy-900">{t("practicalTitle")}</span>
          ) : null}
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-sand-50"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
        >
          <div
            className="h-full rounded-full bg-copper-600 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <fieldset>
        <legend
          ref={legendRef}
          tabIndex={-1}
          className="mb-1 text-xl font-semibold text-navy-900 outline-none"
        >
          {txt(question.prompt, locale)}
        </legend>
        {!isSkills ? (
          <p className="mb-4 text-sm text-muted-foreground">{t("instruction")}</p>
        ) : (
          <div className="mb-4" />
        )}
        <ChoiceList
          name={`q-${question.id}`}
          options={question.choices.map((c) => txt(c, locale))}
          value={choice}
          onChange={(i) => {
            setChoice(i);
            setError(false);
          }}
        />
      </fieldset>

      <p role="alert" className="text-sm font-medium text-destructive empty:hidden">
        {error ? t("chooseAnswer") : null}
      </p>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        {t("next")}
      </Button>
    </form>
  );
}

function ResultView({
  test,
  testName,
  whatsapp,
  phoneHref,
  courses,
  profile,
  contact,
  answers,
  skills,
  onRestart,
}: Props & {
  profile: Profile;
  contact: Contact;
  answers: Answers;
  skills: Skills | null;
  onRestart: () => void;
}) {
  const t = useTranslations("Quiz");
  const tl = useTranslations("Labels");
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);

  let scoreText: string;
  let levelText: string;
  let courseId: string;
  let courseText: string;
  let formula: string | null = null;
  let extra: string | null = null;
  let perLevel: { label: string; value: string }[] = [];

  if (test.kind === "language") {
    const levelName = (lv: string) =>
      test.scale === "cefr" ? lv : tl(`level.${lv as "beginner" | "intermediate" | "advanced"}`);
    const r = languageResult(test, blocksFor(test, profile), answers);
    scoreText = t("score", { correct: r.correct, total: r.asked });
    levelText = r.reached ? levelName(r.reached) : t("belowFirst");
    courseId = test.courseId;
    courseText = t("recommendedModule", {
      course: courses[courseId]?.title ?? testName,
      level: levelName(r.start),
    });
    if (profile !== "adult") formula = tl("formula.school_support");
    if (r.capped) extra = t("capped");
    perLevel = r.perLevel.map((s) => ({
      label: levelName(s.level),
      value:
        s.answered === 0
          ? t("notReached")
          : `${t("perLevel", { correct: s.correct, total: s.total })} · ${t(s.passed ? "validated" : "notValidated")}`,
    }));
  } else {
    const r = skillsResult(test as SkillsTest, {
      courseId: skills?.courseId ?? "",
      comfort: skills?.comfort ?? 0,
      self: skills?.self ?? 0,
      answers,
    });
    scoreText = t("skillsScore", { correct: r.correct, total: r.total });
    levelText = tl(`tier.${r.tier}`);
    courseId = r.recommended;
    courseText = courses[courseId]?.title ?? courseId;
    if (r.basicsFirst && courses["computer-basics"]) {
      extra = t("basicsFirst", { course: courses["computer-basics"].title });
    }
  }

  const course = courses[courseId];
  const lines = [
    t("waIntro"),
    "",
    `*${t("waName")}* : ${contact.name}`,
    `*${t("waPhone")}* : ${contact.phone}`,
    ...(contact.email ? [`*E-mail* : ${contact.email}`] : []),
    `*${t("waTest")}* : ${testName}`,
    ...(test.kind === "language" ? [`*${t("waProfile")}* : ${t(`profiles.${profile}`)}`] : []),
    `*${t("waScore")}* : ${scoreText}`,
    `*${t("waLevel")}* : ${levelText}`,
    `*${t("waCourse")}* : ${courseText}${formula ? ` (${formula})` : ""}`,
  ];
  const whatsappUrl = buildWhatsAppUrl(whatsapp, lines.join("\n"));

  return (
    <section aria-labelledby="resultat" className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">{t("resultFor", { test: testName })}</p>
        <h2
          id="resultat"
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-bold outline-none"
        >
          {t("resultTitle")}
        </h2>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-copper-50 p-5">
          <dt className="text-sm font-semibold text-copper-800">{t("estimatedLevel")}</dt>
          <dd className="mt-1 text-3xl font-bold text-navy-900">{levelText}</dd>
          <dd className="mt-2 text-sm text-copper-800">{scoreText}</dd>
        </div>
        <div className="rounded-xl bg-teal-50 p-5">
          <dt className="text-sm font-semibold text-teal-800">{t("recommended")}</dt>
          <dd className="mt-1 text-lg font-bold text-navy-900">{courseText}</dd>
          {formula ? (
            <dd className="mt-2 text-sm text-teal-800">
              {t("formula")} : {formula}
            </dd>
          ) : null}
        </div>
      </dl>

      {extra ? <p className="rounded-lg border bg-background px-4 py-3">{extra}</p> : null}

      {perLevel.length ? (
        <div>
          <h3 className="mb-2 font-semibold">{t("perLevelTitle")}</h3>
          <ul className="divide-y rounded-lg border bg-background text-sm">
            {perLevel.map((row) => (
              <li key={row.label} className="flex justify-between gap-3 px-4 py-2">
                <span className="font-semibold text-navy-900">{row.label}</span>
                <span className="text-muted-foreground">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="text-sm text-muted-foreground">{t("resultNote")}</p>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button asChild size="lg" variant="whatsapp">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-5" />
            {t("sendResult")}
          </a>
        </Button>
        <Button asChild size="lg">
          <Link href={{ pathname: "/book", query: { formation: courseId } }}>
            <CalendarDaysIcon aria-hidden="true" />
            {t("book")}
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={phoneHref}>
            <PhoneIcon aria-hidden="true" />
            {t("call")}
          </a>
        </Button>
      </div>

      <div className="flex flex-wrap gap-4 text-sm">
        {course ? (
          <Link
            href={{
              pathname: "/courses/[domain]/[course]",
              params: { domain: course.domainSlug, course: course.slug },
            }}
            className="font-semibold text-copper-700 underline underline-offset-4"
          >
            {t("viewCourse")}
          </Link>
        ) : null}
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-1 font-semibold text-copper-700 underline underline-offset-4"
        >
          <RotateCcwIcon className="size-4" aria-hidden="true" />
          {t("restart")}
        </button>
      </div>
    </section>
  );
}
