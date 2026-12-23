/**
 * Test de chinois (débutant → avancé) et tests de bureautique / d'analyse de données
 * (auto-évaluation + 5 questions pratiques). Bonne réponse toujours écrite en premier.
 * À faire relire par un formateur avant l'ouverture au public (décision DT.4).
 */
import { l } from "../types";
import { type LanguageTest, type SkillsTest, levelBank, question } from "./types";

const CHINESE_BANK: LanguageTest["bank"] = {
  beginner: levelBank("zh", "beginner", [
    [
      l("Que signifie 你好 (nǐ hǎo) ?", "What does 你好 (nǐ hǎo) mean?"),
      l("Bonjour", "Hello"),
      l("Merci", "Thank you"),
      l("Au revoir", "Goodbye"),
      l("Pardon", "Sorry"),
    ],
    [
      l("Comment dit-on « merci » ?", "How do you say “thank you”?"),
      "谢谢 (xièxie)",
      "再见 (zàijiàn)",
      "对不起 (duìbuqǐ)",
      "你好 (nǐ hǎo)",
    ],
    [
      l("Que signifie 三 (sān) ?", "What does 三 (sān) mean?"),
      l("trois", "three"),
      l("deux", "two"),
      l("cinq", "five"),
      l("dix", "ten"),
    ],
    [
      l(
        "Complétez : 我 ___ 学生。 (Je suis étudiant.)",
        "Complete: 我 ___ 学生。 (I am a student.)",
      ),
      "是 (shì)",
      "有 (yǒu)",
      "在 (zài)",
      "叫 (jiào)",
    ],
    [
      l("Que signifie 水 (shuǐ) ?", "What does 水 (shuǐ) mean?"),
      l("eau", "water"),
      l("feu", "fire"),
      l("riz", "rice"),
      l("thé", "tea"),
    ],
    [
      l("Que signifie 你叫什么名字？", "What does 你叫什么名字？ mean?"),
      l("Comment t'appelles-tu ?", "What is your name?"),
      l("Quel âge as-tu ?", "How old are you?"),
      l("Où habites-tu ?", "Where do you live?"),
      l("Comment vas-tu ?", "How are you?"),
    ],
    [
      l("Comment dit-on « au revoir » ?", "How do you say “goodbye”?"),
      "再见 (zàijiàn)",
      "谢谢 (xièxie)",
      "没关系 (méi guānxi)",
      "早上好 (zǎoshang hǎo)",
    ],
    [
      l("Que signifie 中国 (Zhōngguó) ?", "What does 中国 (Zhōngguó) mean?"),
      l("la Chine", "China"),
      l("le Congo", "Congo"),
      l("la France", "France"),
      l("l'Afrique", "Africa"),
    ],
  ]),
  intermediate: levelBank("zh", "intermediate", [
    [
      l(
        "Complétez : 我昨天 ___ 了一本书。 (J'ai acheté un livre hier.)",
        "Complete: 我昨天 ___ 了一本书。 (I bought a book yesterday.)",
      ),
      "买 (mǎi)",
      "卖 (mài)",
      "去 (qù)",
      "来 (lái)",
    ],
    [
      l(
        "Quel spécificatif utilise-t-on pour les livres : 一 ___ 书 ?",
        "Which measure word is used for books: 一 ___ 书?",
      ),
      "本 (běn)",
      "张 (zhāng)",
      "只 (zhī)",
      "条 (tiáo)",
    ],
    [
      l(
        "Complétez : 他 ___ 北京工作。 (Il travaille à Pékin.)",
        "Complete: 他 ___ 北京工作。 (He works in Beijing.)",
      ),
      "在 (zài)",
      "是 (shì)",
      "有 (yǒu)",
      "去 (qù)",
    ],
    [
      l("Que signifie 我们明天见 ?", "What does 我们明天见 mean?"),
      l("À demain", "See you tomorrow"),
      l("À ce soir", "See you tonight"),
      l("Bonne nuit", "Good night"),
      l("À la semaine prochaine", "See you next week"),
    ],
    [
      l(
        "Complétez : 我 ___ 说中文，但是说得不好。 (Je sais parler chinois, mais mal.)",
        "Complete: 我 ___ 说中文，但是说得不好。 (I can speak Chinese, but not well.)",
      ),
      "会 (huì)",
      "要 (yào)",
      "想 (xiǎng)",
      "得 (děi)",
    ],
    [
      l("Comment demande-t-on « Combien ça coûte ? »", "How do you ask “How much is it?”"),
      "多少钱？ (duōshao qián?)",
      "几点了？ (jǐ diǎn le?)",
      "在哪儿？ (zài nǎr?)",
      "怎么样？ (zěnmeyàng?)",
    ],
    [
      l(
        "Complétez : 这个比那个 ___。 (Celui-ci est plus cher que celui-là.)",
        "Complete: 这个比那个 ___。 (This one is more expensive than that one.)",
      ),
      "贵 (guì)",
      "很贵 (hěn guì)",
      "最贵 (zuì guì)",
      "太贵 (tài guì)",
    ],
    [
      l("Que signifie 上个星期 (shàng ge xīngqī) ?", "What does 上个星期 (shàng ge xīngqī) mean?"),
      l("la semaine dernière", "last week"),
      l("la semaine prochaine", "next week"),
      l("cette semaine", "this week"),
      l("le week-end", "the weekend"),
    ],
  ]),
  advanced: levelBank("zh", "advanced", [
    [
      l("Complétez : 虽然下雨，___ 我们还是去了。", "Complete: 虽然下雨，___ 我们还是去了。"),
      "但是 (dànshì)",
      "因为 (yīnwèi)",
      "所以 (suǒyǐ)",
      "如果 (rúguǒ)",
    ],
    [
      l("Complétez : 我把作业 ___ 完了。", "Complete: 我把作业 ___ 完了。"),
      "做 (zuò)",
      "在 (zài)",
      "被 (bèi)",
      "给 (gěi)",
    ],
    [
      l(
        "Complétez : 合同已经 ___ 经理签了。 (Le contrat a déjà été signé par le directeur.)",
        "Complete: 合同已经 ___ 经理签了。 (The contract has already been signed by the manager.)",
      ),
      "被 (bèi)",
      "把 (bǎ)",
      "对 (duì)",
      "从 (cóng)",
    ],
    [
      l("Que signifie 安全第一 (ānquán dì yī) ?", "What does 安全第一 (ānquán dì yī) mean?"),
      l("La sécurité d'abord", "Safety first"),
      l("Premier arrivé, premier servi", "First come, first served"),
      l("Zone interdite", "No entry"),
      l("Premier jour de travail", "First day at work"),
    ],
    [
      l(
        "Complétez : 我们 ___ 准时完成这个项目。 (Nous devons terminer ce projet à temps.)",
        "Complete: 我们 ___ 准时完成这个项目。 (We must finish this project on time.)",
      ),
      "必须 (bìxū)",
      "可能 (kěnéng)",
      "已经 (yǐjīng)",
      "刚才 (gāngcái)",
    ],
    [
      l("Complétez : 他说中文说 ___ 很流利。", "Complete: 他说中文说 ___ 很流利。"),
      "得 (de)",
      "的 (de)",
      "地 (de)",
      "了 (le)",
    ],
    [
      l("Que signifie 合作愉快 (hézuò yúkuài) ?", "What does 合作愉快 (hézuò yúkuài) mean?"),
      l("Bonne collaboration !", "To a good partnership!"),
      l("Joyeux anniversaire !", "Happy birthday!"),
      l("Bon voyage !", "Have a good trip!"),
      l("Bon appétit !", "Enjoy your meal!"),
    ],
    [
      l(
        "Complétez : 如果明天不下雨，我们 ___ 去工地。",
        "Complete: 如果明天不下雨，我们 ___ 去工地。",
      ),
      "就 (jiù)",
      "才 (cái)",
      "被 (bèi)",
      "把 (bǎ)",
    ],
  ]),
};

