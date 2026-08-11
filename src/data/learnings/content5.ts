import type { LearningContent } from "@/lib/types";

export const content5: LearningContent = {
  intro:
    "Menschen kaufen selten rein rational. Um wirklich zu überzeugen, musst du verstehen, welches Bedürfnis und welches Kaufmotiv hinter einer Entscheidung steckt.",
  explanation: [
    "Ein Need ist ein grundlegendes Bedürfnis (z. B. Gesundheit). Ein Want ist die konkrete Wunschform, es zu erfüllen (z. B. ein bestimmtes Fitnessstudio).",
    "Ein Problem ist ein konkreter Störfaktor im Leben eines Kunden. Ein Pain Point ist ein besonders dringliches, oft emotional belastendes Problem.",
    "Ein Desire ist der emotionale Wunschzustand, den sich jemand erhofft — oft wichtiger für die Kaufentscheidung als die reine Problemlösung.",
    "Typische Kaufmotive sind: Geld sparen, Zeit sparen, Status, Sicherheit, Komfort, Gesundheit, Zugehörigkeit, Spaß, Anerkennung und Fortschritt.",
    "Gute Marketingbotschaften sprechen nicht nur das Problem an, sondern das dahinterliegende Kaufmotiv — das ist oft der eigentliche Grund für den Kauf.",
  ],
  example:
    "Ein Kunde kauft ein teures Fitness-Abo nicht nur, weil er 'fitter werden' will (Need). Das eigentliche Kaufmotiv kann Status sein ('ein Premium-Studio besuchen') oder Zugehörigkeit ('Teil einer Community sein') — nicht nur reine Gesundheit.",
  keyTerms: [
    { term: "Need", definition: "Ein grundlegendes menschliches Bedürfnis, z. B. Sicherheit oder Gesundheit." },
    { term: "Want", definition: "Die konkrete Wunschform, ein Bedürfnis zu erfüllen." },
    { term: "Pain Point", definition: "Ein besonders dringliches, oft emotional belastendes Problem." },
    { term: "Desire", definition: "Der emotionale Wunschzustand, den jemand durch einen Kauf erreichen möchte." },
    { term: "Kaufmotiv", definition: "Der tiefere psychologische Grund, warum jemand tatsächlich kauft." },
  ],
  mistakes: [
    "Nur das offensichtliche Problem ansprechen, aber das eigentliche Kaufmotiv ignorieren.",
    "Alle Kunden mit demselben Kaufmotiv ansprechen, obwohl sie unterschiedlich motiviert sind.",
    "Rein rationale Argumente nutzen, obwohl die Entscheidung emotional getroffen wird.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was unterscheidet ein 'Need' von einem 'Want'?",
      type: "single",
      options: [
        { id: "a", label: "Ein Need ist das grundlegende Bedürfnis, ein Want die konkrete Wunschform, es zu erfüllen" },
        { id: "b", label: "Es gibt keinen Unterschied" },
        { id: "c", label: "Ein Want ist immer teurer als ein Need" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — 'Gesundheit' ist ein Need, 'dieses spezielle Fitnessstudio' ist der Want.",
      explanationIncorrect: "Need beschreibt das grundlegende Bedürfnis, Want die konkrete Ausprägung, es zu erfüllen.",
    },
    {
      id: "q2",
      prompt: "Welches der folgenden ist ein klassisches Kaufmotiv?",
      type: "multi",
      options: [
        { id: "a", label: "Status" },
        { id: "b", label: "Zeit sparen" },
        { id: "c", label: "Server-Antwortzeit" },
        { id: "d", label: "Zugehörigkeit" },
      ],
      correctOptionIds: ["a", "b", "d"],
      explanationCorrect: "Richtig — Status, Zeit sparen und Zugehörigkeit sind typische, wiederkehrende Kaufmotive.",
      explanationIncorrect: "Status, Zeit sparen und Zugehörigkeit sind Kaufmotive — Server-Antwortzeit ist ein technisches Detail, kein Kaufmotiv.",
    },
    {
      id: "q3",
      prompt: "Kaufentscheidungen werden ausschließlich rational getroffen.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — Emotionen und Kaufmotive spielen eine zentrale Rolle, oft stärker als reine Fakten.",
      explanationIncorrect: "Kaufentscheidungen sind meist eine Mischung aus emotionalen Motiven und nachträglicher rationaler Rechtfertigung.",
    },
  ],
  task: {
    prompt: "Ordne die Werbebotschaft dem passenden Kaufmotiv zu: 'Werde Teil unserer Fitness-Community und trainiere gemeinsam mit Gleichgesinnten.'",
    options: [
      { id: "1", label: "Zugehörigkeit", isCorrect: true, feedback: "Richtig — die Botschaft betont Gemeinschaft und Zugehörigkeit." },
      { id: "2", label: "Geld sparen", isCorrect: false, feedback: "Die Botschaft erwähnt keinen Preis- oder Sparaspekt." },
      { id: "3", label: "Sicherheit", isCorrect: false, feedback: "Sicherheit steht hier nicht im Fokus der Botschaft." },
    ],
  },
  miniSimulation: {
    scenario: "Deine Zielgruppe sind gestresste Berufstätige mit wenig Freizeit. Welche Botschaft passt am besten zum wahrscheinlichsten Kaufmotiv?",
    baseScore: 50,
    outcomeLabel: "Erwartete emotionale Wirkung",
    options: [
      { id: "a", label: "'Spare Zeit mit unserem 30-Minuten-Express-Training'", scoreDelta: 25, feedback: "Starke Wahl — spricht direkt das Kaufmotiv 'Zeit sparen' an, das zur Zielgruppe passt." },
      { id: "b", label: "'Die günstigsten Preise der Stadt'", scoreDelta: -10, feedback: "Preisfokus passt selten zum Kaufmotiv zeitknapper Berufstätiger — Zeit ist hier wichtiger als Preis." },
      { id: "c", label: "'Technische Details zu unseren Geräten'", scoreDelta: -15, feedback: "Rein rationale, technische Argumente sprechen kaum ein emotionales Kaufmotiv an." },
    ],
  },
  summary: [
    "Need, Want, Pain Point und Desire beschreiben unterschiedliche Ebenen von Kundenbedürfnissen.",
    "Klassische Kaufmotive sind u. a. Zeit sparen, Status, Sicherheit, Zugehörigkeit und Fortschritt.",
    "Botschaften, die das eigentliche Kaufmotiv ansprechen, wirken stärker als rein sachliche Argumente.",
  ],
};
