import type { LearningContent } from "@/lib/types";

export const content2: LearningContent = {
  intro:
    "Bevor du Marketing betreibst, musst du den Markt verstehen, in dem du dich bewegst. Ein tolles Angebot in einem toten Markt scheitert trotzdem.",
  explanation: [
    "Ein Markt besteht aus Angebot und Nachfrage: Wie viele Menschen wollen etwas, und wie viele Anbieter gibt es, die das liefern?",
    "Die Marktgröße beschreibt, wie viele potenzielle Kunden theoretisch erreichbar sind.",
    "Der Markttrend zeigt, ob ein Markt wächst, stagniert oder schrumpft — das beeinflusst, wie leicht neue Kunden zu gewinnen sind.",
    "Die Marktreife beschreibt, wie weit entwickelt und wie umkämpft ein Markt bereits ist.",
    "In einem 'Red Ocean' herrscht intensiver Wettbewerb um dieselben Kunden — Differenzierung wird entscheidend. In weniger umkämpften Nischen ist es leichter, Aufmerksamkeit zu gewinnen, aber die Nachfrage kann kleiner sein.",
  ],
  example:
    "Der Markt für Fitnessstudios in einer Großstadt ist groß, aber stark umkämpft (Red Ocean) — viele etablierte Anbieter kämpfen um dieselben Kunden. Ein spezialisiertes Studio nur für Schwangeren-Yoga bedient eine kleinere, aber deutlich weniger umkämpfte Nische mit klarerer Positionierung.",
  visualization: {
    kind: "comparison",
    data: {
      title: "Red Ocean vs. Nische",
      left: { label: "Red Ocean: Fitnessstudios allgemein", points: ["Große Marktgröße", "Sehr hoher Wettbewerb", "Preisdruck"] },
      right: { label: "Nische: Schwangeren-Yoga", points: ["Kleinere Marktgröße", "Wenig Wettbewerb", "Klare Positionierung möglich"] },
    },
  },
  keyTerms: [
    { term: "Markt", definition: "Die Gesamtheit aus Anbietern und Nachfragern für ein bestimmtes Bedürfnis." },
    { term: "Marktgröße", definition: "Die Anzahl potenzieller Kunden bzw. das Umsatzpotenzial eines Marktes." },
    { term: "Markttrend", definition: "Die Richtung, in die sich Nachfrage in einem Markt über Zeit entwickelt." },
    { term: "Red Ocean", definition: "Ein stark umkämpfter Markt mit vielen ähnlichen Anbietern." },
    { term: "Nische", definition: "Ein kleinerer, spezialisierter Teilmarkt mit oft weniger Wettbewerb." },
  ],
  mistakes: [
    "Einen Markt betreten, ohne die Konkurrenzsituation zu prüfen.",
    "Nur auf die Marktgröße schauen, aber Wettbewerbsintensität ignorieren.",
    "Eine Nische für 'zu klein' halten, obwohl sie profitabel bedienbar wäre.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was beschreibt einen 'Red Ocean' Markt am besten?",
      type: "single",
      options: [
        { id: "a", label: "Ein Markt mit wenig Wettbewerb" },
        { id: "b", label: "Ein stark umkämpfter Markt mit vielen ähnlichen Anbietern" },
        { id: "c", label: "Ein komplett neuer Markt ohne Nachfrage" },
        { id: "d", label: "Ein Markt nur für Luxusprodukte" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — 'Red Ocean' steht für intensiven Wettbewerb um dieselben Kunden.",
      explanationIncorrect: "Ein Red Ocean ist gerade durch starken Wettbewerb gekennzeichnet, nicht durch wenig Konkurrenz.",
    },
    {
      id: "q2",
      prompt: "Warum kann eine kleinere Nische trotzdem attraktiv sein?",
      type: "single",
      options: [
        { id: "a", label: "Weil dort meist weniger Wettbewerb herrscht und Positionierung leichter fällt" },
        { id: "b", label: "Weil Nischenmärkte immer automatisch größer sind" },
        { id: "c", label: "Weil dort keine Werbung nötig ist" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — weniger Wettbewerb erleichtert Differenzierung, auch wenn die Zielgruppe kleiner ist.",
      explanationIncorrect: "Nischenmärkte sind meist kleiner, aber durch geringeren Wettbewerb oft leichter zu bedienen.",
    },
    {
      id: "q3",
      prompt: "Marktgröße allein reicht aus, um einen guten Markt zu erkennen.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Korrekt — Wettbewerb, Trend und Marktreife sind ebenso entscheidend wie die reine Größe.",
      explanationIncorrect: "Marktgröße ist nur ein Faktor. Wettbewerb und Trend beeinflussen genauso, wie attraktiv ein Markt wirklich ist.",
    },
  ],
  task: {
    prompt: "Ordne ein: In welchem der drei Märkte wäre Differenzierung am wichtigsten?",
    options: [
      { id: "1", label: "Ein neuer Markt ganz ohne Wettbewerber", isCorrect: false, feedback: "Hier ist Differenzierung weniger kritisch — die Herausforderung ist eher, Nachfrage überhaupt zu erzeugen." },
      { id: "2", label: "Ein stark umkämpfter Markt mit vielen ähnlichen Anbietern", isCorrect: true, feedback: "Richtig — in umkämpften Märkten entscheidet Differenzierung, ob Kunden überhaupt wahrnehmen, warum sie dich wählen sollten." },
      { id: "3", label: "Ein schrumpfender Nischenmarkt", isCorrect: false, feedback: "Hier ist eher die Frage relevant, ob sich der Markteintritt überhaupt lohnt." },
    ],
  },
  miniSimulation: {
    scenario: "Du bekommst drei Märkte zur Auswahl. Welchen würdest du für einen Markteinstieg mit begrenztem Budget wählen?",
    baseScore: 50,
    outcomeLabel: "Erfolgschance beim Markteinstieg",
    options: [
      { id: "a", label: "Großstadt-Fitnessmarkt (Red Ocean, viele etablierte Ketten)", scoreDelta: -15, feedback: "Hoher Wettbewerb und etablierte Marken machen den Einstieg mit kleinem Budget schwer." },
      { id: "b", label: "Spezialisierte Nische mit wachsendem Trend, wenig Wettbewerb", scoreDelta: 25, feedback: "Starke Wahl — wachsende Nachfrage bei geringem Wettbewerb ist ideal für den Einstieg." },
      { id: "c", label: "Schrumpfender Markt mit mittlerem Wettbewerb", scoreDelta: -10, feedback: "Ein schrumpfender Markt erschwert Wachstum unabhängig vom Wettbewerbsniveau." },
    ],
  },
  summary: [
    "Ein Markt wird durch Angebot, Nachfrage, Größe, Trend und Reife beschrieben.",
    "Red-Ocean-Märkte erfordern starke Differenzierung, Nischen bieten oft leichteren Zugang.",
    "Marktgröße allein ist kein ausreichendes Entscheidungskriterium.",
  ],
};
