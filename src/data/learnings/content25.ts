import type { LearningContent } from "@/lib/types";

export const content25: LearningContent = {
  intro:
    "Ein Marketing-Dashboard voller Zahlen ist nutzlos, wenn du nicht weißt, welche Kennzahl gerade das eigentliche Problem zeigt.",
  explanation: [
    "Die wichtigsten Marketing-KPIs lassen sich in Kosten- (CPC, CPM, CPA, CPL, CAC), Ergebnis- (Conversion Rate, ROAS, AOV) und Werttreiber-Kennzahlen (LTV) einteilen.",
    "Jede Kennzahl beleuchtet eine andere Funnel-Stufe: CTR zeigt Anzeigenrelevanz, Conversion Rate zeigt Landingpage/Angebot-Qualität, ROAS zeigt die wirtschaftliche Gesamtwirkung.",
    "Kennzahlen sollten immer im Zusammenspiel gelesen werden, nicht isoliert: Eine gute CTR bei schlechter Conversion Rate zeigt ein anderes Problem als eine schlechte CTR.",
    "Typisches Diagnosemuster: Hohe CTR + hoher Traffic + niedrige Conversion Rate → das Problem liegt meist nach dem Klick (Landingpage oder Angebot), nicht in der Anzeige selbst.",
    "Regelmäßiges Kennzahlen-Monitoring erlaubt es, Probleme früh zu erkennen, bevor viel Budget verbrannt wird.",
  ],
  example:
    "Ein Dashboard zeigt: CTR 4,5% (weit über Benchmark), Traffic hoch, aber Conversion Rate nur 0,4% (weit unter Benchmark). Die richtige Schlussfolgerung: Die Anzeige funktioniert hervorragend — das Problem liegt wahrscheinlich in der Landingpage oder im Angebot, nicht im Targeting oder der Anzeige selbst.",
  keyTerms: [
    { term: "CAC", definition: "Customer Acquisition Cost — Kosten, um einen neuen Kunden zu gewinnen." },
    { term: "LTV", definition: "Lifetime Value — der Umsatz, den ein Kunde über die gesamte Kundenbeziehung bringt." },
    { term: "AOV", definition: "Average Order Value — der durchschnittliche Bestellwert." },
    { term: "KPI", definition: "Key Performance Indicator — eine zentrale Erfolgskennzahl." },
  ],
  mistakes: [
    "Eine einzelne Kennzahl isoliert betrachten, ohne den Zusammenhang mit anderen Funnel-Stufen zu prüfen.",
    "Bei schlechten Ergebnissen sofort das Budget erhöhen, ohne die Ursache zu diagnostizieren.",
    "Kennzahlen nur einmalig statt regelmäßig überwachen.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Ein Dashboard zeigt hohe CTR, hohen Traffic, aber niedrige Conversion Rate. Wo liegt das wahrscheinlichste Problem?",
      type: "single",
      options: [
        { id: "a", label: "In der Anzeige selbst" },
        { id: "b", label: "Wahrscheinlich in Landingpage oder Angebot, nach dem Klick" },
        { id: "c", label: "Im Targeting der Kampagne" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — die Anzeige funktioniert (hohe CTR), das Problem entsteht danach.",
      explanationIncorrect: "Eine gute CTR zeigt, dass Anzeige und Targeting funktionieren — das Problem liegt meist nach dem Klick.",
    },
    {
      id: "q2",
      prompt: "Was misst der LTV?",
      type: "single",
      options: [
        { id: "a", label: "Den Umsatz, den ein Kunde über die gesamte Kundenbeziehung bringt" },
        { id: "b", label: "Die Kosten für eine einzelne Anzeige" },
        { id: "c", label: "Die Anzahl der Klicks auf eine Kampagne" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — LTV blickt auf den gesamten Kundenwert über Zeit.",
      explanationIncorrect: "LTV misst den gesamten Kundenwert, nicht einzelne Anzeigenkosten oder Klicks.",
    },
    {
      id: "q3",
      prompt: "Kennzahlen sollten immer isoliert, unabhängig von anderen Funnel-Stufen betrachtet werden.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — erst im Zusammenspiel ergeben Kennzahlen ein vollständiges Bild.",
      explanationIncorrect: "Kennzahlen sollten im Zusammenhang betrachtet werden, um die richtige Diagnose zu stellen.",
    },
  ],
  task: {
    prompt: "Dashboard: CTR 5,2% (stark), Traffic hoch, Conversion Rate 0,3% (sehr niedrig). Was ist die wahrscheinlichste Schlussfolgerung?",
    options: [
      { id: "1", label: "Die Zielgruppe ist komplett falsch gewählt", isCorrect: false, feedback: "Bei falscher Zielgruppe wäre eher auch die CTR niedrig." },
      { id: "2", label: "Landingpage oder Angebot überzeugen die Besucher nach dem Klick nicht", isCorrect: true, feedback: "Richtig — starke CTR bei sehr niedriger Conversion Rate deutet auf ein Problem nach dem Klick hin." },
      { id: "3", label: "Das Werbebudget ist zu niedrig", isCorrect: false, feedback: "Budget erklärt nicht das Missverhältnis zwischen guter CTR und sehr niedriger Conversion Rate." },
    ],
  },
  miniSimulation: {
    scenario: "Du siehst ein Dashboard mit ROAS 1,2 (schwach) bei einer Marge von nur 15%. Was ist die wichtigste Erkenntnis?",
    baseScore: 50,
    outcomeLabel: "Erwartete Diagnosequalität",
    options: [
      { id: "a", label: "Ein ROAS über 1 bedeutet automatisch Profit — alles in Ordnung", scoreDelta: -20, feedback: "Bei niedriger Marge kann selbst ein ROAS über 1 unprofitabel sein — Unit Economics fehlen hier." },
      { id: "b", label: "Bei 15% Marge muss der ROAS deutlich höher als 1,2 sein, um profitabel zu sein", scoreDelta: 25, feedback: "Starke Erkenntnis — die Marge muss bei der ROAS-Bewertung immer mitgedacht werden." },
      { id: "c", label: "Der ROAS ist irrelevant, nur der Umsatz zählt", scoreDelta: -15, feedback: "ROAS und Marge zusammen sind entscheidend für echte Profitabilität, nicht der reine Umsatz." },
    ],
  },
  summary: [
    "Marketing-KPIs sollten im Zusammenspiel gelesen werden, nicht isoliert.",
    "Hohe CTR bei niedriger Conversion Rate deutet meist auf ein Problem nach dem Klick hin.",
    "ROAS ohne Berücksichtigung der Marge kann ein falsches Bild von Profitabilität zeichnen.",
  ],
};
