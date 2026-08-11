import type { LearningContent } from "@/lib/types";

export const content9: LearningContent = {
  intro:
    "Kunden kaufen selten beim ersten Kontakt. Die Customer Journey beschreibt den Weg, den sie bis zum Kauf — und darüber hinaus — zurücklegen.",
  explanation: [
    "Die klassische Customer Journey verläuft in Phasen: Awareness (erste Wahrnehmung), Interest (Interesse), Consideration (Abwägen von Optionen), Intent (Kaufabsicht), Purchase (Kauf), Retention (Kundenbindung) und Advocacy (Weiterempfehlung).",
    "Jede Phase erfordert unterschiedliche Kommunikation: In der Awareness-Phase zählt Reichweite und ein starker Hook, in der Consideration-Phase zählen Vergleich und Vertrauen, in der Intent-Phase zählt ein klarer, überzeugender CTA.",
    "Ein Funnel ist die visuelle Darstellung dieser Journey: Viele Menschen starten in der Awareness-Phase, aber nur ein kleiner Teil erreicht am Ende den Kauf.",
    "Marketingmaßnahmen sollten zur jeweiligen Phase passen — ein 'Jetzt kaufen'-CTA funktioniert bei einer kalten Zielgruppe (Awareness) meist schlecht, weil noch kein Vertrauen aufgebaut wurde.",
    "Marketing endet nicht beim Kauf: Retention und Advocacy sind Teil derselben Journey und oft günstiger als die Neukundengewinnung.",
  ],
  example:
    "Ein Nutzer sieht zum ersten Mal ein TikTok-Video eines Fitnessstudios (Awareness). Ein paar Tage später folgt er dem Account (Interest). Er vergleicht das Studio mit zwei anderen in der Stadt (Consideration). Er meldet sich für ein kostenloses Probetraining an (Intent). Er schließt eine Mitgliedschaft ab (Purchase). Nach sechs Monaten empfiehlt er das Studio einem Freund (Advocacy).",
  visualization: {
    kind: "funnel",
    data: {
      title: "Customer Journey als Funnel",
      stages: [
        { label: "Awareness", value: 10000 },
        { label: "Interest", value: 3500 },
        { label: "Consideration", value: 1200 },
        { label: "Intent", value: 400 },
        { label: "Purchase", value: 150 },
      ],
    },
  },
  keyTerms: [
    { term: "Awareness", definition: "Die Phase, in der ein Nutzer ein Unternehmen oder Problem zum ersten Mal wahrnimmt." },
    { term: "Consideration", definition: "Die Phase, in der ein Nutzer verschiedene Optionen vergleicht." },
    { term: "Intent", definition: "Die Phase, in der eine konkrete Kaufabsicht entsteht." },
    { term: "Retention", definition: "Kunden nach dem Kauf halten und binden." },
    { term: "Advocacy", definition: "Zufriedene Kunden werden zu aktiven Empfehlern der Marke." },
  ],
  mistakes: [
    "Einer kalten Zielgruppe (Awareness) sofort einen harten Verkaufs-CTA zeigen.",
    "Die Journey nach dem Kauf für beendet halten und Retention ignorieren.",
    "Alle Kanäle mit derselben Botschaft bespielen, unabhängig von der Funnel-Phase.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "In welcher Reihenfolge verläuft die klassische Customer Journey?",
      type: "single",
      options: [
        { id: "a", label: "Awareness → Interest → Consideration → Intent → Purchase → Retention → Advocacy" },
        { id: "b", label: "Purchase → Awareness → Retention → Interest" },
        { id: "c", label: "Advocacy → Purchase → Awareness" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — von der ersten Wahrnehmung bis zur Weiterempfehlung.",
      explanationIncorrect: "Die Journey beginnt mit Awareness und endet nach dem Kauf mit Retention und Advocacy.",
    },
    {
      id: "q2",
      prompt: "Warum funktioniert ein 'Jetzt kaufen'-CTA bei einer kalten Zielgruppe oft schlecht?",
      type: "single",
      options: [
        { id: "a", label: "Weil noch kein ausreichendes Vertrauen und Interesse aufgebaut wurde" },
        { id: "b", label: "Weil CTAs generell nicht funktionieren" },
        { id: "c", label: "Weil kalte Zielgruppen nie kaufen" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — der CTA muss zur Funnel-Phase passen, in der sich die Zielgruppe befindet.",
      explanationIncorrect: "CTAs funktionieren grundsätzlich, aber müssen zur jeweiligen Phase der Journey passen.",
    },
    {
      id: "q3",
      prompt: "Marketing endet mit dem Kauf.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — Retention und Advocacy sind ebenfalls Teil der Journey.",
      explanationIncorrect: "Marketing endet nicht beim Kauf — Kundenbindung und Weiterempfehlung folgen danach.",
    },
  ],
  task: {
    prompt: "Ordne die Marketingmaßnahme der passenden Funnel-Phase zu: Ein TikTok-Video, das erstmals auf ein Problem aufmerksam macht.",
    options: [
      { id: "1", label: "Awareness", isCorrect: true, feedback: "Richtig — hier wird zum ersten Mal Aufmerksamkeit erzeugt." },
      { id: "2", label: "Purchase", isCorrect: false, feedback: "Purchase ist der eigentliche Kaufabschluss, nicht der erste Kontakt." },
      { id: "3", label: "Retention", isCorrect: false, feedback: "Retention betrifft bereits gewonnene Kunden, nicht Erstkontakt." },
    ],
  },
  miniSimulation: {
    scenario: "Ein Nutzer befindet sich in der Consideration-Phase (vergleicht Optionen). Welche Maßnahme passt am besten?",
    baseScore: 50,
    outcomeLabel: "Erwartete Relevanz für diese Phase",
    options: [
      { id: "a", label: "Ein aggressiver 'Jetzt kaufen'-CTA", scoreDelta: -15, feedback: "Zu früh — der Nutzer vergleicht noch, harter Verkaufsdruck kann abschrecken." },
      { id: "b", label: "Ein Vergleich mit Testimonials und klaren Vorteilen", scoreDelta: 25, feedback: "Starke Wahl — genau das, was in der Vergleichsphase Vertrauen aufbaut." },
      { id: "c", label: "Eine reine Markenbekanntheits-Anzeige", scoreDelta: -5, feedback: "Passt eher zur Awareness-Phase, nicht zum Vergleichsmoment." },
    ],
  },
  summary: [
    "Die Customer Journey verläuft von Awareness über Consideration und Purchase bis zu Retention und Advocacy.",
    "Kommunikation und CTA sollten zur jeweiligen Funnel-Phase passen.",
    "Marketing endet nicht beim Kauf — Kundenbindung ist Teil derselben Journey.",
  ],
};
