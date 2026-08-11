import type { LearningContent } from "@/lib/types";

export const content6: LearningContent = {
  intro:
    "Wenn ein Kunde zwischen dir und drei Wettbewerbern wählen kann — warum sollte er ausgerechnet dich wählen? Genau das beantwortet Positionierung.",
  explanation: [
    "Positionierung ist der Platz, den eine Marke im Kopf der Zielgruppe einnimmt — im Vergleich zu allen anderen Optionen.",
    "Eine klare Positionierung braucht fünf Bausteine: Kategorie (Wo spielst du mit?), Zielgruppe (Für wen?), Problem (Welches Problem lösst du?), Lösung (Wie löst du es?) und Differenzierung (Warum anders/besser als der Rest?).",
    "Eine bewährte Formel bringt das auf den Punkt: 'Für [Zielgruppe] ist [Marke] die [Kategorie], die [Nutzen], weil [Beweis].'",
    "Ohne klare Positionierung wird eine Marke austauschbar — Kunden vergleichen dann nur noch über den Preis.",
    "Positionierung ist keine einmalige Marketingaktion, sondern die Grundlage, auf der Angebot, Kommunikation und Kanäle aufgebaut werden.",
  ],
  example:
    "Drei Autohäuser verkaufen Gebrauchtwagen in derselben Stadt. Autohaus A wirbt nur mit 'Große Auswahl, faire Preise' — austauschbar. Autohaus B positioniert sich als 'Das Autohaus für Familien, die ein geprüftes Fahrzeug mit Garantie ohne Verhandlungsstress wollen' — klar differenziert über Zielgruppe, Nutzen und Beweis (Garantie, Festpreis).",
  visualization: {
    kind: "comparison",
    data: {
      title: "Austauschbar vs. klar positioniert",
      left: { label: "Autohaus A", points: ["'Große Auswahl, faire Preise'", "Keine erkennbare Zielgruppe", "Vergleichbar mit jedem Wettbewerber"] },
      right: { label: "Autohaus B", points: ["Für Familien mit Garantie & Festpreis", "Klares Kaufmotiv: Sicherheit, kein Stress", "Schwer kopierbar ohne echten Aufwand"] },
    },
  },
  keyTerms: [
    { term: "Positionierung", definition: "Der Platz, den eine Marke im Vergleich zum Wettbewerb im Kopf der Zielgruppe einnimmt." },
    { term: "Differenzierung", definition: "Das, was eine Marke von allen anderen Optionen unterscheidet." },
    { term: "Kategorie", definition: "Der Markt bzw. das Regal, in das sich eine Marke gedanklich einordnet." },
    { term: "Positionierungsformel", definition: "'Für [Zielgruppe] ist [Marke] die [Kategorie], die [Nutzen], weil [Beweis].'" },
  ],
  mistakes: [
    "Versuchen, für jeden attraktiv zu sein, statt eine klare Zielgruppe zu wählen.",
    "Nur mit Eigenschaften werben ('große Auswahl'), die jeder Wettbewerber auch behauptet.",
    "Positionierung nur auf der Website erwähnen, aber nicht in Angebot und Kommunikation umsetzen.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was beschreibt Positionierung am besten?",
      type: "single",
      options: [
        { id: "a", label: "Die Platzierung von Produkten im Regal" },
        { id: "b", label: "Den Platz einer Marke im Kopf der Zielgruppe im Vergleich zum Wettbewerb" },
        { id: "c", label: "Die Anzahl der Werbeanzeigen pro Monat" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — Positionierung ist mentaler Raum, keine physische Platzierung.",
      explanationIncorrect: "Positionierung beschreibt, wie eine Marke im Vergleich zum Wettbewerb wahrgenommen wird — nicht Regalplatzierung oder Anzeigenanzahl.",
    },
    {
      id: "q2",
      prompt: "Warum wirkt 'große Auswahl, faire Preise' selten als starke Positionierung?",
      type: "single",
      options: [
        { id: "a", label: "Weil das jeder Wettbewerber ebenfalls behaupten kann" },
        { id: "b", label: "Weil Auswahl und Preis für Kunden nie relevant sind" },
        { id: "c", label: "Weil solche Aussagen verboten sind" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — ohne echte Differenzierung ist die Aussage austauschbar.",
      explanationIncorrect: "Das Problem ist nicht die Relevanz, sondern dass die Aussage nicht differenziert — jeder Wettbewerber könnte sie genauso verwenden.",
    },
    {
      id: "q3",
      prompt: "Eine gute Positionierung sollte für möglichst viele Zielgruppen gleichzeitig passen.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — eine präzise Positionierung braucht eine klar gewählte Zielgruppe, nicht 'alle'.",
      explanationIncorrect: "Je breiter die Zielgruppe, desto verwässerter die Positionierung. Fokus ist hier entscheidend.",
    },
  ],
  task: {
    prompt: "Welcher Satz folgt am ehesten der Positionierungsformel 'Für [Zielgruppe] ist [Marke] die [Kategorie], die [Nutzen], weil [Beweis]'?",
    options: [
      { id: "1", label: "'Wir haben die besten Autos der Stadt.'", isCorrect: false, feedback: "Keine erkennbare Zielgruppe, kein konkreter Beweis — zu allgemein." },
      { id: "2", label: "'Für Familien ist AutoFest das Gebrauchtwagenhaus, das Sicherheit ohne Verhandlungsstress bietet, weil jedes Auto geprüft ist und einen Festpreis hat.'", isCorrect: true, feedback: "Richtig — enthält Zielgruppe, Kategorie, Nutzen und konkreten Beweis." },
      { id: "3", label: "'Kaufe jetzt dein Traumauto!'", isCorrect: false, feedback: "Das ist ein CTA, keine Positionierung." },
    ],
  },
  miniSimulation: {
    scenario: "Drei Autohäuser in derselben Stadt. Welche Positionierung würdest du für ein neues, kleines Autohaus wählen?",
    baseScore: 50,
    outcomeLabel: "Erwartete Differenzierung",
    options: [
      { id: "a", label: "'Wir haben viele Autos'", scoreDelta: -20, feedback: "Austauschbar — jeder Wettbewerber hat 'viele Autos'." },
      { id: "b", label: "'Das Autohaus für Berufspendler: geprüfte Autos, in 48h abholbereit'", scoreDelta: 25, feedback: "Starke Wahl — konkrete Zielgruppe, klarer Nutzen (Zeit), überprüfbarer Beweis." },
      { id: "c", label: "'Die niedrigsten Preise der Stadt'", scoreDelta: -10, feedback: "Reine Preispositionierung ist riskant und leicht unterbietbar." },
    ],
  },
  summary: [
    "Positionierung ist der Platz einer Marke im Kopf der Zielgruppe im Vergleich zum Wettbewerb.",
    "Die Formel 'Für [Zielgruppe] ist [Marke] die [Kategorie], die [Nutzen], weil [Beweis]' macht Positionierung konkret.",
    "Ohne Differenzierung wird eine Marke austauschbar und gerät in den Preiswettbewerb.",
  ],
};
