import { COURSE_SLUGS } from "../slugs";
import { type Course, type CourseFaq, l } from "../types";

const DATA_BASE = {
  domain: "data",
  levelScale: "progressive",
  modes: ["home", "office", "online"],
  formats: ["individual", "group"],
  priceFromUsd: null,
} as const satisfies Partial<Course>;

const OWN_DATA_FAQ: CourseFaq = {
  question: l("Peut-on travailler sur nos propres données ?", "Can we work on our own data?"),
  answer: l(
    "Oui, c'est même recommandé : le formateur adapte les exercices à vos données (enquête, projet, mémoire, rapport d'activité), dans le respect de leur confidentialité.",
    "Yes, it is even recommended: the trainer adapts the exercises to your data (survey, project, thesis, activity report) while keeping it confidential.",
  ),
};

const SOFTWARE_FAQ: CourseFaq = {
  question: l("Faut-il acheter le logiciel ?", "Do I need to buy the software?"),
  answer: l(
    "Pas forcément. Nous vous indiquons la version à installer avant la première séance (version gratuite, d'essai ou licence de votre organisation) et vous aidons à l'installer.",
    "Not necessarily. We tell you which version to install before the first session (free, trial or your organisation's licence) and help you install it.",
  ),
};

export const DATA_COURSES: Course[] = [
  {
    ...DATA_BASE,
    id: "excel-data",
    slug: COURSE_SLUGS["excel-data"],
    title: l(
      "Excel pour l'analyse de données (TCD, Power Query)",
      "Excel for data analysis (pivot tables, Power Query)",
    ),
    seoTitle: l(
      "Formation Excel analyse de données et Power Query à Lubumbashi",
      "Excel data analysis and Power Query training in Lubumbashi",
    ),
    summary: l(
      "Tableaux croisés dynamiques, formules avancées et Power Query pour nettoyer et analyser vos données.",
      "Pivot tables, advanced formulas and Power Query to clean and analyse your data.",
    ),
    description: l(
      "Cette formation transforme Excel en véritable outil d'analyse : importer et nettoyer des données avec Power Query, croiser plusieurs sources, construire des tableaux croisés dynamiques avancés et produire des indicateurs fiables. Idéal pour les chargés de suivi-évaluation, les analystes, les comptables et les gestionnaires.",
      "This course turns Excel into a real analysis tool: importing and cleaning data with Power Query, combining sources, building advanced pivot tables and producing reliable indicators. Ideal for M&E officers, analysts, accountants and managers.",
    ),
    objectives: [
      l(
        "Importer, nettoyer et transformer des données avec Power Query",
        "Import, clean and transform data with Power Query",
      ),
      l(
        "Croiser plusieurs tables et automatiser les mises à jour",
        "Combine several tables and automate refreshes",
      ),
      l(
        "Analyser avec des tableaux croisés dynamiques avancés",
        "Analyse with advanced pivot tables",
      ),
      l(
        "Calculer des indicateurs fiables avec les formules avancées",
        "Compute reliable indicators with advanced formulas",
      ),
    ],
    modules: [
      {
        title: l("Formules avancées pour l'analyse", "Advanced formulas for analysis"),
        hours: 6,
        content: l(
          "RECHERCHEX, SOMME.SI.ENS, fonctions dynamiques, dates.",
          "XLOOKUP, SUMIFS, dynamic array functions, dates.",
        ),
      },
      {
        title: l("Tableaux croisés dynamiques avancés", "Advanced pivot tables"),
        hours: 6,
        content: l(
          "Regroupements, champs calculés, segments, graphiques croisés.",
          "Grouping, calculated fields, slicers, pivot charts.",
        ),
      },
      {
        title: l("Power Query", "Power Query"),
        hours: 8,
        content: l(
          "Importer (CSV, Excel, dossiers), nettoyer, fusionner, ajouter, actualiser.",
          "Importing (CSV, Excel, folders), cleaning, merging, appending, refreshing.",
        ),
      },
      {
        title: l("Restitution", "Reporting"),
        hours: 4,
        content: l(
          "Tableau de bord d'indicateurs prêt à partager.",
          "Shareable indicator dashboard.",
        ),
      },
    ],
    prerequisites: l(
      "Niveau Excel intermédiaire (formules SI, RECHERCHEV).",
      "Intermediate Excel (IF, VLOOKUP).",
    ),
    durationHours: 24,
    levels: ["intermediate", "advanced"],
    tiers: ["intermediate", "advanced"],
    audiences: ["students", "professionals", "companies"],
    faq: [OWN_DATA_FAQ],
    keywords: {
      fr: ["formation Excel avancé Lubumbashi", "Power Query", "tableau croisé dynamique"],
      en: ["Excel Power Query training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "power-bi",
    slug: COURSE_SLUGS["power-bi"],
    title: l("Power BI", "Power BI"),
    seoTitle: l("Formation Power BI à Lubumbashi", "Power BI training in Lubumbashi"),
    summary: l(
      "Créer des tableaux de bord interactifs et partager vos indicateurs avec Power BI.",
      "Build interactive dashboards and share your indicators with Power BI.",
    ),
    description: l(
      "Notre formation Power BI à Lubumbashi vous apprend à connecter vos sources (Excel, CSV, bases de données), à modéliser les données, à écrire vos premières mesures DAX et à publier des tableaux de bord interactifs pour votre direction ou vos bailleurs.",
      "Our Power BI training in Lubumbashi teaches you to connect your sources (Excel, CSV, databases), model data, write your first DAX measures and publish interactive dashboards for management or donors.",
    ),
    objectives: [
      l(
        "Importer et préparer des données avec Power Query",
        "Import and prepare data with Power Query",
      ),
      l("Construire un modèle de données relationnel", "Build a relational data model"),
      l("Créer des mesures DAX essentielles", "Create essential DAX measures"),
      l(
        "Concevoir et publier un tableau de bord interactif",
        "Design and publish an interactive dashboard",
      ),
    ],
    modules: [
      {
        title: l("Prise en main et import", "Getting started and importing"),
        hours: 4,
        content: l("Interface, connecteurs, Power Query.", "Interface, connectors, Power Query."),
      },
      {
        title: l("Modélisation", "Data modelling"),
        hours: 6,
        content: l(
          "Relations, schéma en étoile, table de dates.",
          "Relationships, star schema, date table.",
        ),
      },
      {
        title: l("DAX", "DAX"),
        hours: 6,
        content: l(
          "Colonnes calculées, mesures, CALCULATE, intelligence temporelle.",
          "Calculated columns, measures, CALCULATE, time intelligence.",
        ),
      },
      {
        title: l("Visualisation et publication", "Visualisation and publishing"),
        hours: 8,
        content: l(
          "Visuels, filtres, mise en page, publication et partage.",
          "Visuals, filters, layout, publishing and sharing.",
        ),
      },
    ],
    prerequisites: l(
      "Bonne pratique d'Excel ; idéalement « Excel pour l'analyse de données ».",
      'Good Excel skills; ideally "Excel for data analysis".',
    ),
    durationHours: 24,
    levels: ["intermediate", "advanced"],
    tiers: ["intermediate", "advanced"],
    audiences: ["students", "professionals", "companies"],
    faq: [
      OWN_DATA_FAQ,
      {
        question: l(
          "Power BI fonctionne-t-il avec une connexion lente ?",
          "Does Power BI work with a slow connection?",
        ),
        answer: l(
          "Power BI Desktop fonctionne entièrement hors connexion sur Windows. La connexion n'est nécessaire que pour publier et partager les rapports en ligne.",
          "Power BI Desktop works fully offline on Windows. A connection is only needed to publish and share reports online.",
        ),
      },
    ],
    keywords: {
      fr: ["formation Power BI Lubumbashi", "tableau de bord", "DAX"],
      en: ["Power BI training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "tableau",
    slug: COURSE_SLUGS.tableau,
    title: l("Tableau", "Tableau"),
    seoTitle: l("Formation Tableau à Lubumbashi", "Tableau training in Lubumbashi"),
    summary: l(
      "Visualiser et explorer vos données avec Tableau, de la connexion au tableau de bord.",
      "Visualise and explore your data with Tableau, from connection to dashboard.",
    ),
    description: l(
      "Tableau permet de créer des visualisations claires et interactives en quelques glisser-déposer. Vous apprenez à connecter vos données, à choisir le bon graphique, à créer des calculs et à assembler des tableaux de bord qui racontent une histoire.",
      "Tableau lets you create clear, interactive visualisations with a few drag-and-drops. You learn to connect data, choose the right chart, create calculations and assemble dashboards that tell a story.",
    ),
    objectives: [
      l("Connecter et préparer des sources de données", "Connect and prepare data sources"),
      l(
        "Choisir et construire la visualisation adaptée",
        "Choose and build the right visualisation",
      ),
      l("Créer des champs calculés et des paramètres", "Create calculated fields and parameters"),
      l("Assembler un tableau de bord interactif", "Assemble an interactive dashboard"),
    ],
    modules: [
      {
        title: l("Connexion et préparation", "Connecting and preparing"),
        hours: 4,
        content: l("Sources, jointures, types de données.", "Sources, joins, data types."),
      },
      {
        title: l("Visualisations", "Visualisations"),
        hours: 6,
        content: l(
          "Barres, courbes, cartes, filtres, hiérarchies.",
          "Bars, lines, maps, filters, hierarchies.",
        ),
      },
      {
        title: l("Calculs", "Calculations"),
        hours: 4,
        content: l(
          "Champs calculés, calculs de table, paramètres.",
          "Calculated fields, table calculations, parameters.",
        ),
      },
      {
        title: l("Tableaux de bord et histoires", "Dashboards and stories"),
        hours: 6,
        content: l("Mise en page, actions, publication.", "Layout, actions, publishing."),
      },
    ],
    prerequisites: l("Bonne pratique d'Excel.", "Good Excel skills."),
    durationHours: 20,
    levels: ["intermediate"],
    tiers: ["intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [SOFTWARE_FAQ, OWN_DATA_FAQ],
    keywords: {
      fr: ["formation Tableau Lubumbashi", "visualisation de données"],
      en: ["Tableau training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "spss",
    slug: COURSE_SLUGS.spss,
    title: l("SPSS", "SPSS"),
    seoTitle: l("Formation SPSS à Lubumbashi", "SPSS training in Lubumbashi"),
    summary: l(
      "Saisir, traiter et analyser des données d'enquête avec SPSS, pour vos études ou vos projets.",
      "Enter, process and analyse survey data with SPSS, for your studies or projects.",
    ),
    description: l(
      "Notre formation SPSS à Lubumbashi accompagne les étudiants (mémoires, thèses), les chercheurs et les chargés de suivi-évaluation des ONG. Vous apprenez à préparer une base de données, à produire des statistiques descriptives, à réaliser les tests les plus courants et à interpréter les résultats.",
      "Our SPSS training in Lubumbashi supports students (theses, dissertations), researchers and NGO M&E officers. You learn to prepare a dataset, produce descriptive statistics, run the most common tests and interpret the results.",
    ),
    objectives: [
      l("Créer et préparer une base de données dans SPSS", "Create and prepare a dataset in SPSS"),
      l(
        "Produire tableaux de fréquences, croisements et graphiques",
        "Produce frequency tables, cross-tabs and charts",
      ),
      l(
        "Réaliser les tests statistiques courants (khi², t de Student, ANOVA, corrélation)",
        "Run common statistical tests (chi-square, t-test, ANOVA, correlation)",
      ),
      l(
        "Interpréter et présenter les résultats dans un rapport",
        "Interpret and present results in a report",
      ),
    ],
    modules: [
      {
        title: l("Base de données", "Dataset"),
        hours: 5,
        content: l(
          "Variables, étiquettes, saisie, import depuis Excel ou Kobo.",
          "Variables, labels, data entry, importing from Excel or Kobo.",
        ),
      },
      {
        title: l("Préparation des données", "Data preparation"),
        hours: 5,
        content: l(
          "Recodage, calcul de variables, valeurs manquantes.",
          "Recoding, computing variables, missing values.",
        ),
      },
      {
        title: l("Statistiques descriptives", "Descriptive statistics"),
        hours: 6,
        content: l(
          "Fréquences, moyennes, tableaux croisés, graphiques.",
          "Frequencies, means, cross-tabs, charts.",
        ),
      },
      {
        title: l("Statistiques inférentielles", "Inferential statistics"),
        hours: 8,
        content: l(
          "Khi², t de Student, ANOVA, corrélation, régression simple, interprétation.",
          "Chi-square, t-test, ANOVA, correlation, simple regression, interpretation.",
        ),
      },
    ],
    prerequisites: l("Notions de base en statistiques et en Excel.", "Basic statistics and Excel."),
    durationHours: 24,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [
      {
        question: l(
          "Pouvez-vous m'accompagner pour l'analyse de mon mémoire ?",
          "Can you support me with my thesis analysis?",
        ),
        answer: l(
          "Oui. Le formateur vous apprend à réaliser vous-même les analyses sur vos propres données et à interpréter correctement les résultats.",
          "Yes. The trainer teaches you to run the analyses yourself on your own data and to interpret the results correctly.",
        ),
      },
      SOFTWARE_FAQ,
    ],
    keywords: {
      fr: ["formation SPSS Lubumbashi", "analyse statistique mémoire", "SPSS étudiant"],
      en: ["SPSS training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "stata",
    slug: COURSE_SLUGS.stata,
    title: l("Stata", "Stata"),
    seoTitle: l("Formation Stata à Lubumbashi", "Stata training in Lubumbashi"),
    summary: l(
      "Analyser des données avec Stata : gestion de bases, statistiques, régressions et fichiers do.",
      "Analyse data with Stata: data management, statistics, regressions and do-files.",
    ),
    description: l(
      "Stata est très utilisé en économie, en santé publique et dans les enquêtes ménages. Vous apprenez à gérer des bases de données, à automatiser vos analyses avec des fichiers do, à réaliser des régressions et à exporter des tableaux de résultats propres.",
      "Stata is widely used in economics, public health and household surveys. You learn to manage datasets, automate analyses with do-files, run regressions and export clean result tables.",
    ),
    objectives: [
      l("Importer, nettoyer et fusionner des bases de données", "Import, clean and merge datasets"),
      l("Écrire des fichiers do reproductibles", "Write reproducible do-files"),
      l(
        "Réaliser statistiques descriptives et régressions",
        "Run descriptive statistics and regressions",
      ),
      l("Exporter des tableaux et graphiques de qualité", "Export quality tables and charts"),
    ],
    modules: [
      {
        title: l("Prise en main et fichiers do", "Getting started and do-files"),
        hours: 5,
        content: l(
          "Interface, syntaxe, journal, reproductibilité.",
          "Interface, syntax, logs, reproducibility.",
        ),
      },
      {
        title: l("Gestion des données", "Data management"),
        hours: 6,
        content: l(
          "Import, labels, recodage, merge, append, reshape.",
          "Import, labels, recoding, merge, append, reshape.",
        ),
      },
      {
        title: l("Statistiques et graphiques", "Statistics and graphs"),
        hours: 6,
        content: l("Descriptifs, tests, graphiques.", "Descriptives, tests, graphs."),
      },
      {
        title: l("Régressions", "Regressions"),
        hours: 7,
        content: l(
          "Linéaire, logistique, interprétation, export des résultats.",
          "Linear, logistic, interpretation, exporting results.",
        ),
      },
    ],
    prerequisites: l(
      "Notions de statistiques ; aucune expérience de Stata requise.",
      "Basic statistics; no prior Stata experience needed.",
    ),
    durationHours: 24,
    levels: ["basic", "intermediate", "advanced"],
    tiers: ["beginner", "intermediate", "advanced"],
    audiences: ["students", "professionals", "companies"],
    faq: [SOFTWARE_FAQ, OWN_DATA_FAQ],
    keywords: {
      fr: ["formation Stata Lubumbashi", "économétrie"],
      en: ["Stata training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "r",
    slug: COURSE_SLUGS.r,
    title: l("R et RStudio", "R and RStudio"),
    seoTitle: l("Formation R et RStudio à Lubumbashi", "R and RStudio training in Lubumbashi"),
    summary: l(
      "Analyser et visualiser des données avec R, logiciel libre et gratuit.",
      "Analyse and visualise data with R, free and open-source software.",
    ),
    description: l(
      "R est un logiciel de statistique gratuit, très puissant, utilisé par les chercheurs et les analystes du monde entier. Avec RStudio, vous apprenez à importer et manipuler des données (tidyverse), à produire des statistiques et des graphiques de qualité (ggplot2) et à générer des rapports automatiques.",
      "R is a free, powerful statistics software used by researchers and analysts worldwide. With RStudio, you learn to import and manipulate data (tidyverse), produce statistics and quality graphics (ggplot2) and generate automated reports.",
    ),
    objectives: [
      l("Maîtriser les bases du langage R et de RStudio", "Master the basics of R and RStudio"),
      l("Manipuler des données avec le tidyverse", "Manipulate data with the tidyverse"),
      l("Créer des graphiques de qualité avec ggplot2", "Create quality graphics with ggplot2"),
      l(
        "Réaliser des analyses statistiques et des rapports reproductibles",
        "Run statistical analyses and reproducible reports",
      ),
    ],
    modules: [
      {
        title: l("Bases de R", "R basics"),
        hours: 6,
        content: l(
          "RStudio, objets, vecteurs, data frames, packages.",
          "RStudio, objects, vectors, data frames, packages.",
        ),
      },
      {
        title: l("Manipulation de données", "Data manipulation"),
        hours: 8,
        content: l("Import, dplyr, tidyr, jointures.", "Import, dplyr, tidyr, joins."),
      },
      {
        title: l("Visualisation", "Visualisation"),
        hours: 6,
        content: l(
          "ggplot2 : graphiques, couleurs, facettes, export.",
          "ggplot2: charts, colours, facets, export.",
        ),
      },
      {
        title: l("Statistiques et rapports", "Statistics and reports"),
        hours: 10,
        content: l(
          "Tests, régressions, R Markdown / Quarto.",
          "Tests, regressions, R Markdown / Quarto.",
        ),
      },
    ],
    prerequisites: l(
      "Notions de statistiques ; aucune expérience de programmation requise.",
      "Basic statistics; no programming experience needed.",
    ),
    durationHours: 30,
    levels: ["basic", "intermediate", "advanced"],
    tiers: ["beginner", "intermediate", "advanced"],
    audiences: ["students", "professionals", "companies"],
    faq: [
      {
        question: l("R est-il vraiment gratuit ?", "Is R really free?"),
        answer: l(
          "Oui, R et RStudio Desktop sont gratuits. C'est une excellente option pour les étudiants et les organisations au budget limité.",
          "Yes, R and RStudio Desktop are free. It is an excellent option for students and organisations on a tight budget.",
        ),
      },
      OWN_DATA_FAQ,
    ],
    keywords: {
      fr: ["formation R Lubumbashi", "RStudio", "statistiques R"],
      en: ["R training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "python",
    slug: COURSE_SLUGS.python,
    title: l(
      "Python pour l'analyse de données (pandas, matplotlib)",
      "Python for data analysis (pandas, matplotlib)",
    ),
    seoTitle: l(
      "Formation Python analyse de données à Lubumbashi",
      "Python data analysis training in Lubumbashi",
    ),
    summary: l(
      "Apprendre Python pour nettoyer, analyser et visualiser des données avec pandas et matplotlib.",
      "Learn Python to clean, analyse and visualise data with pandas and matplotlib.",
    ),
    description: l(
      "Python est le langage le plus demandé en analyse de données. Cette formation part des bases de la programmation pour arriver à l'analyse de vrais jeux de données avec pandas et à leur visualisation avec matplotlib, dans des notebooks Jupyter.",
      "Python is the most in-demand language for data analysis. This course starts from programming basics and goes on to analysing real datasets with pandas and visualising them with matplotlib, in Jupyter notebooks.",
    ),
    objectives: [
      l("Écrire des programmes Python simples", "Write simple Python programs"),
      l(
        "Charger, nettoyer et transformer des données avec pandas",
        "Load, clean and transform data with pandas",
      ),
      l("Visualiser des données avec matplotlib", "Visualise data with matplotlib"),
      l("Automatiser des traitements répétitifs", "Automate repetitive processing"),
    ],
    modules: [
      {
        title: l("Bases de Python", "Python basics"),
        hours: 8,
        content: l(
          "Variables, listes, conditions, boucles, fonctions, Jupyter.",
          "Variables, lists, conditions, loops, functions, Jupyter.",
        ),
      },
      {
        title: l("pandas", "pandas"),
        hours: 10,
        content: l(
          "DataFrame, import CSV/Excel, filtres, regroupements, fusions.",
          "DataFrames, CSV/Excel import, filters, grouping, merges.",
        ),
      },
      {
        title: l("Visualisation", "Visualisation"),
        hours: 6,
        content: l(
          "matplotlib : courbes, barres, histogrammes, mise en forme.",
          "matplotlib: lines, bars, histograms, styling.",
        ),
      },
      {
        title: l("Projet", "Project"),
        hours: 6,
        content: l(
          "Analyse complète d'un jeu de données et rapport.",
          "Full analysis of a dataset and report.",
        ),
      },
    ],
    prerequisites: l(
      "Bonne pratique de l'ordinateur ; aucune expérience de programmation requise.",
      "Good computer skills; no programming experience needed.",
    ),
    durationHours: 30,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [
      {
        question: l(
          "Je n'ai jamais programmé : est-ce possible ?",
          "I have never programmed: is it possible?",
        ),
        answer: l(
          "Oui. Le premier module part de zéro. Il faut surtout de la régularité et un peu de pratique entre les séances.",
          "Yes. The first module starts from scratch. What matters most is regularity and some practice between sessions.",
        ),
      },
      OWN_DATA_FAQ,
    ],
    keywords: {
      fr: ["formation Python Lubumbashi", "pandas", "analyse de données Python"],
      en: ["Python data analysis Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "epi-info",
    slug: COURSE_SLUGS["epi-info"],
    title: l("Epi Info", "Epi Info"),
    seoTitle: l("Formation Epi Info à Lubumbashi", "Epi Info training in Lubumbashi"),
    summary: l(
      "Concevoir des questionnaires et analyser des données épidémiologiques avec Epi Info.",
      "Design questionnaires and analyse epidemiological data with Epi Info.",
    ),
    description: l(
      "Epi Info, logiciel gratuit développé pour la santé publique, est utilisé par les zones de santé, les hôpitaux et les ONG. Vous apprenez à créer un formulaire de saisie, à gérer les données d'une enquête ou d'une surveillance et à produire les analyses épidémiologiques de base.",
      "Epi Info, free software built for public health, is used by health zones, hospitals and NGOs. You learn to create a data entry form, manage survey or surveillance data and produce basic epidemiological analyses.",
    ),
    objectives: [
      l("Créer un formulaire de saisie dans Epi Info", "Create a data entry form in Epi Info"),
      l("Saisir, importer et contrôler des données", "Enter, import and check data"),
      l(
        "Calculer fréquences, taux et mesures d'association",
        "Compute frequencies, rates and measures of association",
      ),
      l(
        "Produire tableaux, graphiques et cartes simples",
        "Produce tables, charts and simple maps",
      ),
    ],
    modules: [
      {
        title: l("Formulaires", "Forms"),
        hours: 4,
        content: l(
          "Conception, types de champs, contrôles de saisie.",
          "Design, field types, entry checks.",
        ),
      },
      {
        title: l("Gestion des données", "Data management"),
        hours: 4,
        content: l("Saisie, import, nettoyage.", "Entry, import, cleaning."),
      },
      {
        title: l("Analyse épidémiologique", "Epidemiological analysis"),
        hours: 6,
        content: l(
          "Fréquences, tableaux 2×2, risques relatifs, odds ratios.",
          "Frequencies, 2×2 tables, relative risks, odds ratios.",
        ),
      },
      {
        title: l("Restitution", "Reporting"),
        hours: 2,
        content: l("Graphiques, cartes, rapport.", "Charts, maps, report."),
      },
    ],
    prerequisites: l(
      "Savoir utiliser un ordinateur ; notions d'épidémiologie utiles.",
      "Computer skills; basic epidemiology helpful.",
    ),
    durationHours: 16,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [OWN_DATA_FAQ],
    keywords: {
      fr: ["formation Epi Info Lubumbashi", "santé publique"],
      en: ["Epi Info training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "kobotoolbox",
    slug: COURSE_SLUGS.kobotoolbox,
    title: l("KoboToolbox", "KoboToolbox"),
    seoTitle: l("Formation KoboToolbox à Lubumbashi", "KoboToolbox training in Lubumbashi"),
    summary: l(
      "Créer des questionnaires mobiles, collecter sur le terrain et exporter vos données avec KoboToolbox.",
      "Build mobile questionnaires, collect in the field and export your data with KoboToolbox.",
    ),
    description: l(
      "KoboToolbox est l'outil de collecte de données mobile le plus utilisé par les ONG et les projets humanitaires. Vous apprenez à concevoir un questionnaire (y compris en XLSForm), à collecter hors connexion avec KoboCollect, à gérer les données et à les exporter vers Excel, SPSS ou Power BI.",
      "KoboToolbox is the mobile data collection tool most used by NGOs and humanitarian projects. You learn to design a questionnaire (including in XLSForm), collect offline with KoboCollect, manage data and export it to Excel, SPSS or Power BI.",
    ),
    objectives: [
      l(
        "Concevoir un questionnaire avec le Formbuilder et en XLSForm",
        "Design a questionnaire with the Formbuilder and in XLSForm",
      ),
      l(
        "Ajouter logique de saut, contraintes et calculs",
        "Add skip logic, constraints and calculations",
      ),
      l("Collecter hors connexion avec KoboCollect", "Collect offline with KoboCollect"),
      l("Superviser la collecte et exporter les données", "Monitor collection and export data"),
    ],
    modules: [
      {
        title: l("Conception de formulaires", "Form design"),
        hours: 4,
        content: l(
          "Formbuilder, types de questions, groupes.",
          "Formbuilder, question types, groups.",
        ),
      },
      {
        title: l("XLSForm avancé", "Advanced XLSForm"),
        hours: 5,
        content: l(
          "Logique de saut, contraintes, calculs, répétitions.",
          "Skip logic, constraints, calculations, repeats.",
        ),
      },
      {
        title: l("Collecte terrain", "Field collection"),
        hours: 3,
        content: l(
          "KoboCollect, travail hors connexion, GPS, photos.",
          "KoboCollect, offline work, GPS, photos.",
        ),
      },
      {
        title: l("Gestion et export", "Management and export"),
        hours: 4,
        content: l(
          "Validation, exports, partage, protection des données.",
          "Validation, exports, sharing, data protection.",
        ),
      },
    ],
    prerequisites: l(
      "Savoir utiliser un ordinateur et un smartphone Android ; Excel de base pour XLSForm.",
      "Computer and Android smartphone skills; basic Excel for XLSForm.",
    ),
    durationHours: 16,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [
      {
        question: l(
          "La collecte fonctionne-t-elle sans réseau ?",
          "Does collection work without network?",
        ),
        answer: l(
          "Oui : KoboCollect enregistre les formulaires sur le téléphone et les envoie dès que la connexion revient.",
          "Yes: KoboCollect saves forms on the phone and sends them as soon as the connection returns.",
        ),
      },
      OWN_DATA_FAQ,
    ],
    keywords: {
      fr: ["formation KoboToolbox Lubumbashi", "collecte de données mobile", "XLSForm"],
      en: ["KoboToolbox training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "odk",
    slug: COURSE_SLUGS.odk,
    title: l("ODK (Open Data Kit)", "ODK (Open Data Kit)"),
    seoTitle: l("Formation ODK à Lubumbashi", "ODK training in Lubumbashi"),
    summary: l(
      "Collecter des données sur smartphone avec ODK Collect et gérer vos projets avec ODK Central.",
      "Collect data on smartphones with ODK Collect and manage projects with ODK Central.",
    ),
    description: l(
      "ODK est une solution libre de collecte de données mobile, très utilisée pour les enquêtes de terrain. Vous apprenez à rédiger vos formulaires en XLSForm, à les déployer sur ODK Central, à collecter avec ODK Collect et à récupérer des données propres pour l'analyse.",
      "ODK is an open-source mobile data collection solution widely used for field surveys. You learn to write forms in XLSForm, deploy them on ODK Central, collect with ODK Collect and retrieve clean data for analysis.",
    ),
    objectives: [
      l("Écrire des formulaires XLSForm robustes", "Write robust XLSForm forms"),
      l(
        "Déployer et gérer un projet sur ODK Central",
        "Deploy and manage a project on ODK Central",
      ),
      l("Organiser la collecte avec ODK Collect", "Organise collection with ODK Collect"),
      l("Exporter et contrôler la qualité des données", "Export data and check its quality"),
    ],
    modules: [
      {
        title: l("XLSForm", "XLSForm"),
        hours: 6,
        content: l(
          "Structure, types, logique, contraintes, choix en cascade.",
          "Structure, types, logic, constraints, cascading choices.",
        ),
      },
      {
        title: l("ODK Central", "ODK Central"),
        hours: 4,
        content: l(
          "Projets, utilisateurs, versions de formulaires.",
          "Projects, users, form versions.",
        ),
      },
      {
        title: l("ODK Collect", "ODK Collect"),
        hours: 3,
        content: l(
          "Installation, collecte hors connexion, envoi.",
          "Installation, offline collection, sending.",
        ),
      },
      {
        title: l("Données", "Data"),
        hours: 3,
        content: l(
          "Export, contrôle qualité, préparation pour l'analyse.",
          "Export, quality checks, preparing for analysis.",
        ),
      },
    ],
    prerequisites: l(
      "Excel de base ; un smartphone Android.",
      "Basic Excel; an Android smartphone.",
    ),
    durationHours: 16,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [
      {
        question: l(
          "ODK ou KoboToolbox : lequel choisir ?",
          "ODK or KoboToolbox: which should I choose?",
        ),
        answer: l(
          "Les deux utilisent XLSForm. KoboToolbox est plus simple à démarrer (serveur fourni) ; ODK Central offre plus de contrôle si votre organisation gère son propre serveur. Nous vous conseillons selon votre projet.",
          "Both use XLSForm. KoboToolbox is easier to start with (server provided); ODK Central gives more control if your organisation runs its own server. We will advise you based on your project.",
        ),
      },
    ],
    keywords: {
      fr: ["formation ODK Lubumbashi", "Open Data Kit", "collecte terrain"],
      en: ["ODK training Lubumbashi"],
    },
  },
  {
    ...DATA_BASE,
    id: "qgis",
    slug: COURSE_SLUGS.qgis,
    title: l("QGIS (cartographie et SIG)", "QGIS (mapping and GIS)"),
    seoTitle: l("Formation QGIS à Lubumbashi", "QGIS training in Lubumbashi"),
    summary: l(
      "Créer des cartes et analyser des données géographiques avec QGIS, logiciel SIG libre.",
      "Create maps and analyse geographic data with QGIS, free GIS software.",
    ),
    description: l(
      "QGIS est le logiciel de système d'information géographique (SIG) gratuit de référence. Vous apprenez à importer des données GPS et des fonds de carte, à réaliser des analyses spatiales simples et à produire des cartes claires pour vos rapports : zones de santé, sites miniers, projets, enquêtes géolocalisées.",
      "QGIS is the leading free geographic information system (GIS) software. You learn to import GPS data and base maps, run simple spatial analyses and produce clear maps for your reports: health zones, mining sites, projects, geolocated surveys.",
    ),
    objectives: [
      l(
        "Comprendre les données géographiques (vecteur, raster, projections)",
        "Understand geographic data (vector, raster, projections)",
      ),
      l(
        "Importer des points GPS et des données d'enquête (Kobo, ODK)",
        "Import GPS points and survey data (Kobo, ODK)",
      ),
      l("Réaliser des analyses spatiales simples", "Run simple spatial analyses"),
      l("Mettre en page des cartes professionnelles", "Lay out professional maps"),
    ],
    modules: [
      {
        title: l("Bases du SIG", "GIS basics"),
        hours: 5,
        content: l(
          "Couches, systèmes de coordonnées, fonds de carte OpenStreetMap.",
          "Layers, coordinate systems, OpenStreetMap base maps.",
        ),
      },
      {
        title: l("Données", "Data"),
        hours: 6,
        content: l(
          "Import CSV/GPS, numérisation, tables attributaires, jointures.",
          "CSV/GPS import, digitising, attribute tables, joins.",
        ),
      },
      {
        title: l("Analyse spatiale", "Spatial analysis"),
        hours: 6,
        content: l(
          "Sélections, zones tampons, intersections, statistiques par zone.",
          "Selections, buffers, intersections, zonal statistics.",
        ),
      },
      {
        title: l("Cartographie", "Map making"),
        hours: 7,
        content: l(
          "Symbologie, étiquettes, mise en page, export.",
          "Symbology, labels, layout, export.",
        ),
      },
    ],
    prerequisites: l(
      "Bonne pratique de l'ordinateur et d'Excel.",
      "Good computer and Excel skills.",
    ),
    durationHours: 24,
    levels: ["basic", "intermediate"],
    tiers: ["beginner", "intermediate"],
    audiences: ["students", "professionals", "companies"],
    faq: [
      {
        question: l("QGIS est-il gratuit ?", "Is QGIS free?"),
        answer: l(
          "Oui, QGIS est un logiciel libre et gratuit, disponible sur Windows, macOS et Linux.",
          "Yes, QGIS is free, open-source software available on Windows, macOS and Linux.",
        ),
      },
      OWN_DATA_FAQ,
    ],
    keywords: {
      fr: ["formation QGIS Lubumbashi", "cartographie SIG", "système d'information géographique"],
      en: ["QGIS training Lubumbashi"],
    },
  },
];
