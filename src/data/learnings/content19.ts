import type { LearningContent } from "@/lib/types";

export const content19: LearningContent = {
  intro:
    "Auf YouTube entscheiden zwei kleine Elemente über den ersten Klick — und ein drittes darüber, ob der Algorithmus das Video überhaupt weiterempfiehlt.",
  explanation: [
    "Titel und Thumbnail bestimmen gemeinsam die CTR (Click-Through-Rate) — wie viele Menschen, die das Video sehen, tatsächlich klicken.",
    "Die Average View Duration zeigt, wie lange Zuschauer im Schnitt bleiben — ein zentrales Signal für den YouTube-Algorithmus.",
    "Retention beschreibt den Anteil der Zuschauer, die zu einem bestimmten Zeitpunkt im Video noch dabei sind — ein Abfall zeigt, wo Zuschauer aussteigen.",
    "Session Time misst, wie lange ein Zuschauer nach diesem Video insgesamt auf YouTube bleibt — auch das beeinflusst, wie stark YouTube ein Video pusht.",
    "Ein starker Titel mit einem schwachen Thumbnail (oder umgekehrt) verschenkt Potenzial — beide Elemente müssen zusammen überzeugen.",
  ],
  example:
    "Video A: Titel 'Fitness Tipps', generisches Thumbnail — niedrige CTR. Video B: Titel 'Der Fehler, der dein Training seit Jahren ausbremst', Thumbnail mit überraschtem Gesichtsausdruck und großer Textüberlagerung — deutlich höhere CTR, obwohl der Inhalt identisch sein könnte.",
  visualization: {
    kind: "formula",
    data: {
      title: "CTR live berechnen",
      formulaLabel: "CTR = Klicks / Impressionen × 100",
      aLabel: "Impressionen",
      aDefault: 10000,
      bLabel: "Klicks",
      bDefault: 350,
      computeType: "percentage",
      resultLabel: "CTR",
      resultSuffix: " %",
    },
  },
  keyTerms: [
    { term: "CTR (YouTube)", definition: "Der Anteil der Impressionen (Thumbnail-Ansichten), die zu einem Klick führen." },
    { term: "Average View Duration", definition: "Die durchschnittliche Wiedergabedauer eines Videos." },
    { term: "Retention", definition: "Der Anteil der Zuschauer, die zu einem bestimmten Zeitpunkt noch zusehen." },
    { term: "Session Time", definition: "Wie lange ein Zuschauer nach dem Video insgesamt auf der Plattform bleibt." },
  ],
  mistakes: [
    "Nur auf einen starken Titel oder nur ein starkes Thumbnail achten, statt beide gemeinsam zu optimieren.",
    "Clickbait ohne inhaltliche Einlösung nutzen — das senkt Retention und schadet langfristig.",
    "Retention-Daten ignorieren und dieselben Fehler in jedem neuen Video wiederholen.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was bestimmt maßgeblich die CTR eines YouTube-Videos?",
      type: "single",
      options: [
        { id: "a", label: "Titel und Thumbnail gemeinsam" },
        { id: "b", label: "Nur die Videolänge" },
        { id: "c", label: "Nur das Veröffentlichungsdatum" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — beide Elemente wirken zusammen auf die Klickentscheidung.",
      explanationIncorrect: "CTR wird primär durch die Kombination aus Titel und Thumbnail beeinflusst.",
    },
    {
      id: "q2",
      prompt: "Was zeigt ein starker Abfall in der Retention-Kurve zu einem bestimmten Zeitpunkt?",
      type: "single",
      options: [
        { id: "a", label: "An dieser Stelle steigen überdurchschnittlich viele Zuschauer aus" },
        { id: "b", label: "Das Video wurde dort besonders oft geteilt" },
        { id: "c", label: "Der Algorithmus hat das Video dort blockiert" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — ein Abfall zeigt einen Ausstiegspunkt, an dem Interesse verloren geht.",
      explanationIncorrect: "Ein Retention-Abfall zeigt einen Punkt, an dem Zuschauer das Video verlassen — nicht Teilen oder Blockierung.",
    },
    {
      id: "q3",
      prompt: "Clickbait ohne inhaltliche Einlösung schadet langfristig der Performance.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — enttäuschte Erwartungen senken Retention und Vertrauen.",
      explanationIncorrect: "Tatsächlich schadet reiner Clickbait ohne Einlösung der Retention und dem Vertrauen langfristig.",
    },
  ],
  task: {
    prompt: "Welche Titel/Thumbnail-Kombination verspricht die höchste CTR, ohne reiner Clickbait zu sein?",
    options: [
      { id: "1", label: "Titel: 'Video 24' + leeres Thumbnail", isCorrect: false, feedback: "Kein Anreiz zum Klicken, keine erkennbare Neugier oder Nutzen." },
      { id: "2", label: "Titel: 'Der Fehler, der dein Training ausbremst' + Thumbnail mit klarer Textüberlagerung", isCorrect: true, feedback: "Richtig — konkreter Nutzen/Neugier im Titel, unterstützt durch ein aussagekräftiges Thumbnail." },
      { id: "3", label: "Titel: 'DU WIRST NICHT GLAUBEN WAS PASSIERT!!!' ohne Bezug zum Inhalt", isCorrect: false, feedback: "Reiner Clickbait ohne inhaltlichen Bezug schadet der Retention." },
    ],
  },
  miniSimulation: {
    scenario: "Du veröffentlichst ein neues YouTube-Video für ein Autohaus. Welche Titel/Thumbnail-Strategie wählst du?",
    baseScore: 50,
    outcomeLabel: "Erwartete CTR & Retention",
    options: [
      { id: "a", label: "Neutraler Titel 'Unser neues Fahrzeugangebot'", scoreDelta: -10, feedback: "Wenig Anreiz zum Klicken, keine Neugier oder konkreter Nutzen." },
      { id: "b", label: "'3 Dinge, die du vor dem Autokauf wissen musst' + aussagekräftiges Thumbnail", scoreDelta: 25, feedback: "Starke Wahl — konkreter Nutzen, der zum Klicken und Ansehen motiviert." },
      { id: "c", label: "Reißerischer Titel ohne inhaltlichen Bezug", scoreDelta: -15, feedback: "Kurzfristig evtl. mehr Klicks, aber schlechte Retention und Vertrauensverlust." },
    ],
  },
  summary: [
    "Titel und Thumbnail bestimmen gemeinsam die CTR eines YouTube-Videos.",
    "Average View Duration und Retention zeigen, wie gut ein Video die Zuschauer hält.",
    "Clickbait ohne inhaltliche Einlösung schadet langfristig Retention und Vertrauen.",
  ],
};
