import type { LearningContent } from "@/lib/types";

export const content4: LearningContent = {
  intro:
    "Eine Zielgruppe ist abstrakt. Eine Persona macht sie greifbar — eine konkrete, fiktive Person, für die du wirklich schreibst und gestaltest.",
  explanation: [
    "Eine Persona (Customer Avatar) fasst die wichtigsten Merkmale einer Zielgruppe in einer konkreten Person zusammen.",
    "Typische Bausteine: Name, Alter, Beruf, Einkommen, aktuelle Situation, zentrales Problem, Ziel, Ängste, Kaufmotive, mögliche Einwände sowie Social-Media-Nutzung und Informationsquellen.",
    "Der Nutzen: Statt 'Berufstätige 30-50' zu schreiben, schreibst du für 'Julia, 38, Projektmanagerin, die abends erschöpft ist und sich mehr Energie und Selbstbewusstsein wünscht'.",
    "Eine Persona ersetzt keine Marktforschung — sie bündelt vorhandene Erkenntnisse in eine nutzbare Form für Content, Copy und Kampagnen.",
    "Häufig genügt eine Hauptpersona pro Angebot, um fokussiert zu bleiben. Mehrere Personas sind erst bei sehr unterschiedlichen Kundengruppen sinnvoll.",
  ],
  example:
    "Statt 'Zielgruppe: Frauen 25-45, an Fitness interessiert' entsteht: 'Julia, 38, Projektmanagerin, verheiratet, zwei Kinder. Fühlt sich abends oft erschöpft. Ziel: mehr Energie und ein gutes Gefühl im eigenen Körper. Angst: wieder ein Studio-Abo abzuschließen, das sie nicht nutzt. Informiert sich über Instagram und Empfehlungen von Freundinnen.'",
  keyTerms: [
    { term: "Persona", definition: "Eine konkrete, fiktive Beispielperson, die eine reale Zielgruppe repräsentiert." },
    { term: "Customer Avatar", definition: "Ein anderer Begriff für Persona, oft im Performance-Marketing verwendet." },
    { term: "Einwand", definition: "Ein Zweifel oder Vorbehalt, der einen Kunden vom Kauf abhält." },
    { term: "Informationsquelle", definition: "Kanäle, über die sich eine Persona informiert, bevor sie eine Kaufentscheidung trifft." },
  ],
  mistakes: [
    "Eine Persona zu allgemein halten ('Frau, 30-50, mag Fitness') — das ist kaum mehr als die Zielgruppe selbst.",
    "Persona einmal erstellen und nie wieder mit echten Kundendaten abgleichen.",
    "Zu viele Personas gleichzeitig entwickeln und dadurch den Fokus verlieren.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was unterscheidet eine Persona von einer reinen Zielgruppendefinition?",
      type: "single",
      options: [
        { id: "a", label: "Eine Persona ist eine konkrete, greifbare fiktive Person" },
        { id: "b", label: "Eine Persona enthält keine demografischen Daten" },
        { id: "c", label: "Eine Persona ist immer eine echte, reale Kundin" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — die Persona macht die abstrakte Zielgruppe konkret und vorstellbar.",
      explanationIncorrect: "Eine Persona ist fiktiv, aber datenbasiert, und macht die Zielgruppe konkret greifbar.",
    },
    {
      id: "q2",
      prompt: "Warum sind Einwände ein wichtiger Bestandteil einer Persona?",
      type: "single",
      options: [
        { id: "a", label: "Weil sie zeigen, was einen Kauf verhindern könnte, und im Copy adressiert werden sollten" },
        { id: "b", label: "Weil sie für die Preisgestaltung irrelevant sind" },
        { id: "c", label: "Weil sie nur für den Vertrieb, nie für Marketing relevant sind" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — wer Einwände kennt, kann sie proaktiv in Copy und Angebot entkräften.",
      explanationIncorrect: "Einwände sind gerade für Marketing wichtig, um sie in Botschaften vorwegzunehmen.",
    },
    {
      id: "q3",
      prompt: "Eine gute Persona sollte möglichst allgemein gehalten werden, um viele Menschen abzudecken.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — je konkreter die Persona, desto nützlicher für zielgerichtete Kommunikation.",
      explanationIncorrect: "Das Gegenteil ist der Fall: Konkretheit macht eine Persona erst nützlich.",
    },
  ],
  task: {
    prompt: "Welche der folgenden Persona-Beschreibungen ist am konkretesten und nutzbarsten?",
    options: [
      { id: "1", label: "'Frau, 30-50, mag Sport'", isCorrect: false, feedback: "Das ist praktisch identisch mit der reinen Zielgruppendefinition — zu allgemein für eine Persona." },
      { id: "2", label: "'Julia, 38, Projektmanagerin, erschöpft, will abends mehr Energie, informiert sich über Instagram'", isCorrect: true, feedback: "Richtig — konkret, mit Situation, Ziel, Gefühl und Informationsquelle." },
      { id: "3", label: "'Zielgruppe: Erwachsene mit Interesse an Gesundheit'", isCorrect: false, feedback: "Das ist eine sehr breite Zielgruppenbeschreibung, keine Persona." },
    ],
  },
  miniSimulation: {
    scenario: "Du entwirfst eine Persona für ein Premium-Fitnessstudio. Welche Beschreibung nutzt du als Basis für deine erste Anzeige?",
    baseScore: 50,
    outcomeLabel: "Erwartete Relevanz der Anzeige",
    options: [
      { id: "a", label: "'Menschen, die gerne fit sind'", scoreDelta: -20, feedback: "Zu vage — daraus lässt sich keine konkrete, überzeugende Botschaft ableiten." },
      { id: "b", label: "'Julia, 38, erschöpfte Berufstätige, will abends Energie zurückgewinnen'", scoreDelta: 25, feedback: "Starke Wahl — konkretes Ziel und Gefühl lassen sich direkt in Copy übersetzen." },
      { id: "c", label: "'Alle Personen im Umkreis von 10 km'", scoreDelta: -25, feedback: "Das ist ein geografisches Merkmal, keine Persona — keine Botschaft ableitbar." },
    ],
  },
  summary: [
    "Eine Persona macht eine abstrakte Zielgruppe zu einer konkreten, vorstellbaren Person.",
    "Wichtige Bausteine sind Situation, Ziel, Angst, Kaufmotiv, Einwände und Informationsquellen.",
    "Je konkreter die Persona, desto präziser lassen sich Copy und Kampagnen darauf ausrichten.",
  ],
};
