import type { LearningContent } from "@/lib/types";

export const content14: LearningContent = {
  intro:
    "Der beste Content ohne klare Handlungsaufforderung verpufft oft wirkungslos. Der CTA ist die Brücke zwischen Interesse und Handlung.",
  explanation: [
    "Ein Call-to-Action (CTA) ist eine klare, konkrete Aufforderung, eine bestimmte Handlung auszuführen.",
    "Typische CTAs: 'Jetzt kaufen', 'Mehr erfahren', 'Termin vereinbaren', 'Angebot erhalten', 'Kostenlos testen', 'Fahrzeuge ansehen'.",
    "Der CTA muss zur Funnel-Phase der Zielgruppe passen: Bei einer kalten Zielgruppe (Awareness) funktioniert 'Mehr erfahren' meist besser als 'Jetzt kaufen'.",
    "Bei einer Zielgruppe mit hoher Kaufabsicht (High Intent, z. B. Google-Suche nach dem konkreten Produkt) ist ein direkter CTA wie 'Jetzt kaufen' passend und sogar erwartet.",
    "Ein CTA sollte eindeutig, handlungsorientiert und möglichst nur eine Option pro Botschaft bieten — zu viele CTAs gleichzeitig verwirren und senken die Conversion Rate.",
  ],
  example:
    "Eine Anzeige für eine kalte Zielgruppe (die die Marke noch nicht kennt) mit dem CTA 'Jetzt kaufen' führt oft zu niedrigen Klickzahlen, weil noch kein Vertrauen besteht. Derselbe Content mit 'Mehr erfahren' erzeugt mehr Klicks, weil die Hürde kleiner ist. Bei einer Google-Suchanzeige für 'Laptop kaufen' hingegen ist 'Jetzt kaufen' oder 'Angebot ansehen' passend, da bereits hohe Kaufabsicht besteht.",
  keyTerms: [
    { term: "Call-to-Action (CTA)", definition: "Eine klare Handlungsaufforderung an den Nutzer." },
    { term: "Cold Audience", definition: "Eine Zielgruppe, die die Marke noch nicht kennt oder noch kein Vertrauen aufgebaut hat." },
    { term: "High Intent", definition: "Ein Zustand hoher, bereits vorhandener Kaufabsicht." },
    { term: "Micro-Commitment", definition: "Ein kleiner, niedrigschwelliger CTA, der zu einem größeren Schritt hinführt." },
  ],
  mistakes: [
    "Bei einer kalten Zielgruppe direkt einen harten Verkaufs-CTA einsetzen.",
    "Mehrere widersprüchliche CTAs gleichzeitig in einer Botschaft anbieten.",
    "Einen vagen CTA verwenden ('Klick hier'), der keine klare Erwartung setzt.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Welcher CTA passt am besten zu einer kalten Zielgruppe (Awareness-Phase)?",
      type: "single",
      options: [
        { id: "a", label: "'Jetzt kaufen'" },
        { id: "b", label: "'Mehr erfahren'" },
        { id: "c", label: "'Jetzt Vertrag abschließen'" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — bei geringem Vertrauen ist eine niedrigschwellige Handlung passender.",
      explanationIncorrect: "Bei einer kalten Zielgruppe ist die Hürde für 'Jetzt kaufen' meist zu hoch. 'Mehr erfahren' passt besser.",
    },
    {
      id: "q2",
      prompt: "Wann ist ein direkter CTA wie 'Jetzt kaufen' sinnvoll?",
      type: "single",
      options: [
        { id: "a", label: "Bei hoher, bereits vorhandener Kaufabsicht (High Intent)" },
        { id: "b", label: "Immer, unabhängig von der Zielgruppe" },
        { id: "c", label: "Nur bei kostenlosen Angeboten" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — bei High Intent ist ein direkter CTA erwartet und wirkungsvoll.",
      explanationIncorrect: "Ein direkter CTA passt am besten, wenn bereits hohe Kaufabsicht vorhanden ist.",
    },
    {
      id: "q3",
      prompt: "Mehrere unterschiedliche CTAs gleichzeitig erhöhen meist die Conversion Rate.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — zu viele CTAs verwirren und senken meist die Conversion Rate.",
      explanationIncorrect: "Tatsächlich senken mehrere gleichzeitige CTAs meist die Klarheit und damit die Conversion Rate.",
    },
  ],
  task: {
    prompt: "Ordne den passenden CTA der jeweiligen Funnel-Phase zu: Eine Google-Suchanzeige für 'Laptop online kaufen'.",
    options: [
      { id: "1", label: "'Mehr über Laptops erfahren'", isCorrect: false, feedback: "Zu unspezifisch für eine Zielgruppe mit bereits hoher Kaufabsicht." },
      { id: "2", label: "'Jetzt Angebot ansehen'", isCorrect: true, feedback: "Richtig — passt zur hohen Kaufabsicht bei einer Google-Suche mit konkretem Kaufinteresse." },
      { id: "3", label: "'Newsletter abonnieren'", isCorrect: false, feedback: "Passt nicht zur unmittelbaren Kaufabsicht dieser Suchanfrage." },
    ],
  },
  miniSimulation: {
    scenario: "Du schaltest eine Anzeige für eine Zielgruppe, die deine Marke zum ersten Mal sieht (Social Media, kalte Zielgruppe). Welchen CTA wählst du?",
    baseScore: 50,
    outcomeLabel: "Erwartete Klickbereitschaft",
    options: [
      { id: "a", label: "'Jetzt kaufen'", scoreDelta: -15, feedback: "Zu hohe Hürde für eine Zielgruppe ohne bestehendes Vertrauen." },
      { id: "b", label: "'Mehr erfahren'", scoreDelta: 20, feedback: "Starke Wahl — passende, niedrigschwellige Handlung für eine kalte Zielgruppe." },
      { id: "c", label: "'Jetzt Vertrag unterschreiben'", scoreDelta: -25, feedback: "Deutlich zu hohe Hürde, wirkt bei Erstkontakt abschreckend." },
    ],
  },
  summary: [
    "Ein CTA ist eine klare, konkrete Handlungsaufforderung.",
    "Der passende CTA hängt von der Funnel-Phase der Zielgruppe ab — Cold Audience braucht niedrigschwellige CTAs, High Intent verträgt direkte CTAs.",
    "Mehrere widersprüchliche CTAs gleichzeitig senken meist die Conversion Rate.",
  ],
};
