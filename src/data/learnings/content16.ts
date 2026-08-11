import type { LearningContent } from "@/lib/types";

export const content16: LearningContent = {
  intro:
    "Ohne Struktur wird Content-Erstellung schnell zufällig. Content Pillars geben eine klare Richtung vor, worüber ein Unternehmen überhaupt spricht.",
  explanation: [
    "Ein Content Pillar (Content-Säule) ist ein thematischer Schwerpunkt, um den herum Content geplant wird.",
    "Typischerweise definieren Unternehmen 3-5 Content Pillars, die zusammen die gesamte Kommunikation abdecken.",
    "Beispiel für ein Autohaus: Fahrzeuge (Vorstellungen), Behind the Scenes (Einblicke ins Team), Tipps (Kaufberatung), Kunden (Erfahrungsberichte), Unterhaltung (lockere Inhalte).",
    "Content Pillars sorgen für Abwechslung, ohne beliebig zu wirken — jeder Post lässt sich einer klaren Säule zuordnen.",
    "Aus den Content Pillars lässt sich ein Content-Kalender ableiten, der die Säulen über die Woche oder den Monat verteilt.",
  ],
  example:
    "Ein Fitnessstudio definiert vier Content Pillars: Trainingstipps (Education), Erfolgsgeschichten von Mitgliedern (Trust), Studio-Einblicke (Behind the Scenes) und motivierende Kurzclips (Entertainment). Jeder wöchentliche Post lässt sich einer dieser Säulen zuordnen — das Ergebnis wirkt konsistent statt zufällig.",
  keyTerms: [
    { term: "Content Pillar", definition: "Ein thematischer Schwerpunkt, um den Content strategisch geplant wird." },
    { term: "Content-Kalender", definition: "Ein Plan, der festlegt, wann welcher Content zu welcher Säule veröffentlicht wird." },
    { term: "Content-Mix", definition: "Die Verteilung unterschiedlicher Content-Arten über die Content Pillars hinweg." },
  ],
  mistakes: [
    "Content ohne erkennbare Struktur oder Wiederholung produzieren.",
    "Nur eine einzige Content-Säule bedienen (z. B. nur Verkauf) und damit einseitig wirken.",
    "Zu viele Content Pillars gleichzeitig definieren, sodass der Fokus verloren geht.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was ist ein Content Pillar?",
      type: "single",
      options: [
        { id: "a", label: "Ein thematischer Schwerpunkt, um den Content geplant wird" },
        { id: "b", label: "Ein einzelner viraler Post" },
        { id: "c", label: "Ein bezahltes Werbeformat" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — Content Pillars strukturieren die gesamte Content-Strategie.",
      explanationIncorrect: "Ein Content Pillar ist ein wiederkehrender thematischer Schwerpunkt, kein einzelner Post oder Werbeformat.",
    },
    {
      id: "q2",
      prompt: "Wie viele Content Pillars sind für die meisten Unternehmen sinnvoll?",
      type: "single",
      options: [
        { id: "a", label: "Etwa 3-5" },
        { id: "b", label: "Genau 1" },
        { id: "c", label: "Mindestens 20" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — 3-5 Säulen sorgen für Abwechslung, ohne den Fokus zu verlieren.",
      explanationIncorrect: "Zu wenige Säulen wirken einseitig, zu viele verwässern den Fokus. 3-5 ist ein bewährter Richtwert.",
    },
    {
      id: "q3",
      prompt: "Content Pillars helfen dabei, Content konsistent statt zufällig zu wirken zu lassen.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — sie geben jedem Post einen klaren thematischen Rahmen.",
      explanationIncorrect: "Tatsächlich sorgen Content Pillars für erkennbare Struktur und Konsistenz.",
    },
  ],
  task: {
    prompt: "Welche Content Pillars würden zu einem Fitnessstudio passen?",
    multiSelect: true,
    options: [
      { id: "1", label: "Trainingstipps", isCorrect: true, feedback: "Ja — klassischer Education-Pillar." },
      { id: "2", label: "Quartalsbericht der Buchhaltung", isCorrect: false, feedback: "Für die Zielgruppe irrelevant, kein sinnvoller Content Pillar." },
      { id: "3", label: "Erfolgsgeschichten von Mitgliedern", isCorrect: true, feedback: "Ja — starker Trust-Pillar." },
      { id: "4", label: "Einblicke ins Team (Behind the Scenes)", isCorrect: true, feedback: "Ja — schafft Nähe und Persönlichkeit." },
    ],
  },
  miniSimulation: {
    scenario: "Ein neues Autohaus plant seine Content-Strategie. Welche erste Säulen-Kombination wählst du?",
    baseScore: 50,
    outcomeLabel: "Erwartete inhaltliche Vielfalt",
    options: [
      { id: "a", label: "Nur Fahrzeugangebote posten", scoreDelta: -15, feedback: "Einseitig — wirkt schnell wie reine Werbung ohne Mehrwert." },
      { id: "b", label: "Fahrzeuge, Kaufberatung, Kundenstimmen, Team-Einblicke", scoreDelta: 25, feedback: "Starke Wahl — deckt Information, Vertrauen und Persönlichkeit ab." },
      { id: "c", label: "Zufällige Themen ohne klare Linie", scoreDelta: -20, feedback: "Ohne Struktur wirkt der Content beliebig und schwer wiedererkennbar." },
    ],
  },
  summary: [
    "Content Pillars sind thematische Schwerpunkte, um die herum Content geplant wird.",
    "3-5 Säulen sind für die meisten Unternehmen ein guter Richtwert.",
    "Aus den Content Pillars lässt sich ein konsistenter Content-Kalender ableiten.",
  ],
};
