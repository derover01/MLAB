import type { LearningContent } from "@/lib/types";

export const content24: LearningContent = {
  intro:
    "Die Landingpage ist oft der Moment der Wahrheit: Alles, was Traffic und Anzeige aufgebaut haben, entscheidet sich hier — in Sekunden.",
  explanation: [
    "Eine Landingpage besteht typischerweise aus: Hero (erster Eindruck), Headline (Kernbotschaft), Angebot, CTA, Social Proof, Benefits (Nutzen), FAQ und einem Formular.",
    "CRO (Conversion Rate Optimization) ist der systematische Prozess, diese Elemente zu testen und zu verbessern, um mehr Besucher zu Kunden zu machen.",
    "Friction beschreibt alles, was einen Nutzer vom Abschluss abhält — zu lange Formulare, unklare Preise, fehlender Trust oder ein unklarer nächster Schritt.",
    "A/B-Tests vergleichen zwei Varianten einer Landingpage, um datenbasiert statt nach Gefühl zu entscheiden, welche besser performt.",
    "Wichtig bei A/B-Tests: Eine Entscheidung sollte nie auf Basis einer zu kleinen Sample Size (z. B. 20 Besucher) getroffen werden — Zufall kann sonst als vermeintlicher Trend erscheinen.",
  ],
  example:
    "Landingpage A hat nur eine Preisliste ohne Vertrauenselemente — Conversion Rate 0,8%. Landingpage B fügt Testimonials, eine klare Headline mit Nutzenversprechen und einen einzigen, eindeutigen CTA hinzu — Conversion Rate 3,1%, bei identischem Traffic und Angebot.",
  visualization: {
    kind: "comparison",
    data: {
      title: "Landingpage A vs. B",
      left: { label: "Landingpage A", points: ["Nur Preisliste", "Kein Social Proof", "Kein klarer CTA"] },
      right: { label: "Landingpage B", points: ["Klare Headline mit Nutzenversprechen", "Testimonials sichtbar", "Ein einziger, eindeutiger CTA"] },
    },
  },
  keyTerms: [
    { term: "CRO", definition: "Conversion Rate Optimization — das systematische Verbessern der Conversion Rate." },
    { term: "Friction", definition: "Alles, was einen Nutzer vom Abschluss einer Handlung abhält." },
    { term: "A/B-Test", definition: "Der datenbasierte Vergleich zweier Varianten, um die bessere zu identifizieren." },
    { term: "Sample Size", definition: "Die Anzahl der Beobachtungen, die nötig ist, um ein belastbares Testergebnis zu erhalten." },
  ],
  mistakes: [
    "Eine Landingpage ohne jeglichen Social Proof oder Vertrauenselemente veröffentlichen.",
    "Mehrere CTAs gleichzeitig anbieten, die den Nutzer verwirren.",
    "A/B-Test-Ergebnisse nach nur wenigen Besuchern als endgültig werten.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was beschreibt 'Friction' auf einer Landingpage?",
      type: "single",
      options: [
        { id: "a", label: "Alles, was einen Nutzer vom Abschluss abhält" },
        { id: "b", label: "Die Ladegeschwindigkeit der Seite" },
        { id: "c", label: "Die Anzahl der Besucher pro Tag" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — Friction umfasst alle Hürden auf dem Weg zum Abschluss.",
      explanationIncorrect: "Friction beschreibt Hürden zum Abschluss, nicht Ladezeit oder Besucherzahl direkt.",
    },
    {
      id: "q2",
      prompt: "Warum ist eine ausreichende Sample Size bei A/B-Tests wichtig?",
      type: "single",
      options: [
        { id: "a", label: "Weil bei zu wenigen Besuchern Zufall wie ein echter Trend aussehen kann" },
        { id: "b", label: "Weil sonst der Test technisch nicht startet" },
        { id: "c", label: "Weil größere Sample Sizes automatisch bessere Landingpages bedeuten" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — kleine Stichproben führen leicht zu Fehlschlüssen durch Zufall.",
      explanationIncorrect: "Es geht um statistische Verlässlichkeit — bei zu kleiner Stichprobe kann Zufall wie ein echter Unterschied wirken.",
    },
    {
      id: "q3",
      prompt: "Mehrere gleichzeitige CTAs erhöhen meist die Klarheit für den Nutzer.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — mehrere CTAs verwirren meist eher, als Klarheit zu schaffen.",
      explanationIncorrect: "Tatsächlich sinkt die Klarheit meist, wenn mehrere CTAs um Aufmerksamkeit konkurrieren.",
    },
  ],
  task: {
    prompt: "Ein A/B-Test zeigt nach nur 15 Besuchern pro Variante einen Unterschied. Was ist die richtige Schlussfolgerung?",
    options: [
      { id: "1", label: "Sofort die vermeintlich bessere Variante dauerhaft übernehmen", isCorrect: false, feedback: "Bei so kleiner Sample Size ist das Ergebnis statistisch nicht belastbar." },
      { id: "2", label: "Den Test mit deutlich mehr Besuchern fortsetzen, bevor eine Entscheidung getroffen wird", isCorrect: true, feedback: "Richtig — erst eine ausreichende Sample Size macht das Ergebnis verlässlich." },
      { id: "3", label: "Den Test sofort abbrechen und beide Varianten verwerfen", isCorrect: false, feedback: "Das Ergebnis ist nicht falsch, nur noch nicht ausreichend belastbar." },
    ],
  },
  miniSimulation: {
    scenario: "Deine Landingpage hat eine niedrige Conversion Rate. Welche erste Änderung testest du?",
    baseScore: 50,
    outcomeLabel: "Erwartete Verbesserung der Conversion Rate",
    options: [
      { id: "a", label: "Nur die Hintergrundfarbe ändern", scoreDelta: -5, feedback: "Geringer erwartbarer Effekt auf die Conversion Rate." },
      { id: "b", label: "Social Proof und einen klaren, einzigen CTA ergänzen", scoreDelta: 25, feedback: "Starke Wahl — adressiert typische Hauptursachen niedriger Conversion Rates." },
      { id: "c", label: "Das Formular um zusätzliche Pflichtfelder erweitern", scoreDelta: -20, feedback: "Mehr Friction im Formular senkt die Conversion Rate meist zusätzlich." },
    ],
  },
  summary: [
    "Eine Landingpage besteht aus Hero, Headline, Angebot, CTA, Social Proof, Benefits, FAQ und Formular.",
    "CRO verbessert systematisch, wie viele Besucher zu Kunden werden.",
    "A/B-Tests sollten erst nach ausreichender Sample Size final bewertet werden.",
  ],
};
