import type { LearningContent } from "@/lib/types";

export const content15: LearningContent = {
  intro:
    "Nicht jeder Inhalt, den ein Unternehmen veröffentlicht, ist Content Marketing. Erst mit einem klaren Ziel dahinter wird daraus Strategie.",
  explanation: [
    "Content Marketing bedeutet, wertvollen, relevanten Content zu erstellen, um eine Zielgruppe anzuziehen, zu binden und langfristig zu Kunden zu machen.",
    "Content kann unterschiedliche Ziele verfolgen: Reach (Reichweite aufbauen), Trust (Vertrauen schaffen), Education (Wissen vermitteln), Entertainment (Unterhaltung bieten), Conversion (zum Kauf bewegen) und Retention (Kunden binden).",
    "Der Content-Funnel funktioniert ähnlich wie die Customer Journey: Oben im Funnel steht meist unterhaltsamer oder reichweitenstarker Content, in der Mitte edukativer Content, unten conversion-orientierter Content.",
    "Guter Content bringt einen echten Mehrwert, bevor überhaupt etwas verkauft wird — das baut Vertrauen auf, das später zu Umsatz führt.",
    "Content Marketing ist ein langfristiger Kanal: Die Wirkung baut sich über Zeit auf, anders als bei bezahlten Anzeigen mit sofortiger, aber temporärer Reichweite.",
  ],
  example:
    "Ein Handwerksbetrieb postet regelmäßig kurze 'So vermeidest du diesen Fehler'-Videos (Education + Trust). Nach Monaten kennen viele potenzielle Kunden den Betrieb bereits, bevor sie überhaupt ein Angebot brauchen — wenn der Bedarf entsteht, ist der Betrieb die erste Anlaufstelle.",
  keyTerms: [
    { term: "Content Marketing", definition: "Die Erstellung von wertvollem Content, um eine Zielgruppe anzuziehen und langfristig zu binden." },
    { term: "Content-Funnel", definition: "Die Struktur, in der unterschiedliche Content-Arten verschiedene Funnel-Phasen bedienen." },
    { term: "Reach", definition: "Wie viele Menschen einen Content erreicht." },
    { term: "Trust", definition: "Das Vertrauen, das durch wiederholten, wertvollen Content aufgebaut wird." },
  ],
  mistakes: [
    "Content nur produzieren, um 'aktiv zu sein', ohne konkretes Ziel dahinter.",
    "Ausschließlich verkaufsorientierten Content posten, ohne vorher Vertrauen aufzubauen.",
    "Erwarten, dass Content Marketing sofortige Ergebnisse wie eine bezahlte Kampagne liefert.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was unterscheidet Content Marketing von reiner Werbung?",
      type: "single",
      options: [
        { id: "a", label: "Content Marketing bietet zuerst Mehrwert, bevor verkauft wird" },
        { id: "b", label: "Content Marketing ist immer kostenlos für das Unternehmen" },
        { id: "c", label: "Es gibt keinen Unterschied" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — der Mehrwert vor dem Verkauf ist der Kern von Content Marketing.",
      explanationIncorrect: "Content Marketing kostet ebenfalls Ressourcen (Zeit, Produktion) — der Unterschied liegt im Mehrwert vor dem Verkauf.",
    },
    {
      id: "q2",
      prompt: "Warum wirkt Content Marketing meist langsamer als bezahlte Werbung?",
      type: "single",
      options: [
        { id: "a", label: "Weil Vertrauen und Reichweite sich über Zeit aufbauen, statt sofort zu wirken" },
        { id: "b", label: "Weil Content Marketing gesetzlich eingeschränkt ist" },
        { id: "c", label: "Weil Content Marketing nur für große Unternehmen funktioniert" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — die Wirkung von Content Marketing kumuliert über Zeit.",
      explanationIncorrect: "Der Grund ist der langsame Aufbau von Vertrauen und Reichweite, nicht rechtliche Einschränkungen.",
    },
    {
      id: "q3",
      prompt: "Jeder veröffentlichte Inhalt eines Unternehmens ist automatisch Content Marketing.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — erst mit einem klaren strategischen Ziel wird Content zu Content Marketing.",
      explanationIncorrect: "Ohne klares Ziel dahinter ist es nur Content, nicht strategisches Content Marketing.",
    },
  ],
  task: {
    prompt: "Welches Content-Ziel passt zu einem Erklärvideo, das ein häufiges Kundenproblem löst?",
    options: [
      { id: "1", label: "Entertainment", isCorrect: false, feedback: "Der Fokus liegt hier nicht primär auf Unterhaltung." },
      { id: "2", label: "Education & Trust", isCorrect: true, feedback: "Richtig — ein Erklärvideo vermittelt Wissen und baut gleichzeitig Vertrauen auf." },
      { id: "3", label: "Conversion", isCorrect: false, feedback: "Ein reines Erklärvideo ohne Verkaufsabsicht zielt primär nicht auf sofortige Conversion." },
    ],
  },
  miniSimulation: {
    scenario: "Ein neuer Handwerksbetrieb will mit Content Marketing starten. Welche erste Content-Strategie wählst du?",
    baseScore: 50,
    outcomeLabel: "Erwartete langfristige Wirkung",
    options: [
      { id: "a", label: "Nur Verkaufsposts mit Rabatten", scoreDelta: -15, feedback: "Ohne vorherigen Vertrauensaufbau wirken reine Verkaufsposts oft schwach." },
      { id: "b", label: "Regelmäßige Tipps & Einblicke in die Arbeit (Education + Trust)", scoreDelta: 25, feedback: "Starke Wahl — baut über Zeit Vertrauen und Sichtbarkeit auf." },
      { id: "c", label: "Einmaliger viraler Versuch, dann Pause", scoreDelta: -10, feedback: "Ohne Kontinuität baut sich kein nachhaltiges Vertrauen auf." },
    ],
  },
  summary: [
    "Content Marketing verfolgt klare Ziele wie Reach, Trust, Education, Entertainment, Conversion oder Retention.",
    "Guter Content bietet Mehrwert, bevor überhaupt verkauft wird.",
    "Die Wirkung von Content Marketing baut sich über Zeit auf, anders als bei bezahlter Werbung.",
  ],
};