export const CHINESE_TEST: LanguageTest = {
  id: "chinese",
  kind: "language",
  courseId: "chinese",
  scale: "chinese",
  levels: ["beginner", "intermediate", "advanced"],
  plans: {
    adult: [
      ["beginner", 8],
      ["intermediate", 8],
      ["advanced", 8],
    ],
  },
  bank: CHINESE_BANK,
  slug: l("chinois", "chinese"),
  name: l("Chinois mandarin", "Mandarin Chinese"),
  seoTitle: l("Test de niveau de chinois gratuit", "Free Chinese placement test"),
  description: l(
    "Évaluez gratuitement votre niveau de chinois mandarin en ligne, avec un résultat immédiat et une formation conseillée à Lubumbashi.",
    "Check your Mandarin Chinese level online for free, with an instant result and a recommended course in Lubumbashi.",
  ),
};

export const OFFICE_TEST: SkillsTest = {
  id: "office",
  kind: "skills",
  domain: "office",
  slug: l("bureautique", "office-software"),
  name: l("Bureautique", "Office software"),
  seoTitle: l("Test de niveau en bureautique gratuit", "Free office software skills test"),
  description: l(
    "Word, Excel, PowerPoint, Internet : évaluez gratuitement votre niveau en bureautique et découvrez la formation qui vous convient.",
    "Word, Excel, PowerPoint, internet: check your office software level for free and find the right course.",
  ),
  practical: [
    question(
      "of-1",
      l("Quel raccourci copie la sélection ?", "Which shortcut copies the selection?"),
      ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
    ),
    question(
      "of-2",
      l(
        "Dans Excel, quelle formule additionne les cellules A1 à A10 ?",
        "In Excel, which formula adds up cells A1 to A10?",
      ),
      [
        l("=SOMME(A1:A10)", "=SUM(A1:A10)"),
        l("=SOMME(A1;A10)", "=SUM(A1,A10)"),
        "=A1+A10",
        l("=TOTAL(A1-A10)", "=TOTAL(A1-A10)"),
      ],
    ),
    question(
      "of-3",
      l(
        "Dans Word, qu'est-ce qui permet de créer automatiquement une table des matières ?",
        "In Word, what lets you create a table of contents automatically?",
      ),
      [
        l("Les styles de titre", "Heading styles"),
        l("La mise en gras", "Bold text"),
        l("Les tabulations", "Tab stops"),
        l("Le surlignage", "Highlighting"),
      ],
    ),
    question(
      "of-4",
      l(
        "Dans Excel, que signifient les $ dans $A$1 ?",
        "In Excel, what do the $ signs in $A$1 mean?",
      ),
      [
        l("Une référence absolue", "An absolute reference"),
        l("Un montant en dollars", "An amount in dollars"),
        l("Une cellule masquée", "A hidden cell"),
        l("Une erreur de formule", "A formula error"),
      ],
    ),
    question(
      "of-5",
      l(
        "Quelle fonction Excel recherche une valeur dans un tableau ?",
        "Which Excel function looks up a value in a table?",
      ),
      [
        l("RECHERCHEX ou RECHERCHEV", "XLOOKUP or VLOOKUP"),
        l("NB.SI", "COUNTIF"),
        l("ARRONDI", "ROUND"),
        "CONCAT",
      ],
    ),
  ],
};

