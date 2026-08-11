import type { LearningContent } from "@/lib/types";

export const content13: LearningContent = {
  intro:
    "Du hast im Schnitt 1-3 Sekunden, um Aufmerksamkeit zu gewinnen. Was in dieser Zeit passiert, entscheidet über alles danach.",
  explanation: [
    "Ein Hook ist der erste Satz, das erste Bild oder der erste Moment eines Contents, der über Weiterscrollen oder Aufmerksamkeit entscheidet.",
    "Typische Hook-Arten: Question (Frage), Problem, Shock (Überraschung), Curiosity (Neugier), Statistic (Statistik), Contrarian (gegen die gängige Meinung), Story (Geschichte) und Direct Benefit (direkter Nutzen).",
    "Ein schwacher Hook beschreibt nur, was ein Unternehmen tut ('Wir verkaufen Autos'). Ein starker Hook spricht die Zielgruppe direkt an oder erzeugt Neugier.",
    "Der Hook muss zur Zielgruppe und zur Botschaft passen — ein reißerischer Hook ohne inhaltliche Substanz schadet dem Vertrauen.",
    "Auf jeder Plattform (Anzeige, Video, E-Mail-Betreff) entscheidet der Hook darüber, ob der Rest überhaupt wahrgenommen wird.",
  ],
  example:
    "Schlecht: 'Wir verkaufen Autos.' Besser (Question-Hook): 'Noch auf der Suche nach deinem nächsten Auto?' Noch stärker (Curiosity-Hook): 'Der Fehler, den 8 von 10 Autokäufern machen — und wie du ihn vermeidest.'",
  visualization: {
    kind: "comparison",
    data: {
      title: "Schwacher vs. starker Hook",
      left: { label: "Schwacher Hook", points: ["'Wir verkaufen Autos.'", "Reine Selbstbeschreibung", "Kein Grund weiterzulesen"] },
      right: { label: "Starker Hook", points: ["'Noch auf der Suche nach deinem nächsten Auto?'", "Spricht die Zielgruppe direkt an", "Erzeugt Neugier oder Relevanz"] },
    },
  },
  keyTerms: [
    { term: "Hook", definition: "Der erste Moment eines Contents, der über Aufmerksamkeit oder Absprung entscheidet." },
    { term: "Curiosity Hook", definition: "Ein Hook, der gezielt Neugier weckt, ohne die Antwort sofort zu verraten." },
    { term: "Contrarian Hook", definition: "Ein Hook, der bewusst gegen eine gängige Meinung argumentiert." },
    { term: "Direct Benefit Hook", definition: "Ein Hook, der den Nutzen sofort und direkt kommuniziert." },
  ],
  mistakes: [
    "Mit einer reinen Selbstbeschreibung des Unternehmens beginnen.",
    "Einen reißerischen Hook nutzen, der nicht zum eigentlichen Inhalt passt.",
    "Zu viele Informationen in den Hook packen, statt zuerst nur Neugier zu wecken.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Welche Aussage ist ein Beispiel für einen Question-Hook?",
      type: "single",
      options: [
        { id: "a", label: "'Wir verkaufen Autos.'" },
        { id: "b", label: "'Noch auf der Suche nach deinem nächsten Auto?'" },
        { id: "c", label: "'Impressum & Kontakt'" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Richtig — eine direkte Frage an die Zielgruppe ist ein klassischer Question-Hook.",
      explanationIncorrect: "Ein Question-Hook stellt eine direkte Frage an die Zielgruppe, keine reine Selbstbeschreibung.",
    },
    {
      id: "q2",
      prompt: "Warum ist der Hook auf jeder Plattform entscheidend?",
      type: "single",
      options: [
        { id: "a", label: "Weil er darüber entscheidet, ob der Rest des Contents überhaupt wahrgenommen wird" },
        { id: "b", label: "Weil er gesetzlich vorgeschrieben ist" },
        { id: "c", label: "Weil er den Preis eines Produkts bestimmt" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — ohne guten Hook wird der Rest oft gar nicht gesehen.",
      explanationIncorrect: "Der Hook entscheidet über Aufmerksamkeit — nicht über rechtliche Fragen oder Preis.",
    },
    {
      id: "q3",
      prompt: "Ein reißerischer Hook ohne inhaltliche Substanz ist langfristig unproblematisch.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — ein Hook ohne Substanz schadet dem Vertrauen, sobald der Rest enttäuscht.",
      explanationIncorrect: "Ein reißerischer, aber leerer Hook schadet dem Vertrauen, wenn der Inhalt die Erwartung nicht erfüllt.",
    },
  ],
  task: {
    prompt: "Welche dieser Formulierungen sind starke Hooks?",
    multiSelect: true,
    options: [
      { id: "1", label: "'Der Fehler, den 8 von 10 Gründer machen'", isCorrect: true, feedback: "Ja — Curiosity + Statistik, sehr starker Hook." },
      { id: "2", label: "'Willkommen auf unserer Website'", isCorrect: false, feedback: "Neutrale Begrüßung, kein Hook mit Wirkung." },
      { id: "3", label: "'Noch immer 3 Stunden täglich mit Excel? Das geht schneller.'", isCorrect: true, feedback: "Ja — spricht ein konkretes Problem direkt an." },
      { id: "4", label: "'Über uns'", isCorrect: false, feedback: "Reine Navigationsbezeichnung, kein Hook." },
    ],
  },
  miniSimulation: {
    scenario: "Du erstellst ein Video für ein Autohaus. Welchen Hook wählst du als ersten Satz?",
    baseScore: 50,
    outcomeLabel: "Erwartete Aufmerksamkeit",
    options: [
      { id: "a", label: "'Wir verkaufen seit 20 Jahren Autos.'", scoreDelta: -15, feedback: "Reine Selbstbeschreibung ohne Bezug zum Zuschauer." },
      { id: "b", label: "'Noch auf der Suche nach deinem nächsten Auto?'", scoreDelta: 25, feedback: "Starke Wahl — direkte, relevante Frage an die Zielgruppe." },
      { id: "c", label: "'Impressum und rechtliche Hinweise'", scoreDelta: -25, feedback: "Kein Hook, sondern rechtlicher Boilerplate-Text." },
    ],
  },
  summary: [
    "Ein Hook entscheidet in Sekunden über Aufmerksamkeit oder Absprung.",
    "Question, Curiosity, Statistic und Direct Benefit sind bewährte Hook-Arten.",
    "Der Hook muss zur Substanz des Inhalts passen, sonst schadet er dem Vertrauen.",
  ],
};
