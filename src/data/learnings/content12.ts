import type { LearningContent } from "@/lib/types";

export const content12: LearningContent = {
  intro:
    "Gutes Copywriting beschreibt nicht — es überzeugt. Der Unterschied zwischen beiden liegt oft in nur wenigen Worten.",
  explanation: [
    "Copywriting ist das gezielte Schreiben von Texten, die zu einer bestimmten Handlung führen sollen — nicht neutrale Beschreibung, sondern Überzeugung.",
    "AIDA ist ein klassisches Modell: Attention (Aufmerksamkeit gewinnen), Interest (Interesse wecken), Desire (Verlangen aufbauen), Action (zur Handlung auffordern).",
    "PAS ist ein weiteres bewährtes Modell: Problem (das Problem benennen), Agitate (das Problem emotional verstärken), Solution (die Lösung präsentieren).",
    "Before-After-Bridge zeigt den Ist-Zustand (Before), den gewünschten Zustand (After) und das Angebot als Brücke dazwischen (Bridge).",
    "Starke Texte sind konkret statt vage, sprechen ein klares Kaufmotiv an und enden mit einer eindeutigen Handlungsaufforderung.",
  ],
  example:
    "Schwach (nur Beschreibung): 'Unser Kurs behandelt Social-Media-Marketing.' Nach PAS: 'Deine Posts bekommen kaum Reichweite (Problem). Jeden Tag siehst du Konkurrenten wachsen, während dein Account stagniert (Agitate). Unser Kurs zeigt dir in 14 Tagen, wie du das änderst (Solution).'",
  visualization: {
    kind: "comparison",
    data: {
      title: "Beschreibung vs. überzeugender Text (PAS)",
      left: { label: "Nur Beschreibung", points: ["'Unser Kurs behandelt Social-Media-Marketing.'", "Keine emotionale Wirkung", "Kein klarer Grund zu handeln"] },
      right: { label: "Nach PAS aufgebaut", points: ["Benennt ein konkretes Problem", "Verstärkt es emotional", "Bietet eine klare Lösung"] },
    },
  },
  keyTerms: [
    { term: "AIDA", definition: "Copywriting-Modell: Attention, Interest, Desire, Action." },
    { term: "PAS", definition: "Copywriting-Modell: Problem, Agitate, Solution." },
    { term: "Before-After-Bridge", definition: "Struktur, die Ist-Zustand, gewünschten Zustand und das Angebot als Brücke zeigt." },
    { term: "Copywriting", definition: "Das gezielte Schreiben überzeugender, handlungsorientierter Texte." },
  ],
  mistakes: [
    "Nur Fakten und Features auflisten, ohne eine emotionale oder logische Überzeugungsstruktur.",
    "Das Problem der Zielgruppe nicht konkret genug benennen.",
    "Einen Text ohne klare Handlungsaufforderung enden lassen.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Wofür steht das 'A' am Ende von AIDA?",
      type: "single",
      options: [
        { id: "a", label: "Attention" },
        { id: "b", label: "Action" },
        { id: "c", label: "Analyse" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Richtig — AIDA endet mit einer klaren Handlungsaufforderung (Action).",
      explanationIncorrect: "Das erste 'A' steht für Attention, das letzte für Action — nicht Analyse.",
    },
    {
      id: "q2",
      prompt: "Was passiert in der 'Agitate'-Phase von PAS?",
      type: "single",
      options: [
        { id: "a", label: "Das zuvor benannte Problem wird emotional verstärkt" },
        { id: "b", label: "Die Lösung wird im Detail erklärt" },
        { id: "c", label: "Der Preis wird genannt" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — Agitate vertieft das Problem, bevor die Lösung kommt.",
      explanationIncorrect: "Agitate verstärkt das Problem emotional — die Lösung folgt erst danach.",
    },
    {
      id: "q3",
      prompt: "Guter Copywriting-Text beschreibt ein Produkt möglichst neutral und sachlich.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — Copywriting soll überzeugen, nicht neutral beschreiben.",
      explanationIncorrect: "Copywriting zielt bewusst auf Überzeugung ab, nicht auf neutrale Beschreibung.",
    },
  ],
  task: {
    prompt: "Welcher Satz folgt der PAS-Struktur am konsequentesten?",
    options: [
      { id: "1", label: "'Unsere Software hat viele Funktionen.'", isCorrect: false, feedback: "Reine Feature-Beschreibung, keine PAS-Struktur." },
      { id: "2", label: "'Verlierst du Kunden durch lange Ladezeiten? Jede Sekunde Verzögerung kostet dich Umsatz. Unsere Lösung lädt deine Seite in unter 1 Sekunde.'", isCorrect: true, feedback: "Richtig — Problem, emotionale Verstärkung (Umsatzverlust), dann Lösung." },
      { id: "3", label: "'Jetzt kaufen und 10% sparen!'", isCorrect: false, feedback: "Das ist ein CTA, aber keine vollständige PAS-Struktur." },
    ],
  },
  miniSimulation: {
    scenario: "Du schreibst eine Anzeige für ein Buchhaltungstool für Selbstständige. Welchen Ansatz wählst du?",
    baseScore: 50,
    outcomeLabel: "Erwartete Überzeugungskraft",
    options: [
      { id: "a", label: "'Unser Tool hat viele Features für Buchhaltung.'", scoreDelta: -15, feedback: "Reine Feature-Liste ohne emotionale oder logische Überzeugungsstruktur." },
      { id: "b", label: "'Verbringst du jeden Monat Stunden mit Belegen sortieren? Das muss nicht sein — in 10 Minuten erledigt.'", scoreDelta: 25, feedback: "Starke Wahl — klares Problem, konkrete Lösung, kurz und überzeugend." },
      { id: "c", label: "'Wir sind die Nummer 1 für Buchhaltungssoftware.'", scoreDelta: -5, feedback: "Unspezifische Behauptung ohne erkennbaren Kundennutzen." },
    ],
  },
  summary: [
    "AIDA und PAS sind bewährte Copywriting-Modelle für überzeugende Texte.",
    "Before-After-Bridge zeigt Ist-Zustand, gewünschten Zustand und das Angebot als Brücke.",
    "Starke Texte sind konkret, sprechen ein Kaufmotiv an und enden mit einer klaren Handlungsaufforderung.",
  ],
};
