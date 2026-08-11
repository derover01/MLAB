import type { LearningContent } from "@/lib/types";

export const content26: LearningContent = {
  intro:
    "10.000 € Marketingbudget auf 7 Kanäle gleich zu verteilen fühlt sich fair an — ist aber fast immer die schlechteste Entscheidung.",
  explanation: [
    "Budget sollte nicht gleichmäßig, sondern nach Eignung verteilt werden: Welcher Kanal passt zu Zielgruppe, Produkt, Kaufabsicht (Intent), Customer Journey, Marge und gewünschter Geschwindigkeit?",
    "Kanäle mit hoher Kaufabsicht (z. B. Google Search) eignen sich gut, um bestehende Nachfrage abzuschöpfen. Kanäle mit niedriger Kaufabsicht (z. B. TikTok, Social Media) eignen sich eher, um neue Nachfrage zu erzeugen.",
    "Ein Produkt mit hoher Marge kann höhere Akquisekosten verkraften als ein Produkt mit niedriger Marge — das beeinflusst, wie aggressiv in teurere Kanäle investiert werden kann.",
    "Manche Kanäle liefern schnelle Ergebnisse (Paid Ads), andere brauchen Zeit, um zu wirken (SEO, Content) — die gewünschte Geschwindigkeit beeinflusst die Verteilung.",
    "Budgetentscheidungen sollten regelmäßig anhand echter Performance-Daten angepasst werden, nicht einmalig festgelegt und dann ignoriert werden.",
  ],
  example:
    "Ein Fitnessstudio mit begrenztem Budget verteilt zunächst gleichmäßig auf 7 Kanäle — mit mittelmäßigen Ergebnissen überall. Nach der Analyse zeigt sich: Google Ads (hohe Kaufabsicht) und lokale Partnerschaften performen deutlich besser als TikTok für diese Zielgruppe. Eine Umschichtung des Budgets auf die stärkeren Kanäle verbessert den Gesamt-ROAS deutlich.",
  keyTerms: [
    { term: "Channel Mix", definition: "Die Verteilung des Marketingbudgets auf verschiedene Kanäle." },
    { term: "Budget Allocation", definition: "Die konkrete Zuweisung von Budget zu einzelnen Kanälen oder Kampagnen." },
    { term: "Intent-basiertes Targeting", definition: "Kanäle gezielt nach der Kaufabsicht der jeweiligen Zielgruppe auswählen." },
  ],
  mistakes: [
    "Budget gleichmäßig auf alle verfügbaren Kanäle verteilen, ohne Eignung zu prüfen.",
    "Budgetentscheidungen einmalig treffen und nie anhand echter Daten anpassen.",
    "Nur auf kurzfristige Kanäle setzen und langfristige Kanäle wie SEO komplett ignorieren.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Warum ist eine gleichmäßige Budgetverteilung auf alle Kanäle meist keine gute Strategie?",
      type: "single",
      options: [
        { id: "a", label: "Weil Kanäle sich stark in Eignung, Kosten und Kaufabsicht der Zielgruppe unterscheiden" },
        { id: "b", label: "Weil gleichmäßige Verteilung gesetzlich nicht erlaubt ist" },
        { id: "c", label: "Weil es dann zu wenig Kanäle gibt" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — Kanäle unterscheiden sich stark, gleichmäßige Verteilung ignoriert das.",
      explanationIncorrect: "Der Grund liegt in den unterschiedlichen Eigenschaften der Kanäle, nicht in rechtlichen Vorgaben.",
    },
    {
      id: "q2",
      prompt: "Welcher Faktor beeinflusst, wie viel Budget ein Kanal verträgt?",
      type: "single",
      options: [
        { id: "a", label: "Die Marge des Produkts" },
        { id: "b", label: "Die Schriftart auf der Website" },
        { id: "c", label: "Das Gründungsjahr des Unternehmens" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — höhere Marge erlaubt höhere Akquisekosten pro Kunde.",
      explanationIncorrect: "Die Marge ist ein zentraler wirtschaftlicher Faktor — Schriftart und Gründungsjahr sind irrelevant für Budgetverteilung.",
    },
    {
      id: "q3",
      prompt: "Budgetverteilung sollte regelmäßig anhand echter Performance-Daten angepasst werden.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — Budget sollte dynamisch, datenbasiert angepasst werden.",
      explanationIncorrect: "Tatsächlich sollte Budget regelmäßig anhand aktueller Performance-Daten angepasst werden.",
    },
  ],
  task: {
    prompt: "Ein Kanal zeigt nach der ersten Woche einen deutlich höheren ROAS als alle anderen. Was ist die sinnvollste nächste Handlung?",
    options: [
      { id: "1", label: "Budget dieses Kanals schrittweise erhöhen und beobachten", isCorrect: true, feedback: "Richtig — datenbasierte, schrittweise Umschichtung zum stärkeren Kanal." },
      { id: "2", label: "Nichts ändern, gleichmäßige Verteilung beibehalten", isCorrect: false, feedback: "Das verschenkt das erkennbare Potenzial des stärkeren Kanals." },
      { id: "3", label: "Den starken Kanal sofort komplett stoppen", isCorrect: false, feedback: "Es ergibt keinen Sinn, den erfolgreichsten Kanal zu stoppen." },
    ],
  },
  miniSimulation: {
    scenario: "Du hast 10.000 € Budget für ein Fitnessstudio. Google Ads zeigt hohe Kaufabsicht, TikTok zeigt hohe Reichweite bei junger Zielgruppe. Wie verteilst du strategisch?",
    baseScore: 50,
    outcomeLabel: "Erwartete Budgeteffizienz",
    options: [
      { id: "a", label: "Alles gleichmäßig auf alle 7 verfügbaren Kanäle verteilen", scoreDelta: -20, feedback: "Ignoriert die unterschiedliche Eignung der Kanäle für diese Zielgruppe." },
      { id: "b", label: "Hauptteil auf Google Ads (hohe Kaufabsicht) + TikTok für Reichweite bei junger Zielgruppe", scoreDelta: 25, feedback: "Starke Wahl — kombiniert Nachfrage-Abschöpfung mit gezielter Reichweite." },
      { id: "c", label: "Alles auf einen einzigen Kanal konzentrieren", scoreDelta: -10, feedback: "Hohe Abhängigkeit von einem einzigen Kanal erhöht das Risiko erheblich." },
    ],
  },
  summary: [
    "Budget sollte nach Eignung verteilt werden — abhängig von Zielgruppe, Intent, Journey, Marge und Geschwindigkeit.",
    "Kanäle mit hoher Kaufabsicht eignen sich für Nachfrage-Abschöpfung, andere für Nachfrage-Erzeugung.",
    "Budgetverteilung sollte regelmäßig anhand echter Performance-Daten angepasst werden.",
  ],
};
