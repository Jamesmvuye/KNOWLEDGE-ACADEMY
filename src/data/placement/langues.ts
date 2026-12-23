/**
 * Banques de questions : anglais, espagnol, allemand (échelle CECRL).
 * Pour chaque ligne : [phrase à compléter, BONNE RÉPONSE, autres réponses…].
 * À faire relire par un formateur avant l'ouverture au public (décision DT.4).
 */
import { l } from "../types";
import { type LanguageTest, type QuizQuestion, levelBank } from "./types";

const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** Adultes : 5 questions par niveau (30). Primaire : A1-A2 (20). Secondaire : A1-B2 (20). */
const CEFR_PLANS: LanguageTest["plans"] = {
  adult: CEFR.map((lv) => [lv, 5]),
  primary: [
    ["A1", 10],
    ["A2", 10],
  ],
  secondary: [
    ["A1", 5],
    ["A2", 5],
    ["B1", 5],
    ["B2", 5],
  ],
};

function bank(prefix: string, rows: Record<string, string[][]>): Record<string, QuizQuestion[]> {
  return Object.fromEntries(
    Object.entries(rows).map(([level, r]) => [level, levelBank(prefix, level, r)]),
  );
}

const ENGLISH = bank("en", {
  A1: [
    ["She ___ a teacher.", "is", "are", "am", "be"],
    ["I ___ two brothers.", "have", "has", "am", "having"],
    ["___ you like football?", "Do", "Does", "Are", "Is"],
    ["There ___ a book on the table.", "is", "are", "be", "have"],
    ["My father ___ to work every day.", "goes", "go", "going", "gone"],
    ["What time ___ it?", "is", "are", "do", "has"],
    ["This is ___ apple.", "an", "a", "some", "many"],
    ["They ___ at school yesterday.", "were", "was", "are", "is"],
    ["Can you ___ me, please?", "help", "helping", "helps", "to help"],
    ["I usually have breakfast ___ 7 o'clock.", "at", "in", "on", "by"],
  ],
  A2: [
    ["I ___ to the market yesterday.", "went", "go", "gone", "going"],
    ["She is ___ than her sister.", "taller", "tall", "tallest", "more tall"],
    ["We ___ dinner when the phone rang.", "were having", "had", "have", "are having"],
    ["How ___ water do you drink every day?", "much", "many", "lot", "few"],
    ["I have ___ been to Kinshasa.", "never", "yet", "since", "ago"],
    ["If it rains tomorrow, we ___ at home.", "will stay", "stay", "stayed", "would stay"],
    ["He ___ English for three years now.", "has studied", "studies", "is study", "study"],
    ["You ___ wear a uniform at school. It's the rule.", "must", "can", "might", "would"],
    ["This is the ___ film I have ever seen.", "best", "good", "better", "most good"],
    ["She asked me ___ I was ready.", "if", "that", "what", "so"],
  ],
  B1: [
    ["If I ___ more money, I would buy a car.", "had", "have", "will have", "would have"],
    [
      "The report ___ by the manager last week.",
      "was written",
      "wrote",
      "has written",
      "is writing",
    ],
    ["I'm looking forward ___ you soon.", "to seeing", "to see", "seeing", "see"],
    ["She's used to ___ up early.", "getting", "get", "got", "gets"],
    ["He told me that he ___ tired the day before.", "had been", "is", "has been", "be"],
  ],
  B2: [
    [
      "By the time we arrived, the meeting ___.",
      "had already started",
      "has started",
      "already starts",
      "is starting",
    ],
    ["I wish I ___ harder for last week's exam.", "had studied", "studied", "would study", "study"],
    [
      "Hardly ___ the office when it started to rain.",
      "had I left",
      "I had left",
      "I left",
      "I did leave",
    ],
    ["The project, ___ was funded by an NGO, ended in May.", "which", "that", "who", "what"],
    ["You ___ have told me earlier! Now it's too late.", "should", "must", "can", "will"],
  ],
  C1: [
    [
      "Not only ___ late, but he also forgot the documents.",
      "did he arrive",
      "he arrived",
      "he did arrive",
      "arrived he",
    ],
    ["The new policy is likely to ___ a lot of criticism.", "draw", "pull", "make", "put"],
    [
      "Had I known about the problem, I ___ it earlier.",
      "would have solved",
      "would solve",
      "will solve",
      "had solved",
    ],
    [
      "Her explanation was so ___ that everyone understood immediately.",
      "lucid",
      "lurid",
      "livid",
      "languid",
    ],
    [
      "The negotiations reached a ___ and were suspended.",
      "deadlock",
      "deadline",
      "headline",
      "lockdown",
    ],
  ],
  C2: [
    [
      "His remarks were ___ to an admission of guilt.",
      "tantamount",
      "paramount",
      "predominant",
      "consequent",
    ],
    [
      "The minister's speech was full of ___ promises that nobody believed.",
      "hollow",
      "hallow",
      "narrow",
      "mellow",
    ],
    ["She has a ___ for languages: she speaks six fluently.", "flair", "flare", "fare", "flaw"],
    [
      "These results ___ the need for further research.",
      "underscore",
      "undermine",
      "undergo",
      "underpay",
    ],
    [
      "Little ___ that the decision would change everything.",
      "did they realise",
      "they realised",
      "they did realise",
      "realised they",
    ],
  ],
});

