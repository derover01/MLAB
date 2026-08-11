import type { LearningContent } from "@/lib/types";

export const content3: LearningContent = {
  intro:
    "'Unsere Zielgruppe ist jeder' ist einer der teuersten Sätze im Marketing. Wer alle ansprechen will, erreicht meist niemanden wirklich.",
  explanation: [
    "Eine Zielgruppe beschreibt die Menschen, die am wahrscheinlichsten dein Angebot kaufen und davon profitieren.",
    "Typische Merkmale zur Beschreibung: Alter, Standort, Einkommen, Lebensstil, Interessen, Verhalten, Probleme, Bedürfnisse und Kaufkraft.",
    "Je präziser die Zielgruppe, desto gezielter können Botschaft, Kanal und Angebot darauf abgestimmt werden.",
    "'Alle' als Zielgruppe führt zu generischer Kommunikation, die niemanden wirklich anspricht — und zu verschwendetem Budget in Kanälen, die nicht passen.",
    "Eine gute Zielgruppendefinition beantwortet: Wer hat das Problem am dringendsten? Wer kann und will dafür bezahlen? Wer ist über welche Kanäle erreichbar?",
  ],
  example:
    "Ein Premium-Fitnessstudio mit hohen Preisen bringt wenig, wenn es versucht, 'alle, die Sport machen wollen' anzusprechen. Erfolgreicher: Fokus auf Berufstätige 30-50 mit hohem Einkommen, die Zeitmangel und Status als Kaufmotive haben und Wert auf Premium-Ausstattung und persönliches Coaching legen.",
  visualization: {
    kind: "comparison",
    data: {
      title: "Zielgruppenschärfe im Vergleich",
      left: { label: "Zu breit: 'Alle, die Sport machen wollen'", points: ["Keine klare Botschaft möglich", "Ineffiziente Werbeausgaben", "Austauschbare Positionierung"] },
      right: { label: "Präzise: 'Berufstätige 30-50, hohes Einkommen, Zeitmangel'", points: ["Klare, relevante Botschaft", "Gezielte Kanalwahl", "Höhere Preisbereitschaft ansprechbar"] },
    },
  },
  keyTerms: [
    { term: "Zielgruppe", definition: "Die Gruppe von Menschen, die am ehesten von einem Angebot profitiert und es kauft." },
    { term: "Demografie", definition: "Merkmale wie Alter, Einkommen und Standort zur Beschreibung einer Gruppe." },
    { term: "Psychografie", definition: "Merkmale wie Lebensstil, Werte und Interessen, die das Verhalten erklären." },
    { term: "Kaufkraft", definition: "Die finanzielle Fähigkeit einer Zielgruppe, ein Angebot zu bezahlen." },
    { term: "Targeting", definition: "Der Prozess, Werbung gezielt an eine definierte Zielgruppe auszurichten." },
  ],
  mistakes: [
    "Die Zielgruppe zu breit definieren ('jeder, der Interesse haben könnte').",
    "Nur demografische Merkmale betrachten, aber Verhalten und Bedürfnisse ignorieren.",
    "Zielgruppe wählen, ohne zu prüfen, ob sie tatsächlich zahlungsfähig und -willig ist.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Warum ist 'alle' meist eine schlechte Zielgruppendefinition?",
      type: "single",
      options: [
        { id: "a", label: "Weil es rechtlich nicht erlaubt ist" },
        { id: "b", label: "Weil generische Botschaften niemanden wirklich ansprechen" },
        { id: "c", label: "Weil 'alle' immer zu teuer ist" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — ohne Fokus wird die Botschaft so allgemein, dass sie bei niemandem besonders wirkt.",
      explanationIncorrect: "Das Problem ist inhaltlicher Natur: Eine Botschaft für alle wird zu generisch, um jemanden wirklich zu überzeugen.",
    },
    {
      id: "q2",
      prompt: "Welches Merkmalspaar gehört zur Zielgruppendefinition?",
      type: "single",
      options: [
        { id: "a", label: "Alter und Interessen" },
        { id: "b", label: "Firmensitz des Wettbewerbers" },
        { id: "c", label: "Anzahl der Mitarbeiter im eigenen Unternehmen" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — Alter (Demografie) und Interessen (Psychografie) sind klassische Zielgruppenmerkmale.",
      explanationIncorrect: "Diese Merkmale beschreiben nicht die Zielgruppe, sondern interne bzw. externe Unternehmensdaten.",
    },
    {
      id: "q3",
      prompt: "Eine präzisere Zielgruppe führt in der Regel zu relevanterer Kommunikation.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — Präzision ermöglicht es, Sprache, Kanal und Angebot gezielt zuzuschneiden.",
      explanationIncorrect: "Tatsächlich gilt: Je präziser die Zielgruppe, desto relevanter kann die Botschaft gestaltet werden.",
    },
  ],
  task: {
    prompt: "Welche Merkmale würdest du zur Beschreibung einer Zielgruppe nutzen?",
    multiSelect: true,
    options: [
      { id: "1", label: "Einkommen", isCorrect: true, feedback: "Ja — Einkommen beeinflusst Kaufkraft und Preissensibilität." },
      { id: "2", label: "Lieblingsfarbe des Firmenlogos", isCorrect: false, feedback: "Das betrifft die eigene Marke, nicht die Zielgruppe." },
      { id: "3", label: "Probleme und Bedürfnisse", isCorrect: true, feedback: "Ja — das ist der Kern jeder guten Zielgruppendefinition." },
      { id: "4", label: "Verhalten und genutzte Kanäle", isCorrect: true, feedback: "Ja — das zeigt, wo und wie die Zielgruppe erreichbar ist." },
    ],
  },
  miniSimulation: {
    scenario: "Produkt: Premium-Fitnessstudio mit hohem Monatsbeitrag. Welche Zielgruppe wählst du?",
    baseScore: 50,
    outcomeLabel: "Erwartete Anzeigen-Relevanz",
    options: [
      { id: "a", label: "Alle Erwachsenen in der Stadt", scoreDelta: -20, feedback: "Zu breit — die Botschaft trifft weder preisbewusste noch premium-orientierte Nutzer wirklich." },
      { id: "b", label: "Berufstätige 30-50 mit hohem Einkommen und Zeitmangel", scoreDelta: 25, feedback: "Starke Wahl — passt zu Preis, Angebot und wahrscheinlichem Kaufmotiv (Zeit sparen, Status)." },
      { id: "c", label: "Studierende mit begrenztem Budget", scoreDelta: -15, feedback: "Preissensibel — passt schlecht zu einem Premium-Angebot mit hohem Monatsbeitrag." },
    ],
  },
  summary: [
    "Eine klare Zielgruppe ist präziser als 'alle' und kombiniert demografische und psychografische Merkmale.",
    "Zielgruppen sollten nach Problem, Zahlungsfähigkeit und Erreichbarkeit ausgewählt werden.",
    "Die Zielgruppenwahl beeinflusst direkt Botschaft, Kanal und Angebot.",
  ],
};
