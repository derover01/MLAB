import type { LearningContent } from "@/lib/types";

export const content23: LearningContent = {
  intro:
    "Traffic allein bringt keinen Umsatz. Ein Funnel macht sichtbar, wo Besucher auf dem Weg zum Kunden verloren gehen — und wo sich Optimierung am meisten lohnt.",
  explanation: [
    "Ein Funnel bildet den Weg vom ersten Kontakt bis zum zahlenden (und wiederkehrenden) Kunden ab: Traffic → Landingpage → Lead → Sales → Customer → Upsell → Retention.",
    "Jede Stufe hat eine eigene Conversion Rate — die Stufe mit dem größten Abfall ist meist der wichtigste Hebel für Verbesserung, nicht zwangsläufig mehr Traffic.",
    "Ein Upsell bietet einem bestehenden Kunden ein zusätzliches, oft höherwertiges Angebot — meist einfacher zu verkaufen als an komplett neue Kunden.",
    "Retention sorgt dafür, dass gewonnene Kunden bleiben und wiederkehren, statt nach einem einzigen Kauf verloren zu gehen.",
    "Ein guter Funnel wird regelmäßig anhand echter Daten analysiert — jede Stufe kann einzeln gemessen und optimiert werden.",
  ],
  example:
    "Ein Online-Shop hat 10.000 Besucher, 500 Leads (5%), 100 Sales (20% der Leads) und nach dem Kauf nur 10 Wiederholungskäufe (10% Retention). Die Analyse zeigt: Die Retention-Stufe hat enormes ungenutztes Potenzial — mehr Traffic würde das Problem nicht lösen, gezieltes E-Mail-Marketing für Wiederholungskäufe hingegen schon.",
  visualization: {
    kind: "funnel",
    data: {
      title: "Funnel-Beispiel: Online-Shop",
      stages: [
        { label: "Traffic", value: 10000 },
        { label: "Lead", value: 500 },
        { label: "Sale", value: 100 },
        { label: "Upsell", value: 25 },
        { label: "Retention (Wiederkauf)", value: 10 },
      ],
    },
  },
  keyTerms: [
    { term: "Funnel", definition: "Die Darstellung des Wegs vom ersten Kontakt bis zum (wiederkehrenden) Kunden." },
    { term: "Lead", definition: "Ein potenzieller Kunde, der Interesse oder Kontaktdaten hinterlassen hat." },
    { term: "Upsell", definition: "Ein zusätzliches, oft höherwertiges Angebot an einen bestehenden Kunden." },
    { term: "Cross-Selling", definition: "Der Verkauf ergänzender Produkte an einen bestehenden Kunden." },
  ],
  mistakes: [
    "Bei schwachen Ergebnissen automatisch mehr Traffic einkaufen, ohne die Funnel-Stufen einzeln zu analysieren.",
    "Retention und Upsell komplett vernachlässigen und nur auf Neukundengewinnung fokussieren.",
    "Den Funnel nie mit echten Daten überprüfen und stattdessen nur nach Gefühl optimieren.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was ist meist der wichtigste erste Hebel bei einem schwachen Funnel?",
      type: "single",
      options: [
        { id: "a", label: "Die Stufe mit dem größten prozentualen Abfall identifizieren und dort ansetzen" },
        { id: "b", label: "Grundsätzlich immer mehr Traffic einkaufen" },
        { id: "c", label: "Den gesamten Funnel löschen und neu aufbauen" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — der größte Engpass bietet meist den größten Hebel.",
      explanationIncorrect: "Mehr Traffic hilft selten, wenn der eigentliche Engpass an anderer Stelle liegt.",
    },
    {
      id: "q2",
      prompt: "Was beschreibt einen Upsell?",
      type: "single",
      options: [
        { id: "a", label: "Ein zusätzliches Angebot an einen bestehenden Kunden" },
        { id: "b", label: "Der erste Kontakt mit einem neuen Interessenten" },
        { id: "c", label: "Ein Rabatt für Neukunden" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — ein Upsell richtet sich an bereits gewonnene Kunden.",
      explanationIncorrect: "Ein Upsell betrifft bestehende Kunden, nicht den Erstkontakt oder reine Neukundenrabatte.",
    },
    {
      id: "q3",
      prompt: "Retention ist für den Funnel weniger wichtig als die Gewinnung neuer Leads.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — Retention ist oft günstiger und wirtschaftlich mindestens ebenso wichtig.",
      explanationIncorrect: "Retention ist ein zentraler, oft unterschätzter Bestandteil eines profitablen Funnels.",
    },
  ],
  task: {
    prompt: "Ein Funnel zeigt: gute Traffic-Zahlen, gute Lead-Rate, aber sehr niedrige Sales-Rate. Wo sollte zuerst angesetzt werden?",
    options: [
      { id: "1", label: "Mehr Traffic einkaufen", isCorrect: false, feedback: "Der Engpass liegt zwischen Lead und Sale, nicht am Traffic-Volumen." },
      { id: "2", label: "Den Verkaufsprozess/das Angebot zwischen Lead und Sale analysieren", isCorrect: true, feedback: "Richtig — hier liegt der größte Abfall, also der größte Hebel." },
      { id: "3", label: "Die Landingpage komplett entfernen", isCorrect: false, feedback: "Die Landingpage generiert offenbar gute Leads — das Problem liegt weiter hinten im Funnel." },
    ],
  },
  miniSimulation: {
    scenario: "Dein Funnel zeigt eine hohe Abbruchrate zwischen Sale und Retention (Wiederkauf). Was tust du zuerst?",
    baseScore: 50,
    outcomeLabel: "Erwartete Verbesserung",
    options: [
      { id: "a", label: "Neue Werbekampagne für komplett neue Kunden starten", scoreDelta: -10, feedback: "Löst nicht das eigentliche Retention-Problem bei bestehenden Kunden." },
      { id: "b", label: "E-Mail-Sequenz und Anreiz für Wiederholungskäufe einführen", scoreDelta: 25, feedback: "Starke Wahl — adressiert direkt die schwache Retention-Stufe." },
      { id: "c", label: "Den Preis für Neukunden weiter senken", scoreDelta: -5, feedback: "Betrifft eine andere Funnel-Stufe und löst das Retention-Problem nicht." },
    ],
  },
  summary: [
    "Ein Funnel zeigt den Weg von Traffic bis zu Kunde, Upsell und Retention.",
    "Die Stufe mit dem größten Abfall bietet meist den größten Optimierungshebel.",
    "Retention und Upsell sind wirtschaftlich oft wertvoller als reine Neukundengewinnung.",
  ],
};