const SPANISH = bank("es", {
  A1: [
    ["Yo ___ estudiante.", "soy", "estoy", "es", "eres"],
    ["¿Cómo te ___?", "llamas", "llamo", "llama", "llaman"],
    ["Nosotros ___ en Lubumbashi.", "vivimos", "vive", "viven", "vivo"],
    ["Hoy ___ lunes.", "es", "está", "son", "hay"],
    ["En la mesa ___ un libro.", "hay", "es", "está", "tiene"],
    ["Me ___ el chocolate.", "gusta", "gustan", "gusto", "gustas"],
    ["¿___ años tienes?", "Cuántos", "Cuántas", "Qué", "Cómo"],
    ["Ellos ___ café por la mañana.", "beben", "bebe", "bebemos", "bebo"],
    ["Mi hermana ___ médica.", "es", "está", "son", "hay"],
    ["Mañana yo ___ a la escuela.", "voy", "vas", "va", "vamos"],
  ],
  A2: [
    ["Ayer yo ___ al mercado.", "fui", "voy", "iré", "vaya"],
    [
      "Cuando era niño, siempre ___ al fútbol con mis amigos.",
      "jugaba",
      "jugué",
      "jugaré",
      "juego",
    ],
    ["Mi hermano es ___ alto que yo.", "más", "muy", "tan", "mucho"],
    ["¿Has ___ alguna vez a Kinshasa?", "ido", "ir", "iba", "vas"],
    ["Ahora estoy ___ la cena.", "preparando", "preparo", "preparado", "preparar"],
    ["Este regalo es ___ ti.", "para", "por", "de", "en"],
    ["No ___ nada en la nevera.", "hay", "es", "está", "tiene"],
    ["Mañana ___ a llover.", "va", "voy", "vamos", "van"],
    ["Si tengo tiempo, te ___ mañana.", "llamaré", "llamaría", "llamé", "llamara"],
    [
      "Ella ___ las llaves y ahora no puede entrar.",
      "ha perdido",
      "perdía",
      "perderá",
      "perdiendo",
    ],
  ],
  B1: [
    ["Espero que tú ___ bien.", "estés", "estás", "estar", "estuviste"],
    ["Si tuviera dinero, ___ un coche.", "compraría", "compro", "compraré", "comprara"],
    ["Cuando ___ a casa, te llamaré.", "llegue", "llego", "llegaré", "llegaba"],
    ["Me dijo que ___ cansado.", "estaba", "está", "estará", "estuve"],
    ["Busco a alguien que ___ hablar chino.", "sepa", "sabe", "sabía", "sabrá"],
  ],
  B2: [
    [
      "Si hubiera estudiado más, ___ el examen.",
      "habría aprobado",
      "aprobé",
      "apruebo",
      "aprobaré",
    ],
    ["No creo que ___ tiempo para terminar hoy.", "tengamos", "tenemos", "tendremos", "teníamos"],
    [
      "El informe ___ por el director la semana pasada.",
      "fue escrito",
      "ha escrito",
      "escribió",
      "era escribiendo",
    ],
    [
      "Por mucho que ___, no lo conseguirás sin práctica.",
      "estudies",
      "estudias",
      "estudiarás",
      "estudiado",
    ],
    ["Ojalá ___ venir a la reunión ayer.", "hubieras podido", "pudieras", "puedes", "podrás"],
  ],
  C1: [
    ["De ___ sabido, no habría venido.", "haberlo", "haber", "había", "hubiera"],
    ["La propuesta fue rechazada ___ falta de presupuesto.", "por", "para", "a", "con"],
    ["No es que no ___, es que no puedo.", "quiera", "quiero", "quería", "querré"],
    ["Se fue sin que nadie se ___ cuenta.", "diera", "daba", "dio", "dará"],
    ["Cuanto más practiques, ___ hablarás.", "mejor", "más bien", "bueno", "mejores"],
  ],
  C2: [
    [
      "Lo dijo medio en ___, pero todos se lo tomaron en serio.",
      "broma",
      "chiste",
      "risa",
      "burla",
    ],
    ["Ese plan no tiene ni pies ni ___.", "cabeza", "manos", "brazos", "cola"],
    [
      "Tras meses de negociación, por fin dieron su brazo a ___.",
      "torcer",
      "doblar",
      "romper",
      "girar",
    ],
    [
      "___ que sea el resultado, lo aceptaremos.",
      "Cualquiera",
      "Cualesquiera",
      "Cual",
      "Cualquier",
    ],
    [
      "Cuando me lo contaron, me quedé de ___: no podía creerlo.",
      "piedra",
      "madera",
      "hierro",
      "papel",
    ],
  ],
});

