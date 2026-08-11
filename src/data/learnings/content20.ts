import type { LearningContent } from "@/lib/types";

export const content20: LearningContent = {
  intro:
    "Paid Advertising hat eine eigene Sprache aus Kürzeln — CTR, CPC, CPM, CPA, ROAS. Wer sie versteht, kann jede Kampagne lesen wie ein offenes Buch.",
  explanation: [
    "Organic Traffic entsteht ohne direkte Bezahlung (z. B. SEO, organische Social-Media-Reichweite). Paid Traffic wird durch Werbeausgaben gekauft und ist meist schneller skalierbar.",
    "Impressions zählen, wie oft eine Anzeige angezeigt wurde. Reach zählt, wie viele unterschiedliche Personen sie gesehen haben.",
    "CTR (Click-Through-Rate) = Clicks / Impressions × 100 — zeigt, wie relevant eine Anzeige für die Zielgruppe ist.",
    "CPC (Cost per Click) = Spend / Clicks, CPM (Cost per Mille) = Spend / Impressions × 1000 — beides zentrale Kostenkennzahlen.",
    "Conversion Rate = Conversions / Clicks × 100, CPA (Cost per Acquisition) = Spend / Conversions, ROAS (Return on Ad Spend) = Revenue / Ad Spend — diese Kennzahlen zeigen, ob eine Kampagne wirtschaftlich erfolgreich ist.",
  ],
  example:
    "Eine Kampagne mit 50.000 Impressionen, 1.000 Klicks (CTR 2%) und 30 Conversions (Conversion Rate 3%) bei 500 € Spend hat einen CPA von 16,67 € und, bei einem Bestellwert von 60 €, einen ROAS von 3,6 — ein wirtschaftlich gesundes Ergebnis, ablesbar allein an den Kennzahlen.",
  visualization: {
    kind: "formula",
    data: {
      title: "ROAS live berechnen",
      formulaLabel: "ROAS = Revenue / Ad Spend",
      aLabel: "Revenue (€)",
      aDefault: 3600,
      bLabel: "Ad Spend (€)",
      bDefault: 1000,
      computeType: "ratio",
      resultLabel: "ROAS",
      resultSuffix: "x",
    },
  },
  keyTerms: [
    { term: "CTR", definition: "Clicks / Impressions × 100 — Anteil der Impressionen, die zu einem Klick führen." },
    { term: "CPC", definition: "Spend / Clicks — Kosten pro Klick." },
    { term: "CPM", definition: "Spend / Impressions × 1000 — Kosten pro 1.000 Impressionen." },
    { term: "CPA", definition: "Spend / Conversions — Kosten pro Conversion." },
    { term: "ROAS", definition: "Revenue / Ad Spend — Umsatz im Verhältnis zu Werbeausgaben." },
  ],
  mistakes: [
    "Nur auf eine einzelne Kennzahl schauen (z. B. nur CTR), ohne den gesamten Funnel zu betrachten.",
    "CPA oder ROAS ohne Berücksichtigung der Marge als alleinigen Erfolgsmaßstab nutzen.",
    "Organic und Paid Traffic in Berichten vermischen, ohne sie getrennt zu betrachten.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Wie wird die CTR berechnet?",
      type: "single",
      options: [
        { id: "a", label: "Clicks / Impressions × 100" },
        { id: "b", label: "Spend / Clicks" },
        { id: "c", label: "Revenue / Spend" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — CTR misst den Anteil der Impressionen, die zu Klicks führen.",
      explanationIncorrect: "Das ist die Formel für CPC bzw. ROAS. CTR = Clicks / Impressions × 100.",
    },
    {
      id: "q2",
      prompt: "Was zeigt ein ROAS von 4 an?",
      type: "single",
      options: [
        { id: "a", label: "4 € Umsatz je 1 € Werbeausgabe" },
        { id: "b", label: "4 % Conversion Rate" },
        { id: "c", label: "4 € Kosten pro Klick" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — ROAS = Revenue / Ad Spend, ein ROAS von 4 bedeutet 4€ Umsatz je 1€ Spend.",
      explanationIncorrect: "ROAS beschreibt das Verhältnis von Umsatz zu Werbeausgaben, nicht Conversion Rate oder CPC.",
    },
    {
      id: "q3",
      prompt: "Ein hoher ROAS bedeutet automatisch, dass eine Kampagne profitabel ist.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — ohne Berücksichtigung der Marge kann selbst ein guter ROAS unprofitabel sein.",
      explanationIncorrect: "Ein hoher ROAS ignoriert die Marge — bei niedriger Marge kann eine Kampagne trotzdem Verlust machen.",
    },
  ],
  task: {
    prompt: "Eine Kampagne hat 200 € Spend und 40 Klicks. Wie hoch ist der CPC?",
    options: [
      { id: "1", label: "5,00 €", isCorrect: true, feedback: "Richtig — CPC = 200 € / 40 Klicks = 5,00 €." },
      { id: "2", label: "0,20 €", isCorrect: false, feedback: "Das wäre Klicks/Spend, nicht CPC. CPC = Spend/Clicks." },
      { id: "3", label: "8.000 €", isCorrect: false, feedback: "Das entspricht Spend × Clicks, nicht der CPC-Formel." },
    ],
  },
  miniSimulation: {
    scenario: "Eine Kampagne zeigt: CTR 4,8% (stark), Conversion Rate 0,6% (schwach). Was ist die wahrscheinlichste Ursache?",
    baseScore: 50,
    outcomeLabel: "Erwartete Diagnosequalität",
    options: [
      { id: "a", label: "Die Anzeige funktioniert, das Problem liegt nach dem Klick (Landingpage/Angebot)", scoreDelta: 25, feedback: "Starke Diagnose — hohe CTR bei niedriger Conversion Rate deutet auf ein Problem nach dem Klick hin." },
      { id: "b", label: "Die Zielgruppe ist komplett falsch gewählt", scoreDelta: -10, feedback: "Bei falscher Zielgruppe wäre eher die CTR niedrig, nicht nur die Conversion Rate." },
      { id: "c", label: "Das Budget ist zu niedrig", scoreDelta: -15, feedback: "Budget erklärt nicht das Missverhältnis zwischen guter CTR und schwacher Conversion Rate." },
    ],
  },
  summary: [
    "CTR, CPC, CPM, CPA und ROAS sind die zentralen Kennzahlen von Paid Advertising.",
    "Jede Kennzahl beleuchtet eine andere Funnel-Stufe — gemeinsam ergeben sie ein vollständiges Bild.",
    "Ein hoher ROAS ist ohne Berücksichtigung der Marge kein vollständiger Erfolgsbeweis.",
  ],
};
