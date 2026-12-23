import { COURSE_SLUGS } from "../slugs";
import { type Course, type CourseFaq, type CourseModule, l } from "../types";

/** Modules communs aux langues évaluées sur l'échelle CECRL (A1 à C2). */
function cefrModules(): CourseModule[] {
  return [
    {
      title: l("Niveau A1 — Découverte", "Level A1 — Breakthrough"),
      hours: 40,
      content: l(
        "Se présenter, saluer, compter, parler de sa famille et de son quotidien avec des phrases simples.",
        "Introducing yourself, greetings, numbers, talking about your family and daily life in simple sentences.",
      ),
    },
    {
      title: l("Niveau A2 — Survie", "Level A2 — Waystage"),
      hours: 40,
      content: l(
        "Faire des achats, demander son chemin, parler de ses expériences passées et de ses projets.",
        "Shopping, asking for directions, talking about past experiences and future plans.",
      ),
    },
    {
      title: l("Niveau B1 — Seuil", "Level B1 — Threshold"),
      hours: 50,
      content: l(
        "Se débrouiller en voyage et au travail, donner son avis, écrire un courriel simple.",
        "Getting by when travelling and at work, giving your opinion, writing a simple email.",
      ),
    },
    {
      title: l("Niveau B2 — Avancé", "Level B2 — Vantage"),
      hours: 50,
      content: l(
        "Argumenter, participer à une réunion, comprendre l'essentiel d'un texte ou d'une émission.",
        "Arguing a point, taking part in meetings, understanding the gist of texts and broadcasts.",
      ),
    },
    {
      title: l("Niveau C1 — Autonome", "Level C1 — Effective proficiency"),
      hours: 60,
      content: l(
        "S'exprimer avec aisance et précision, rédiger des rapports, présenter devant un public.",
        "Expressing yourself fluently and precisely, writing reports, presenting to an audience.",
      ),
    },
    {
      title: l("Niveau C2 — Maîtrise", "Level C2 — Mastery"),
      hours: 60,
      content: l(
        "Nuancer, négocier, comprendre sans effort des contenus complexes et spécialisés.",
        "Nuance, negotiation and effortless understanding of complex and specialised content.",
      ),
    },
  ];
}

const LANGUAGE_FAQ: CourseFaq[] = [
  {
    question: l("Comment connaître mon niveau ?", "How do I find out my level?"),
    answer: l(
      "Nous vous proposons un test de niveau gratuit. Contactez-nous sur WhatsApp : le formateur vous oriente vers le bon niveau et la bonne formule.",
      "We offer a free placement test. Contact us on WhatsApp: the trainer will guide you to the right level and option.",
    ),
  },
  {
    question: l(
      "Combien d'heures faut-il pour passer un niveau ?",
      "How many hours does it take to move up a level?",
    ),
    answer: l(
      "Comptez 40 à 60 heures par niveau selon votre rythme et votre pratique entre les séances. Le formateur adapte le programme à vos objectifs.",
      "Allow 40 to 60 hours per level depending on your pace and practice between sessions. The trainer adapts the programme to your goals.",
    ),
  },
];

const LANGUAGE_BASE = {
  domain: "languages",
  durationHours: 40,
  durationNote: l("40 à 60 h par niveau", "40 to 60 h per level"),
  formulas: ["general", "professional", "conversation", "school_support"],
  modes: ["home", "office", "online"],
  formats: ["individual", "group"],
  audiences: ["pupils", "students", "professionals", "companies"],
  tiers: ["beginner", "intermediate", "advanced"],
  priceFromUsd: null,
} as const satisfies Partial<Course>;