const GERMAN = bank("de", {
  A1: [
    ["Ich ___ Lehrer.", "bin", "bist", "ist", "sind"],
    ["Wie ___ du?", "heißt", "heiße", "heißen", "heißet"],
    ["Wir ___ in Lubumbashi.", "wohnen", "wohne", "wohnst", "wohnt"],
    ["Das ist ___ Buch.", "ein", "eine", "einen", "einer"],
    ["Ich habe ___ Bruder.", "einen", "ein", "eine", "einem"],
    ["___ kommst du? – Aus dem Kongo.", "Woher", "Wohin", "Wer", "Was"],
    ["Er ___ gern Fußball.", "spielt", "spiele", "spielst", "spielen"],
    ["Heute ___ Montag.", "ist", "sind", "bin", "hat"],
    ["Ich ___ Hunger.", "habe", "bin", "hat", "haben"],
    ["Die Schule beginnt ___ 8 Uhr.", "um", "am", "im", "an"],
  ],
  A2: [
    ["Gestern ___ ich ins Kino gegangen.", "bin", "habe", "war", "hatte"],
    ["Ich habe ein Buch ___.", "gekauft", "kaufen", "kaufte", "kauft"],
    ["Mein Bruder ist ___ als ich.", "größer", "groß", "am größten", "größte"],
    ["Ich fahre ___ dem Bus zur Arbeit.", "mit", "von", "zu", "bei"],
    ["Kannst du mir bitte ___?", "helfen", "hilfst", "geholfen", "hilft"],
    ["Ich gebe ___ Mutter ein Geschenk.", "meiner", "meine", "meinen", "mein"],
    ["Wenn es regnet, ___ wir zu Hause.", "bleiben", "bleibt", "bleibe", "geblieben"],
    ["Ich weiß nicht, ___ er heute kommt.", "ob", "wenn", "dass", "als"],
    ["Als Kind ___ ich in Kinshasa.", "wohnte", "wohne", "gewohnt", "wohnen"],
    ["Wir müssen morgen früh ___.", "aufstehen", "aufstehe", "aufgestanden", "stehen auf"],
  ],
  B1: [
    ["Wenn ich mehr Zeit ___, würde ich reisen.", "hätte", "habe", "hatte", "haben"],
    ["Das ist der Mann, ___ ich gestern gesehen habe.", "den", "der", "dem", "dessen"],
    ["Ich interessiere mich ___ Politik.", "für", "an", "über", "auf"],
    ["Der Bericht ___ gestern geschrieben.", "wurde", "wird", "ist", "hat"],
    ["Obwohl er krank ___, ging er zur Arbeit.", "war", "ist", "wäre", "sei"],
  ],
  B2: [
    ["Hätte ich das gewusst, ___ ich nicht gekommen.", "wäre", "hätte", "würde", "bin"],
    ["Er tut so, als ___ er alles wissen.", "würde", "wird", "hat", "ist"],
    ["Trotz ___ Regens fand das Spiel statt.", "des", "dem", "den", "der"],
    ["Je mehr du übst, ___ besser sprichst du.", "desto", "als", "so", "wie"],
    ["Die Firma, ___ Produkte wir kaufen, ist in Berlin.", "deren", "dessen", "die", "der"],
  ],
  C1: [
    [
      "Es ist höchste Zeit, dass wir eine Entscheidung ___.",
      "treffen",
      "machen",
      "nehmen",
      "geben",
    ],
    [
      "Er hat die Prüfung bestanden, ___ er kaum gelernt hatte.",
      "obwohl",
      "weil",
      "damit",
      "sodass",
    ],
    [
      "Das Projekt wurde aufgrund fehlender Mittel ___.",
      "eingestellt",
      "angestellt",
      "vorgestellt",
      "ausgestellt",
    ],
    [
      "Mit seiner Kritik hat er den Nagel auf den ___ getroffen.",
      "Kopf",
      "Punkt",
      "Hammer",
      "Daumen",
    ],
    ["Der Vertrag tritt nächste Woche in ___.", "Kraft", "Wirkung", "Geltung", "Macht"],
  ],
  C2: [
    ["Sie hat ihm reinen ___ eingeschenkt.", "Wein", "Wasser", "Tee", "Saft"],
    ["Bei diesem Thema versteht er nur ___.", "Bahnhof", "Flughafen", "Hafen", "Bahnsteig"],
    ["Die Verhandlungen stehen auf ___ Füßen.", "wackligen", "schwachen", "kleinen", "kalten"],
    ["Das Vorhaben ist ___ gescheitert.", "kläglich", "klaglos", "klagend", "beklagt"],
    [
      "Er hat sich mächtig ins ___ gelegt, um das Projekt zu retten.",
      "Zeug",
      "Bett",
      "Feld",
      "Haus",
    ],
  ],
});