export const DATA_TEST: SkillsTest = {
  id: "data",
  kind: "skills",
  domain: "data",
  slug: l("analyse-de-donnees", "data-analysis"),
  name: l("Analyse de données", "Data analysis"),
  seoTitle: l("Test de niveau en analyse de données gratuit", "Free data analysis skills test"),
  description: l(
    "Excel, Power BI, SPSS, Stata, R, KoboToolbox… : évaluez gratuitement votre niveau en analyse de données et trouvez la bonne formation.",
    "Excel, Power BI, SPSS, Stata, R, KoboToolbox…: check your data analysis level for free and find the right course.",
  ),
  practical: [
    question(
      "da-1",
      l(
        "Pour décrire des revenus très inégaux, quel indicateur est le moins influencé par les valeurs extrêmes ?",
        "To describe very unequal incomes, which measure is least affected by extreme values?",
      ),
      [
        l("La médiane", "The median"),
        l("La moyenne", "The mean"),
        l("Le maximum", "The maximum"),
        l("La somme", "The sum"),
      ],
    ),
    question(
      "da-2",
      l(
        "La variable « sexe » (homme / femme) est une variable :",
        "The variable “sex” (male / female) is:",
      ),
      [
        l("Qualitative", "Categorical"),
        l("Quantitative continue", "Continuous numerical"),
        l("Quantitative discrète", "Discrete numerical"),
        l("Temporelle", "A date variable"),
      ],
    ),
    question(
      "da-3",
      l(
        "Quel outil résume rapidement des données par catégories dans Excel ?",
        "Which tool quickly summarises data by category in Excel?",
      ),
      [
        l("Un tableau croisé dynamique", "A pivot table"),
        l("Un graphique en secteurs", "A pie chart"),
        l("La mise en forme conditionnelle", "Conditional formatting"),
        l("Le correcteur d'orthographe", "The spell checker"),
      ],
    ),
    question(
      "da-4",
      l(
        "Pour tester le lien entre deux variables qualitatives, on utilise souvent :",
        "To test the link between two categorical variables, you often use:",
      ),
      [
        l("Le test du khi-deux", "The chi-square test"),
        l("Le test t de Student", "Student's t-test"),
        l("La moyenne mobile", "A moving average"),
        l("L'écart-type", "The standard deviation"),
      ],
    ),
    question(
      "da-5",
      l(
        "Une valeur p de 0,03 avec un seuil de 5 % signifie que :",
        "A p-value of 0.03 with a 5% threshold means that:",
      ),
      [
        l(
          "Le résultat est statistiquement significatif",
          "The result is statistically significant",
        ),
        l("Le résultat n'est pas significatif", "The result is not significant"),
        l("3 % des données sont manquantes", "3% of the data is missing"),
        l("L'échantillon est trop petit", "The sample is too small"),
      ],
    ),
  ],
};