const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const LANGUAGE_COURSES: Course[] = [
  {
    ...LANGUAGE_BASE,
    id: "english",
    slug: COURSE_SLUGS.english,
    title: l("Anglais", "English"),
    seoTitle: l("Cours d'anglais à Lubumbashi", "English lessons in Lubumbashi"),
    summary: l(
      "L'anglais général, professionnel ou de conversation, de A1 à C2, à domicile, au bureau ou en ligne.",
      "General, business or conversational English from A1 to C2, at home, at the office or online.",
    ),
    description: l(
      "Nos cours d'anglais à Lubumbashi s'adressent aux élèves, aux étudiants, aux professionnels et aux entreprises. L'anglais est la langue de travail de nombreuses sociétés minières, ONG et banques du Haut-Katanga : nous vous aidons à communiquer avec assurance, à l'oral comme à l'écrit, à votre rythme.",
      "Our English lessons in Lubumbashi are for pupils, students, professionals and companies. English is the working language of many mining companies, NGOs and banks in Haut-Katanga: we help you communicate confidently, in speaking and writing, at your own pace.",
    ),
    objectives: [
      l(
        "Comprendre et parler l'anglais dans les situations du quotidien et du travail",
        "Understand and speak English in everyday and work situations",
      ),
      l(
        "Rédiger des courriels, rapports et messages professionnels",
        "Write professional emails, reports and messages",
      ),
      l(
        "Participer à une réunion ou à un appel avec des partenaires anglophones",
        "Take part in meetings and calls with English-speaking partners",
      ),
      l(
        "Progresser d'un niveau CECRL à l'autre, de A1 à C2",
        "Move up the CEFR levels, from A1 to C2",
      ),
    ],
    modules: cefrModules(),
    prerequisites: l(
      "Aucun prérequis : un test de niveau gratuit détermine votre point de départ.",
      "No prerequisites: a free placement test sets your starting point.",
    ),
    levelScale: "cefr",
    levels: CEFR_LEVELS,
    faq: [
      ...LANGUAGE_FAQ,
      {
        question: l(
          "Proposez-vous l'anglais des affaires pour les entreprises minières ?",
          "Do you offer business English for mining companies?",
        ),
        answer: l(
          "Oui. La formule « anglais professionnel » travaille le vocabulaire de votre secteur (mines, logistique, finance, santé, humanitaire), les réunions, les présentations et les courriels.",
          "Yes. The business English option covers the vocabulary of your sector (mining, logistics, finance, health, humanitarian work), meetings, presentations and emails.",
        ),
      },
    ],
    keywords: {
      fr: [
        "cours d'anglais Lubumbashi",
        "anglais professionnel",
        "anglais des affaires",
        "conversation anglaise",
      ],
      en: ["English lessons Lubumbashi", "business English", "English tutor DRC"],
    },
  },
  {
    ...LANGUAGE_BASE,
    id: "spanish",
    slug: COURSE_SLUGS.spanish,
    title: l("Espagnol", "Spanish"),
    seoTitle: l("Cours d'espagnol à Lubumbashi", "Spanish lessons in Lubumbashi"),
    summary: l(
      "Apprendre l'espagnol de A1 à C2, pour les études, les voyages ou le travail.",
      "Learn Spanish from A1 to C2 for studies, travel or work.",
    ),
    description: l(
      "Nos cours d'espagnol à Lubumbashi conviennent aux élèves qui suivent l'espagnol à l'école, aux étudiants qui préparent un séjour à l'étranger et aux professionnels en contact avec des partenaires hispanophones. Les séances sont vivantes et centrées sur l'expression orale.",
      "Our Spanish lessons in Lubumbashi suit pupils studying Spanish at school, students preparing to study abroad and professionals working with Spanish-speaking partners. Sessions are lively and focused on speaking.",
    ),
    objectives: [
      l(
        "Communiquer en espagnol dans les situations courantes",
        "Communicate in Spanish in everyday situations",
      ),
      l(
        "Maîtriser la grammaire et la conjugaison essentielles",
        "Master essential grammar and verb tenses",
      ),
      l(
        "Comprendre des documents écrits et audio authentiques",
        "Understand authentic written and audio documents",
      ),
      l("Progresser d'un niveau CECRL à l'autre", "Move up the CEFR levels"),
    ],
    modules: cefrModules(),
    prerequisites: l(
      "Aucun prérequis : un test de niveau gratuit détermine votre point de départ.",
      "No prerequisites: a free placement test sets your starting point.",
    ),
    levelScale: "cefr",
    levels: CEFR_LEVELS,
    faq: [
      ...LANGUAGE_FAQ,
      {
        question: l(
          "Mon enfant a des difficultés en espagnol à l'école : pouvez-vous l'aider ?",
          "My child struggles with Spanish at school: can you help?",
        ),
        answer: l(
          "Oui, avec la formule « soutien pour élèves » : le formateur suit le programme de la classe, explique les leçons et aide à préparer les interrogations, à domicile ou en ligne.",
          "Yes, with the school support option: the trainer follows the class programme, explains lessons and helps prepare for tests, at home or online.",
        ),
      },
    ],
    keywords: {
      fr: ["cours d'espagnol Lubumbashi", "professeur d'espagnol", "espagnol à domicile"],
      en: ["Spanish lessons Lubumbashi", "Spanish tutor"],
    },
  },
  {
    ...LANGUAGE_BASE,
    id: "german",
    slug: COURSE_SLUGS.german,
    title: l("Allemand", "German"),
    seoTitle: l("Cours d'allemand à Lubumbashi", "German lessons in Lubumbashi"),
    summary: l(
      "L'allemand de A1 à C2, pour l'école, les études en Allemagne ou la vie professionnelle.",
      "German from A1 to C2, for school, studying in Germany or professional life.",
    ),
    description: l(
      "Nos cours d'allemand à Lubumbashi accompagnent les élèves, les étudiants qui envisagent des études ou une formation en Allemagne, et les professionnels. Le formateur insiste sur la prononciation, la structure de la phrase et la pratique orale.",
      "Our German lessons in Lubumbashi support pupils, students considering studies or training in Germany, and professionals. The trainer focuses on pronunciation, sentence structure and speaking practice.",
    ),
    objectives: [
      l(
        "Comprendre et utiliser les structures de base de l'allemand",
        "Understand and use the basic structures of German",
      ),
      l(
        "Tenir une conversation simple puis argumentée",
        "Hold a simple, then a well-argued conversation",
      ),
      l(
        "Lire et écrire des textes adaptés à votre niveau",
        "Read and write texts suited to your level",
      ),
      l("Progresser d'un niveau CECRL à l'autre", "Move up the CEFR levels"),
    ],
    modules: cefrModules(),
    prerequisites: l(
      "Aucun prérequis : un test de niveau gratuit détermine votre point de départ.",
      "No prerequisites: a free placement test sets your starting point.",
    ),
    levelScale: "cefr",
    levels: CEFR_LEVELS,
    faq: [
      ...LANGUAGE_FAQ,
      {
        question: l("L'allemand est-il difficile à apprendre ?", "Is German hard to learn?"),
        answer: l(
          "Les débuts demandent un peu de méthode (déclinaisons, ordre des mots), mais avec des séances régulières on progresse vite. Le formateur avance pas à pas et multiplie les exercices oraux.",
          "The beginning requires some method (cases, word order), but with regular sessions you progress quickly. The trainer goes step by step with plenty of speaking practice.",
        ),
      },
    ],
    keywords: {
      fr: ["cours d'allemand Lubumbashi", "apprendre l'allemand", "professeur d'allemand"],
      en: ["German lessons Lubumbashi", "learn German DRC"],
    },
  },
  {
    ...LANGUAGE_BASE,
    id: "chinese",
    slug: COURSE_SLUGS.chinese,
    title: l("Chinois (mandarin)", "Chinese (Mandarin)"),
    seoTitle: l("Cours de chinois à Lubumbashi", "Chinese lessons in Lubumbashi"),
    summary: l(
      "Le chinois mandarin, du niveau débutant au niveau avancé, pour travailler avec des partenaires chinois.",
      "Mandarin Chinese from beginner to advanced, to work with Chinese partners.",
    ),
    description: l(
      "Nos cours de chinois à Lubumbashi répondent à une demande forte : de nombreuses entreprises du Haut-Katanga, en particulier dans les mines et la construction, travaillent avec des partenaires chinois. Vous apprenez le pinyin, les tons, les caractères essentiels et surtout les phrases utiles au quotidien et au travail.",
      "Our Chinese lessons in Lubumbashi meet a strong demand: many companies in Haut-Katanga, especially in mining and construction, work with Chinese partners. You learn pinyin, tones, key characters and, above all, phrases that are useful in daily life and at work.",
    ),
    durationHours: 60,
    durationNote: l("Environ 60 h par niveau", "About 60 h per level"),
    objectives: [
      l(
        "Prononcer correctement grâce au pinyin et aux quatre tons",
        "Pronounce correctly using pinyin and the four tones",
      ),
      l(
        "Échanger avec des collègues ou partenaires chinois",
        "Interact with Chinese colleagues or partners",
      ),
      l(
        "Lire et écrire les caractères les plus courants",
        "Read and write the most common characters",
      ),
      l(
        "Comprendre les codes culturels utiles en affaires",
        "Understand cultural codes that matter in business",
      ),
    ],
    modules: [
      {
        title: l("Débutant", "Beginner"),
        hours: 60,
        content: l(
          "Pinyin et tons, salutations, chiffres, dates, se présenter, environ 300 caractères usuels.",
          "Pinyin and tones, greetings, numbers, dates, introductions, about 300 common characters.",
        ),
      },
      {
        title: l("Intermédiaire", "Intermediate"),
        hours: 60,
        content: l(
          "Conversations de travail et de la vie courante, négociation simple, environ 600 caractères supplémentaires.",
          "Work and daily-life conversations, simple negotiation, about 600 more characters.",
        ),
      },
      {
        title: l("Avancé", "Advanced"),
        hours: 60,
        content: l(
          "Réunions, présentations, lecture de documents professionnels, expression nuancée.",
          "Meetings, presentations, reading professional documents, nuanced expression.",
        ),
      },
    ],
    prerequisites: l(
      "Aucun prérequis pour le niveau débutant. Pour les autres niveaux, un test de niveau gratuit détermine votre point de départ.",
      "No prerequisites for beginners. For other levels, a free placement test sets your starting point.",
    ),
    levelScale: "chinese",
    levels: ["beginner", "intermediate", "advanced"],
    faq: [
      {
        question: l(
          "Faut-il apprendre les caractères chinois ?",
          "Do I need to learn Chinese characters?",
        ),
        answer: l(
          "Oui, progressivement. Au début, le pinyin (l'écriture en lettres latines) suffit pour parler. Les caractères sont introduits petit à petit, en commençant par les plus utiles.",
          "Yes, gradually. At first, pinyin (Chinese written in Latin letters) is enough to speak. Characters are introduced little by little, starting with the most useful ones.",
        ),
      },
      {
        question: l(
          "Pouvez-vous former les employés d'une entreprise qui travaille avec la Chine ?",
          "Can you train the staff of a company that works with China?",
        ),
        answer: l(
          "Oui, sur votre site ou en ligne, en groupe ou en individuel, avec un programme centré sur votre métier : chantier, logistique, achats, administration.",
          "Yes, on your premises or online, in groups or one-to-one, with a programme focused on your work: site operations, logistics, purchasing, administration.",
        ),
      },
      LANGUAGE_FAQ[1],
    ],
    keywords: {
      fr: ["cours de chinois Lubumbashi", "chinois mandarin", "apprendre le chinois RDC"],
      en: ["Chinese lessons Lubumbashi", "Mandarin course DRC"],
    },
  },
];
