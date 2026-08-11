import type { LearningContent } from "@/lib/types";

export const content28: LearningContent = {
  intro:
    "Ein Kunde sieht eine Instagram-Anzeige, klickt zwei Tage später auf eine Google-Suchanzeige und kauft. Welcher Kanal hat den Verkauf 'gemacht'? Und was passiert eigentlich, nachdem der Kunde gekauft hat?",
  explanation: [
    "Attribution beschreibt, wie der Erfolg einer Conversion auf die beteiligten Marketingkanäle verteilt wird.",
    "First-Click-Attribution schreibt den gesamten Erfolg dem ersten Kontaktpunkt zu. Last-Click-Attribution schreibt ihn dem letzten Kontaktpunkt vor der Conversion zu — das ist bis heute das am weitesten verbreitete, aber auch irreführendste Modell.",
    "Multi-Touch-Attribution verteilt den Erfolg anteilig auf mehrere Kontaktpunkte entlang der Customer Journey — realistischer, aber technisch aufwändiger zu messen.",
    "Das Problem mit Last-Click: Awareness-Kanäle wie Social Media bereiten Kaufentscheidungen oft vor, ohne den finalen Klick zu bekommen. Wird nur nach Last-Click bewertet, wirken sie fälschlich 'wirkungslos' — mit dem Risiko, dass ihr Budget gekürzt wird, obwohl sie Nachfrage erzeugen.",
    "Marketing endet nicht beim Kauf. Retention Marketing umfasst alle Maßnahmen danach: E-Mail-Sequenzen, Upselling, Cross-Selling, Loyalty-Programme, Referral-Anreize und aktives Bewertungsmanagement.",
    "Retention erhöht den Customer Lifetime Value (LTV) — und ein höherer LTV rechtfertigt wiederum höhere Akquisekosten (CAC), was den gesamten Marketing-Spielraum vergrößert.",
  ],
  example:
    "Ein Kunde sieht zuerst eine Instagram-Anzeige eines Online-Shops (Awareness), erinnert sich später und sucht bei Google direkt nach dem Produktnamen, klickt eine Google-Suchanzeige und kauft. Last-Click-Attribution schreibt Google 100 % des Erfolgs zu — dabei hat erst Instagram die Nachfrage überhaupt erzeugt. Multi-Touch-Attribution würde den Erfolg anteilig auf beide Kanäle verteilen und so ein realistischeres Bild liefern.",
  visualization: {
    kind: "comparison",
    data: {
      title: "Last-Click vs. Multi-Touch Attribution",
      left: {
        label: "Last-Click Attribution",
        points: [
          "Google bekommt 100 % des Erfolgs",
          "Instagram wird komplett ignoriert",
          "Awareness-Kanäle wirken fälschlich wirkungslos",
        ],
      },
      right: {
        label: "Multi-Touch Attribution",
        points: [
          "Beide Kanäle bekommen anteilig Anerkennung",
          "Zeigt den tatsächlichen Beitrag jedes Touchpoints",
          "Bessere Grundlage für Budgetentscheidungen",
        ],
      },
    },
  },
  keyTerms: [
    { term: "Attribution", definition: "Die Zuordnung von Conversions zu den Marketingkanälen, die dazu beigetragen haben." },
    { term: "First-Click-Attribution", definition: "Der gesamte Erfolg wird dem ersten Kontaktpunkt zugeschrieben." },
    { term: "Last-Click-Attribution", definition: "Der gesamte Erfolg wird dem letzten Kontaktpunkt vor der Conversion zugeschrieben." },
    { term: "Multi-Touch-Attribution", definition: "Der Erfolg wird anteilig auf mehrere Kontaktpunkte entlang der Journey verteilt." },
    { term: "Retention Marketing", definition: "Alle Maßnahmen, die Kunden nach dem Kauf binden und zu Wiederkäufen oder Empfehlungen bewegen." },
    { term: "Referral Marketing", definition: "Bestehende Kunden werden gezielt motiviert, neue Kunden zu empfehlen." },
  ],
  mistakes: [
    "Nur nach Last-Click-Attribution bewerten und Awareness-Kanäle deshalb vorschnell für 'wirkungslos' halten.",
    "Marketingaktivität komplett einstellen, sobald ein Kunde einmal gekauft hat.",
    "Retention-Maßnahmen (E-Mail, Loyalty) nicht messen und ihr tatsächliches Potenzial dadurch unterschätzen.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was passiert bei Last-Click-Attribution?",
      type: "single",
      options: [
        { id: "a", label: "Nur der letzte Kontaktpunkt vor der Conversion bekommt den Erfolg zugeschrieben" },
        { id: "b", label: "Nur der erste Kontaktpunkt bekommt den Erfolg zugeschrieben" },
        { id: "c", label: "Alle Kanäle bekommen automatisch gleich viel Anerkennung" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — Last-Click schreibt den gesamten Erfolg dem letzten Touchpoint vor dem Kauf zu.",
      explanationIncorrect: "Last-Click bezieht sich auf den letzten, nicht den ersten Kontaktpunkt — und verteilt den Erfolg nicht gleichmäßig auf alle Kanäle.",
    },
    {
      id: "q2",
      prompt: "Warum kann ein Awareness-Kanal wie Social Media bei Last-Click-Attribution unterschätzt werden?",
      type: "single",
      options: [
        { id: "a", label: "Weil er oft den ersten, nicht den letzten Kontaktpunkt liefert" },
        { id: "b", label: "Weil Social Media grundsätzlich nicht funktioniert" },
        { id: "c", label: "Weil Social Media immer teurer ist als Google Ads" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — Awareness-Kanäle bereiten oft vor, ohne den finalen Klick zu bekommen, und werden bei Last-Click übersehen.",
      explanationIncorrect: "Der Grund liegt in der Position im Funnel (meist erster Kontakt), nicht in genereller Wirkungslosigkeit oder Kosten.",
    },
    {
      id: "q3",
      prompt: "Retention Marketing endet, sobald ein Kunde einmal gekauft hat.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — Retention Marketing beginnt eigentlich erst nach dem ersten Kauf.",
      explanationIncorrect: "Retention Marketing setzt gerade nach dem Kauf an, um Kunden zu binden und den LTV zu erhöhen.",
    },
  ],
  task: {
    prompt: "Ordne die Maßnahme der richtigen Phase zu: 'Ein automatisierter E-Mail-Rabatt für den zweiten Kauf, drei Wochen nach dem ersten Kauf.'",
    options: [
      { id: "1", label: "Retention", isCorrect: true, feedback: "Richtig — die Maßnahme zielt auf einen bereits gewonnenen Kunden und einen Wiederkauf ab." },
      { id: "2", label: "Awareness", isCorrect: false, feedback: "Awareness betrifft den ersten Kontakt mit neuen, unbekannten Interessenten — nicht bestehende Kunden." },
      { id: "3", label: "Acquisition", isCorrect: false, feedback: "Acquisition zielt auf die Neukundengewinnung, hier geht es aber um einen bereits gewonnenen Kunden." },
    ],
  },
  miniSimulation: {
    scenario:
      "Ein Kunde sieht zuerst eine Instagram-Anzeige (Awareness), klickt später auf eine Google-Suchanzeige und kauft. Wie ordnest du intern den Erfolg den Kanälen zu?",
    baseScore: 50,
    outcomeLabel: "Qualität der Budget-Entscheidungsgrundlage",
    options: [
      { id: "a", label: "Last-Click: Google bekommt 100 %, Instagram wird ignoriert", scoreDelta: -15, feedback: "Erkennt den Beitrag von Instagram nicht an — Risiko, dass wirkungsvolles Awareness-Budget fälschlich gekürzt wird." },
      { id: "b", label: "Multi-Touch: Beide Kanäle bekommen anteilig Anerkennung", scoreDelta: 25, feedback: "Starke Wahl — realistischeres Bild, verhindert Fehlentscheidungen bei der Budgetverteilung." },
      { id: "c", label: "First-Click: Instagram bekommt 100 %, Google wird ignoriert", scoreDelta: -10, feedback: "Ignoriert die tatsächliche Kaufaktion und überschätzt die reine Erstberührung." },
    ],
  },
  summary: [
    "Attribution-Modelle (First-Click, Last-Click, Multi-Touch) bestimmen, wie Erfolg auf Kanäle verteilt wird.",
    "Last-Click-Attribution unterschätzt oft Awareness-Kanäle, die Kaufabsicht erst vorbereiten.",
    "Marketing endet nicht beim Kauf — Retention Marketing (E-Mail, Loyalty, Referral) erhöht den Customer Lifetime Value.",
  ],
};
