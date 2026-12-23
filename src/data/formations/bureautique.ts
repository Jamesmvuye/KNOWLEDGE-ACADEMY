import { COURSE_SLUGS } from "../slugs";
import { type Course, type CourseFaq, l } from "../types";

const OFFICE_BASE = {
  domain: "office",
  levelScale: "progressive",
  modes: ["home", "office", "online"],
  formats: ["individual", "group"],
  priceFromUsd: null,
} as const satisfies Partial<Course>;

const PRACTICE_FAQ: CourseFaq = {
  question: l("Dois-je avoir mon propre ordinateur ?", "Do I need my own computer?"),
  answer: l(
    "C'est préférable, pour pratiquer sur votre propre matériel. Si vous n'en avez pas, signalez-le : le formateur peut venir avec un ordinateur portable pour les séances à domicile.",
    "It is better, so you practise on your own equipment. If you do not have one, let us know: the trainer can bring a laptop for home sessions.",
  ),
};

export const OFFICE_COURSES: Course[] = [
  {
    ...OFFICE_BASE,
    id: "computer-basics",
    slug: COURSE_SLUGS["computer-basics"],
    title: l("Initiation à l'ordinateur", "Computer basics"),
    seoTitle: l("Initiation à l'informatique à Lubumbashi", "Computer basics course in Lubumbashi"),
    summary: l(
      "Premiers pas sur un ordinateur : souris, clavier, fichiers et logiciels essentiels.",
      "First steps on a computer: mouse, keyboard, files and essential software.",
    ),
    description: l(
      "Une initiation à l'informatique patiente et pratique, pour les grands débutants de tous âges : élèves, parents, retraités ou employés qui découvrent l'ordinateur au travail. Le formateur avance à votre rythme, chez vous ou à votre bureau.",
      "A patient, hands-on introduction to computers for complete beginners of all ages: pupils, parents, retirees or employees who are new to computers at work. The trainer goes at your pace, at home or at your office.",
    ),
    objectives: [
      l(
        "Allumer, utiliser et éteindre un ordinateur en toute confiance",
        "Switch on, use and shut down a computer with confidence",
      ),
      l("Maîtriser la souris et le clavier", "Master the mouse and keyboard"),
      l("Créer, ranger et retrouver ses fichiers", "Create, organise and find your files"),
      l("Utiliser une clé USB et imprimer un document", "Use a USB stick and print a document"),
    ],
    modules: [
      {
        title: l("Découvrir l'ordinateur", "Getting to know the computer"),
        hours: 2,
        content: l(
          "Les éléments de l'ordinateur, allumage, bureau, souris.",
          "Computer parts, starting up, desktop, mouse.",
        ),
      },
      {
        title: l("Le clavier", "The keyboard"),
        hours: 3,
        content: l(
          "Saisie de texte, majuscules, accents, raccourcis simples.",
          "Typing, capitals, accents, simple shortcuts.",
        ),
      },
      {
        title: l("Fichiers et dossiers", "Files and folders"),
        hours: 3,
        content: l(
          "Créer, renommer, déplacer, supprimer, retrouver un fichier.",
          "Create, rename, move, delete and find a file.",
        ),
      },
      {
        title: l("Clé USB, impression et sécurité", "USB sticks, printing and safety"),
        hours: 4,
        content: l(
          "Copier sur une clé, imprimer, se protéger des virus.",
          "Copying to a USB stick, printing, protecting against viruses.",
        ),
      },
    ],
    prerequisites: l("Aucun prérequis.", "No prerequisites."),
    durationHours: 12,
    levels: ["basic"],
    tiers: ["beginner"],
    audiences: ["pupils", "students", "professionals"],
    faq: [
      {
        question: l(
          "Je n'ai jamais touché un ordinateur : est-ce pour moi ?",
          "I have never used a computer: is this for me?",
        ),
        answer: l(
          "Oui, cette formation est faite pour vous. On part de zéro, sans jargon, avec beaucoup de pratique.",
          "Yes, this course is made for you. We start from scratch, with no jargon and plenty of practice.",
        ),
      },
      PRACTICE_FAQ,
    ],
    keywords: {
      fr: [
        "initiation informatique Lubumbashi",
        "cours d'informatique débutant",
        "apprendre l'ordinateur",
      ],
      en: ["computer course beginners Lubumbashi"],
    },
  },
  {
    ...OFFICE_BASE,
    id: "windows",
    slug: COURSE_SLUGS.windows,
    title: l("Windows", "Windows"),
    seoTitle: l("Formation Windows à Lubumbashi", "Windows training in Lubumbashi"),
    summary: l(
      "Bien utiliser Windows au quotidien : paramètres, fichiers, mises à jour et sécurité.",
      "Use Windows well every day: settings, files, updates and security.",
    ),
    description: l(
      "Cette formation vous apprend à travailler efficacement sous Windows : organiser vos fichiers, installer des logiciels, gérer les mises à jour, protéger votre ordinateur et résoudre les petits problèmes courants sans attendre un technicien.",
      "This course teaches you to work efficiently in Windows: organising files, installing software, managing updates, protecting your computer and fixing common small problems without waiting for a technician.",
    ),
    objectives: [
      l("Personnaliser et paramétrer Windows", "Customise and configure Windows"),
      l("Organiser efficacement ses fichiers", "Organise your files efficiently"),
      l(
        "Installer et désinstaller des logiciels en sécurité",
        "Install and uninstall software safely",
      ),
      l(
        "Sauvegarder ses données et résoudre les problèmes courants",
        "Back up your data and fix common problems",
      ),
    ],
    modules: [
      {
        title: l("Bureau et paramètres", "Desktop and settings"),
        hours: 2,
        content: l(
          "Menu Démarrer, barre des tâches, affichage, comptes.",
          "Start menu, taskbar, display, accounts.",
        ),
      },
      {
        title: l("Explorateur de fichiers", "File Explorer"),
        hours: 2,
        content: l(
          "Arborescence, recherche, compression, raccourcis.",
          "Folder tree, search, compression, shortcuts.",
        ),
      },
      {
        title: l("Logiciels et mises à jour", "Software and updates"),
        hours: 2,
        content: l(
          "Installer, désinstaller, mettre à jour Windows.",
          "Installing, uninstalling, updating Windows.",
        ),
      },
      {
        title: l("Sécurité et sauvegarde", "Security and backup"),
        hours: 2,
        content: l(
          "Antivirus, mots de passe, sauvegarde sur disque ou dans le cloud.",
          "Antivirus, passwords, backup to a drive or the cloud.",
        ),
      },
    ],
    prerequisites: l(
      "Savoir utiliser la souris et le clavier.",
      "Know how to use a mouse and keyboard.",
    ),
    durationHours: 8,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [PRACTICE_FAQ],
    keywords: { fr: ["formation Windows Lubumbashi"], en: ["Windows training Lubumbashi"] },
  },
  {
    ...OFFICE_BASE,
    id: "internet-email",
    slug: COURSE_SLUGS["internet-email"],
    title: l("Internet et messagerie", "Internet and email"),
    seoTitle: l(
      "Formation Internet et e-mail à Lubumbashi",
      "Internet and email training in Lubumbashi",
    ),
    summary: l(
      "Rechercher sur Internet, créer et gérer sa boîte e-mail, éviter les arnaques en ligne.",
      "Search the internet, create and manage an email account, avoid online scams.",
    ),
    description: l(
      "Apprenez à naviguer sur Internet en sécurité, à trouver rapidement une information fiable, à créer une adresse e-mail et à envoyer des messages avec pièces jointes. Nous insistons sur les bons réflexes face aux arnaques et sur l'économie de données mobiles.",
      "Learn to browse the internet safely, find reliable information quickly, create an email address and send messages with attachments. We focus on good habits against scams and on saving mobile data.",
    ),
    objectives: [
      l("Faire des recherches efficaces sur Internet", "Search the internet effectively"),
      l("Créer et gérer une adresse e-mail", "Create and manage an email address"),
      l("Envoyer et recevoir des pièces jointes", "Send and receive attachments"),
      l("Repérer les arnaques et protéger ses comptes", "Spot scams and protect your accounts"),
    ],
    modules: [
      {
        title: l("Le navigateur", "The web browser"),
        hours: 2,
        content: l(
          "Onglets, favoris, téléchargements, économie de données.",
          "Tabs, bookmarks, downloads, saving data.",
        ),
      },
      {
        title: l("Rechercher et vérifier", "Searching and checking"),
        hours: 2,
        content: l(
          "Mots-clés, sources fiables, documents utiles.",
          "Keywords, reliable sources, useful documents.",
        ),
      },
      {
        title: l("La messagerie", "Email"),
        hours: 2,
        content: l(
          "Créer un compte Gmail, écrire, répondre, joindre un fichier.",
          "Creating a Gmail account, writing, replying, attaching files.",
        ),
      },
      {
        title: l("Sécurité en ligne", "Online safety"),
        hours: 2,
        content: l(
          "Mots de passe, double authentification, arnaques courantes.",
          "Passwords, two-step verification, common scams.",
        ),
      },
    ],
    prerequisites: l(
      "Savoir utiliser la souris et le clavier.",
      "Know how to use a mouse and keyboard.",
    ),
    durationHours: 8,
    levels: ["basic"],
    tiers: ["beginner"],
    audiences: ["pupils", "students", "professionals"],
    faq: [
      {
        question: l(
          "Peut-on suivre cette formation sur smartphone ?",
          "Can I take this course on a smartphone?",
        ),
        answer: l(
          "Une partie oui (recherche, e-mail, sécurité). Pour les pièces jointes et l'organisation des fichiers, un ordinateur est recommandé.",
          "Partly (searching, email, safety). For attachments and organising files, a computer is recommended.",
        ),
      },
    ],
    keywords: {
      fr: ["formation internet Lubumbashi", "apprendre l'e-mail"],
      en: ["internet course Lubumbashi"],
    },
  },
  {
    ...OFFICE_BASE,
    id: "word",
    slug: COURSE_SLUGS.word,
    title: l("Microsoft Word", "Microsoft Word"),
    seoTitle: l("Formation Word à Lubumbashi", "Microsoft Word training in Lubumbashi"),
    summary: l(
      "Rédiger et mettre en forme des documents professionnels : lettres, rapports, CV, mémoires.",
      "Write and format professional documents: letters, reports, CVs, dissertations.",
    ),
    description: l(
      "Notre formation Word à Lubumbashi vous apprend à produire des documents propres et professionnels : courriers, rapports, CV, travaux de fin de cycle ou mémoires. Vous découvrez les styles, la table des matières automatique et les modèles qui font gagner des heures.",
      "Our Word training in Lubumbashi teaches you to produce clean, professional documents: letters, reports, CVs, theses and dissertations. You discover styles, automatic tables of contents and templates that save hours.",
    ),
    objectives: [
      l("Saisir et mettre en forme un texte proprement", "Type and format text neatly"),
      l(
        "Utiliser les styles et la table des matières automatique",
        "Use styles and automatic tables of contents",
      ),
      l(
        "Insérer tableaux, images, en-têtes et pieds de page",
        "Insert tables, images, headers and footers",
      ),
      l("Mettre en page un rapport ou un mémoire", "Lay out a report or dissertation"),
    ],
    modules: [
      {
        title: l("Saisie et mise en forme", "Typing and formatting"),
        hours: 4,
        content: l(
          "Polices, paragraphes, listes, correction.",
          "Fonts, paragraphs, lists, proofing.",
        ),
      },
      {
        title: l("Tableaux et images", "Tables and images"),
        hours: 4,
        content: l(
          "Créer et mettre en forme des tableaux, insérer des images.",
          "Creating and formatting tables, inserting images.",
        ),
      },
      {
        title: l("Styles et documents longs", "Styles and long documents"),
        hours: 4,
        content: l(
          "Styles, numérotation, table des matières, notes de bas de page.",
          "Styles, numbering, table of contents, footnotes.",
        ),
      },
      {
        title: l("Mise en page et modèles", "Layout and templates"),
        hours: 4,
        content: l(
          "Sections, en-têtes, publipostage, export PDF.",
          "Sections, headers, mail merge, PDF export.",
        ),
      },
    ],
    prerequisites: l(
      "Savoir utiliser un ordinateur (souris, clavier, fichiers).",
      "Know how to use a computer (mouse, keyboard, files).",
    ),
    durationHours: 16,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["pupils", "students", "professionals", "companies"],
    faq: [
      {
        question: l(
          "Pouvez-vous m'aider à mettre en page mon mémoire ?",
          "Can you help me format my dissertation?",
        ),
        answer: l(
          "Oui : le module « documents longs » s'appuie directement sur votre propre mémoire ou rapport, pour que vous repartiez avec un document propre.",
          "Yes: the long documents module works directly on your own dissertation or report, so you leave with a clean document.",
        ),
      },
      PRACTICE_FAQ,
    ],
    keywords: {
      fr: ["formation Word Lubumbashi", "cours Word", "mise en page mémoire"],
      en: ["Word training Lubumbashi"],
    },
  },
  {
    ...OFFICE_BASE,
    id: "excel-basics",
    slug: COURSE_SLUGS["excel-basics"],
    title: l("Excel — niveau de base", "Excel — basics"),
    seoTitle: l("Formation Excel débutant à Lubumbashi", "Excel for beginners in Lubumbashi"),
    summary: l(
      "Créer ses premiers tableaux, formules simples et graphiques dans Excel.",
      "Build your first tables, simple formulas and charts in Excel.",
    ),
    description: l(
      "La formation Excel de base est le point de départ idéal : vous apprenez à saisir des données, à faire des calculs automatiques, à mettre en forme un tableau et à l'imprimer correctement. Idéal pour la gestion d'un petit commerce, d'un budget ou d'un suivi au bureau.",
      "Excel basics is the ideal starting point: you learn to enter data, calculate automatically, format a table and print it correctly. Ideal for managing a small business, a budget or tracking work at the office.",
    ),
    objectives: [
      l(
        "Comprendre l'interface d'Excel : classeurs, feuilles, cellules",
        "Understand the Excel interface: workbooks, sheets, cells",
      ),
      l(
        "Saisir des données et des formules simples (SOMME, MOYENNE)",
        "Enter data and simple formulas (SUM, AVERAGE)",
      ),
      l("Mettre en forme et imprimer un tableau", "Format and print a table"),
      l("Créer un graphique simple", "Create a simple chart"),
    ],
    modules: [
      {
        title: l("Prise en main", "Getting started"),
        hours: 3,
        content: l(
          "Interface, saisie, sélection, enregistrement.",
          "Interface, data entry, selection, saving.",
        ),
      },
      {
        title: l("Formules de base", "Basic formulas"),
        hours: 3,
        content: l(
          "Opérations, SOMME, MOYENNE, MIN, MAX, recopie.",
          "Operations, SUM, AVERAGE, MIN, MAX, fill.",
        ),
      },
      {
        title: l("Mise en forme", "Formatting"),
        hours: 3,
        content: l(
          "Formats de nombres, bordures, largeurs, impression.",
          "Number formats, borders, widths, printing.",
        ),
      },
      {
        title: l("Graphiques et tri", "Charts and sorting"),
        hours: 3,
        content: l("Trier, filtrer, créer un graphique.", "Sorting, filtering, creating a chart."),
      },
    ],
    prerequisites: l(
      "Savoir utiliser un ordinateur (souris, clavier, fichiers).",
      "Know how to use a computer (mouse, keyboard, files).",
    ),
    durationHours: 12,
    levels: ["basic"],
    tiers: ["beginner"],
    audiences: ["pupils", "students", "professionals", "companies"],
    faq: [
      {
        question: l("Quelle formation Excel choisir ?", "Which Excel course should I choose?"),
        answer: l(
          "Si vous n'avez jamais utilisé Excel, commencez par le niveau de base. Si vous faites déjà des formules simples, passez à l'intermédiaire. En cas de doute, nous vous orientons gratuitement sur WhatsApp.",
          "If you have never used Excel, start with basics. If you already use simple formulas, go for intermediate. If in doubt, we will guide you for free on WhatsApp.",
        ),
      },
      PRACTICE_FAQ,
    ],
    keywords: {
      fr: ["formation Excel Lubumbashi", "cours Excel débutant"],
      en: ["Excel course Lubumbashi"],
    },
  },
  {
    ...OFFICE_BASE,
    id: "excel-intermediate",
    slug: COURSE_SLUGS["excel-intermediate"],
    title: l("Excel — niveau intermédiaire", "Excel — intermediate"),
    seoTitle: l(
      "Formation Excel intermédiaire à Lubumbashi",
      "Intermediate Excel training in Lubumbashi",
    ),
    summary: l(
      "Fonctions logiques et de recherche, mise en forme conditionnelle et premiers tableaux croisés.",
      "Logical and lookup functions, conditional formatting and first pivot tables.",
    ),
    description: l(
      "Passez à la vitesse supérieure : fonctions SI, NB.SI, SOMME.SI, RECHERCHEV, mise en forme conditionnelle, listes déroulantes et premiers tableaux croisés dynamiques. Vous travaillez sur des cas concrets : suivi de stock, de ventes, de présences ou de budget.",
      "Step up a gear: IF, COUNTIF, SUMIF and VLOOKUP functions, conditional formatting, drop-down lists and first pivot tables. You work on real cases: stock, sales, attendance or budget tracking.",
    ),
    objectives: [
      l(
        "Utiliser les fonctions logiques et conditionnelles",
        "Use logical and conditional functions",
      ),
      l(
        "Rechercher des informations entre plusieurs tableaux",
        "Look up information across tables",
      ),
      l(
        "Fiabiliser la saisie avec des listes déroulantes",
        "Make data entry reliable with drop-down lists",
      ),
      l(
        "Résumer des données avec un tableau croisé dynamique simple",
        "Summarise data with a simple pivot table",
      ),
    ],
    modules: [
      {
        title: l("Références et fonctions conditionnelles", "References and conditional functions"),
        hours: 4,
        content: l(
          "Références absolues, SI, ET, OU, NB.SI, SOMME.SI.",
          "Absolute references, IF, AND, OR, COUNTIF, SUMIF.",
        ),
      },
      {
        title: l("Fonctions de recherche", "Lookup functions"),
        hours: 4,
        content: l("RECHERCHEV, RECHERCHEX, INDEX et EQUIV.", "VLOOKUP, XLOOKUP, INDEX and MATCH."),
      },
      {
        title: l("Fiabiliser et visualiser", "Validate and visualise"),
        hours: 4,
        content: l(
          "Validation des données, mise en forme conditionnelle, graphiques.",
          "Data validation, conditional formatting, charts.",
        ),
      },
      {
        title: l("Introduction aux tableaux croisés", "Introduction to pivot tables"),
        hours: 4,
        content: l(
          "Créer, filtrer et mettre en forme un TCD.",
          "Creating, filtering and formatting a pivot table.",
        ),
      },
    ],
    prerequisites: l(
      "Avoir suivi Excel de base ou savoir faire des formules simples.",
      "Excel basics or the ability to write simple formulas.",
    ),
    durationHours: 16,
    levels: ["intermediate"],
    tiers: ["intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [PRACTICE_FAQ],
    keywords: {
      fr: ["formation Excel intermédiaire Lubumbashi", "RECHERCHEV"],
      en: ["intermediate Excel Lubumbashi"],
    },
  },
  {
    ...OFFICE_BASE,
    id: "excel-advanced",
    slug: COURSE_SLUGS["excel-advanced"],
    title: l("Excel — niveau avancé (bureautique)", "Excel — advanced (office use)"),
    seoTitle: l("Formation Excel avancé à Lubumbashi", "Advanced Excel training in Lubumbashi"),
    summary: l(
      "Automatiser son travail de bureau : fonctions avancées, tableaux de bord simples et macros.",
      "Automate office work: advanced functions, simple dashboards and macros.",
    ),
    description: l(
      "Excel avancé pour le travail de bureau : fonctions imbriquées et matricielles, tableaux structurés, protection des classeurs, tableaux de bord de suivi et enregistrement de macros pour automatiser les tâches répétitives. Pour l'analyse de données (Power Query, modélisation), voir la formation « Excel pour l'analyse de données ».",
      'Advanced Excel for office work: nested and array functions, structured tables, workbook protection, tracking dashboards and recording macros to automate repetitive tasks. For data analysis (Power Query, modelling), see the "Excel for data analysis" course.',
    ),
    objectives: [
      l("Combiner des fonctions avancées et dynamiques", "Combine advanced and dynamic functions"),
      l("Construire un tableau de bord de suivi clair", "Build a clear tracking dashboard"),
      l("Sécuriser et partager un classeur", "Secure and share a workbook"),
      l("Automatiser des tâches avec des macros simples", "Automate tasks with simple macros"),
    ],
    modules: [
      {
        title: l("Fonctions avancées", "Advanced functions"),
        hours: 4,
        content: l(
          "Fonctions imbriquées, FILTRE, TRIER, UNIQUE, dates et textes.",
          "Nested functions, FILTER, SORT, UNIQUE, dates and text.",
        ),
      },
      {
        title: l("Tableaux structurés et contrôle", "Structured tables and control"),
        hours: 4,
        content: l(
          "Tableaux Excel, validation avancée, protection, partage.",
          "Excel tables, advanced validation, protection, sharing.",
        ),
      },
      {
        title: l("Tableaux de bord", "Dashboards"),
        hours: 4,
        content: l(
          "Indicateurs, graphiques combinés, segments.",
          "Indicators, combo charts, slicers.",
        ),
      },
      {
        title: l("Macros", "Macros"),
        hours: 4,
        content: l(
          "Enregistrer, modifier et lancer une macro simple.",
          "Recording, editing and running a simple macro.",
        ),
      },
    ],
    prerequisites: l("Avoir le niveau Excel intermédiaire.", "Intermediate Excel level."),
    durationHours: 16,
    levels: ["advanced"],
    tiers: ["advanced"],
    audiences: ["professionals", "companies"],
    faq: [
      {
        question: l(
          "Quelle différence avec « Excel pour l'analyse de données » ?",
          'How is this different from "Excel for data analysis"?',
        ),
        answer: l(
          "Excel avancé (bureautique) vise l'efficacité au bureau : fonctions, tableaux de bord, macros. « Excel pour l'analyse de données » va plus loin dans les tableaux croisés, Power Query et la préparation de données pour l'analyse.",
          'Advanced Excel (office use) focuses on office efficiency: functions, dashboards, macros. "Excel for data analysis" goes further with pivot tables, Power Query and preparing data for analysis.',
        ),
      },
    ],
    keywords: {
      fr: ["formation Excel avancé Lubumbashi", "macros Excel"],
      en: ["advanced Excel Lubumbashi"],
    },
  },
  {
    ...OFFICE_BASE,
    id: "powerpoint",
    slug: COURSE_SLUGS.powerpoint,
    title: l("Microsoft PowerPoint", "Microsoft PowerPoint"),
    seoTitle: l("Formation PowerPoint à Lubumbashi", "PowerPoint training in Lubumbashi"),
    summary: l(
      "Concevoir des présentations claires et percutantes, et les présenter avec aisance.",
      "Design clear, impactful presentations and deliver them with confidence.",
    ),
    description: l(
      "Apprenez à construire une présentation lisible et professionnelle : structure, mise en page, images, graphiques, animations sobres. Nous travaillons aussi la prise de parole, pour une soutenance, une réunion ou une présentation à des partenaires.",
      "Learn to build a readable, professional presentation: structure, layout, images, charts and subtle animations. We also work on delivery, for a thesis defence, a meeting or a partner presentation.",
    ),
    objectives: [
      l("Structurer un message et une présentation", "Structure a message and a presentation"),
      l(
        "Utiliser les masques et thèmes pour gagner du temps",
        "Use masters and themes to save time",
      ),
      l(
        "Intégrer images, tableaux et graphiques lisibles",
        "Add readable images, tables and charts",
      ),
      l("Présenter avec aisance devant un public", "Present confidently to an audience"),
    ],
    modules: [
      {
        title: l("Structurer son message", "Structuring your message"),
        hours: 3,
        content: l(
          "Plan, une idée par diapositive, règles de lisibilité.",
          "Outline, one idea per slide, readability rules.",
        ),
      },
      {
        title: l("Mise en page et thèmes", "Layout and themes"),
        hours: 3,
        content: l(
          "Masques, dispositions, couleurs, polices.",
          "Masters, layouts, colours, fonts.",
        ),
      },
      {
        title: l("Visuels et données", "Visuals and data"),
        hours: 3,
        content: l(
          "Images, SmartArt, tableaux et graphiques.",
          "Images, SmartArt, tables and charts.",
        ),
      },
      {
        title: l("Présenter", "Presenting"),
        hours: 3,
        content: l(
          "Mode présentateur, transitions sobres, entraînement oral.",
          "Presenter view, subtle transitions, delivery practice.",
        ),
      },
    ],
    prerequisites: l("Savoir utiliser un ordinateur.", "Know how to use a computer."),
    durationHours: 12,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["pupils", "students", "professionals", "companies"],
    faq: [
      {
        question: l(
          "Pouvez-vous m'aider à préparer ma soutenance ?",
          "Can you help me prepare my thesis defence?",
        ),
        answer: l(
          "Oui, la formation peut s'appuyer sur votre propre présentation, avec des répétitions orales.",
          "Yes, the course can work on your own presentation, with rehearsals.",
        ),
      },
    ],
    keywords: { fr: ["formation PowerPoint Lubumbashi"], en: ["PowerPoint training Lubumbashi"] },
  },
  {
    ...OFFICE_BASE,
    id: "outlook",
    slug: COURSE_SLUGS.outlook,
    title: l("Microsoft Outlook", "Microsoft Outlook"),
    seoTitle: l("Formation Outlook à Lubumbashi", "Outlook training in Lubumbashi"),
    summary: l(
      "Gérer ses e-mails, son agenda et ses contacts professionnels avec Outlook.",
      "Manage your email, calendar and business contacts with Outlook.",
    ),
    description: l(
      "Outlook est l'outil de messagerie de la plupart des entreprises et organisations. Apprenez à trier votre boîte de réception, à planifier des réunions, à partager votre agenda et à rédiger des courriels professionnels efficaces.",
      "Outlook is the email tool of most companies and organisations. Learn to sort your inbox, schedule meetings, share your calendar and write effective professional emails.",
    ),
    objectives: [
      l("Organiser et trier sa boîte de réception", "Organise and sort your inbox"),
      l("Planifier des réunions et gérer son agenda", "Schedule meetings and manage your calendar"),
      l("Gérer ses contacts et listes de diffusion", "Manage contacts and mailing lists"),
      l("Rédiger des courriels professionnels clairs", "Write clear professional emails"),
    ],
    modules: [
      {
        title: l("Messagerie", "Email"),
        hours: 3,
        content: l(
          "Dossiers, règles, recherche, signatures.",
          "Folders, rules, search, signatures.",
        ),
      },
      {
        title: l("Agenda et réunions", "Calendar and meetings"),
        hours: 3,
        content: l(
          "Rendez-vous, invitations, partage d'agenda, Teams.",
          "Appointments, invitations, calendar sharing, Teams.",
        ),
      },
      {
        title: l("Contacts et tâches", "Contacts and tasks"),
        hours: 2,
        content: l("Carnet d'adresses, groupes, tâches.", "Address book, groups, tasks."),
      },
    ],
    prerequisites: l(
      "Savoir utiliser un ordinateur et une messagerie simple.",
      "Know how to use a computer and basic email.",
    ),
    durationHours: 8,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["professionals", "companies"],
    faq: [PRACTICE_FAQ],
    keywords: { fr: ["formation Outlook Lubumbashi"], en: ["Outlook training Lubumbashi"] },
  },
  {
    ...OFFICE_BASE,
    id: "google-workspace",
    slug: COURSE_SLUGS["google-workspace"],
    title: l("Google Workspace", "Google Workspace"),
    seoTitle: l(
      "Formation Google Workspace à Lubumbashi",
      "Google Workspace training in Lubumbashi",
    ),
    summary: l(
      "Docs, Sheets, Slides, Drive et Forms : travailler et collaborer en ligne.",
      "Docs, Sheets, Slides, Drive and Forms: work and collaborate online.",
    ),
    description: l(
      "Les outils Google sont gratuits et accessibles depuis un ordinateur ou un téléphone. Apprenez à rédiger dans Docs, calculer dans Sheets, présenter avec Slides, partager vos fichiers avec Drive et collecter des réponses avec Forms, seul ou en équipe.",
      "Google tools are free and work on a computer or a phone. Learn to write in Docs, calculate in Sheets, present with Slides, share files with Drive and collect answers with Forms, alone or as a team.",
    ),
    objectives: [
      l(
        "Créer et partager des documents dans Google Drive",
        "Create and share documents in Google Drive",
      ),
      l("Travailler à plusieurs sur un même fichier", "Work together on the same file"),
      l(
        "Construire un tableau dans Sheets et une présentation dans Slides",
        "Build a spreadsheet in Sheets and a deck in Slides",
      ),
      l(
        "Créer un questionnaire avec Google Forms et analyser les réponses",
        "Create a Google Forms survey and analyse the answers",
      ),
    ],
    modules: [
      {
        title: l("Drive et partage", "Drive and sharing"),
        hours: 3,
        content: l(
          "Dossiers, droits d'accès, travail hors connexion.",
          "Folders, access rights, offline work.",
        ),
      },
      {
        title: l("Docs et Slides", "Docs and Slides"),
        hours: 4,
        content: l(
          "Rédaction collaborative, commentaires, présentations.",
          "Collaborative writing, comments, presentations.",
        ),
      },
      {
        title: l("Sheets", "Sheets"),
        hours: 5,
        content: l(
          "Formules, filtres, graphiques, partage.",
          "Formulas, filters, charts, sharing.",
        ),
      },
      {
        title: l("Forms", "Forms"),
        hours: 4,
        content: l(
          "Questionnaires, inscriptions, analyse des réponses.",
          "Surveys, registrations, analysing answers.",
        ),
      },
    ],
    prerequisites: l(
      "Savoir utiliser un ordinateur ou un smartphone et avoir un compte Gmail.",
      "Know how to use a computer or smartphone and have a Gmail account.",
    ),
    durationHours: 16,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["pupils", "students", "professionals", "companies"],
    faq: [
      {
        question: l("Google Workspace est-il payant ?", "Is Google Workspace paid?"),
        answer: l(
          "Les outils de base (Docs, Sheets, Slides, Drive, Forms) sont gratuits avec un compte Gmail. Les entreprises peuvent aussi utiliser la version professionnelle payante de Google.",
          "The basic tools (Docs, Sheets, Slides, Drive, Forms) are free with a Gmail account. Companies can also use Google's paid business edition.",
        ),
      },
    ],
    keywords: {
      fr: ["formation Google Workspace Lubumbashi", "Google Forms", "Google Sheets"],
      en: ["Google Workspace training Lubumbashi"],
    },
  },
];