function cefrTest(
  id: "english" | "spanish" | "german",
  courseId: string,
  slug: [string, string],
  name: [string, string],
  seo: [string, string],
  desc: [string, string],
  questions: Record<string, QuizQuestion[]>,
): LanguageTest {
  return {
    id,
    kind: "language",
    courseId,
    scale: "cefr",
    levels: CEFR,
    plans: CEFR_PLANS,
    bank: questions,
    slug: l(...slug),
    name: l(...name),
    seoTitle: l(...seo),
    description: l(...desc),
  };
}

export const LANGUAGE_TESTS: LanguageTest[] = [
  cefrTest(
    "english",
    "english",
    ["anglais", "english"],
    ["Anglais", "English"],
    ["Test de niveau d'anglais gratuit", "Free English placement test"],
    [
      "Évaluez gratuitement votre niveau d'anglais (A1 à C2) en ligne, avec un résultat immédiat et une formation conseillée à Lubumbashi.",
      "Check your English level (A1 to C2) online for free, with an instant result and a recommended course in Lubumbashi.",
    ],
    ENGLISH,
  ),
  cefrTest(
    "spanish",
    "spanish",
    ["espagnol", "spanish"],
    ["Espagnol", "Spanish"],
    ["Test de niveau d'espagnol gratuit", "Free Spanish placement test"],
    [
      "Évaluez gratuitement votre niveau d'espagnol (A1 à C2) en ligne, avec un résultat immédiat et une formation conseillée.",
      "Check your Spanish level (A1 to C2) online for free, with an instant result and a recommended course.",
    ],
    SPANISH,
  ),
  cefrTest(
    "german",
    "german",
    ["allemand", "german"],
    ["Allemand", "German"],
    ["Test de niveau d'allemand gratuit", "Free German placement test"],
    [
      "Évaluez gratuitement votre niveau d'allemand (A1 à C2) en ligne, avec un résultat immédiat et une formation conseillée.",
      "Check your German level (A1 to C2) online for free, with an instant result and a recommended course.",
    ],
    GERMAN,
  ),
];
