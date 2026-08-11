import type { LearningContent } from "@/lib/types";

export const content21: LearningContent = {
  intro:
    "Google Ads ist einzigartig unter den Werbekanälen: Du erreichst Menschen genau in dem Moment, in dem sie aktiv nach einer Lösung suchen.",
  explanation: [
    "Search Intent beschreibt die Absicht hinter einer Suchanfrage — informational (Information suchen), navigational (eine bestimmte Seite finden) oder transactional (kaufbereit suchen).",
    "Keywords können in unterschiedlichen Match Types gebucht werden: Broad Match (breite Übereinstimmung, hohe Reichweite, weniger Präzision), Phrase Match (mittlere Präzision) und Exact Match (genaue Übereinstimmung, höchste Präzision).",
    "Negative Keywords schließen irrelevante Suchanfragen aus — z. B. schließt 'gebraucht' als negatives Keyword Suchende nach Neuwagen aus, wenn nur Gebrauchtwagen verkauft werden.",
    "Der Quality Score bewertet die Relevanz von Keyword, Anzeige und Landingpage zueinander — ein höherer Quality Score senkt effektiv den CPC.",
    "Das Bidding-System (Gebotsstrategie) bestimmt, wie viel für einen Klick geboten wird — von manuellen Geboten bis zu automatisierten, zielbasierten Strategien.",
  ],
  example:
    "Ein Nutzer sucht 'Gebrauchtwagen Hamburg kaufen' — klarer transactional Search Intent mit hoher Kaufabsicht. Ein Autohaus, das mit einer passenden Anzeige und einer relevanten Landingpage antwortet, hat gute Chancen auf einen niedrigen CPC (hoher Quality Score) und eine hohe Conversion Rate, weil Suchintention und Angebot exakt zusammenpassen.",
  keyTerms: [
    { term: "Search Intent", definition: "Die Absicht hinter einer Suchanfrage: informational, navigational oder transactional." },
    { term: "Broad Match", definition: "Ein Keyword-Match-Type mit breiter, aber weniger präziser Übereinstimmung." },
    { term: "Exact Match", definition: "Ein Keyword-Match-Type mit sehr genauer Übereinstimmung zur Suchanfrage." },
    { term: "Negative Keyword", definition: "Ein Begriff, der von der Anzeigenausspielung explizit ausgeschlossen wird." },
    { term: "Quality Score", definition: "Googles Bewertung der Relevanz von Keyword, Anzeige und Landingpage." },
  ],
  mistakes: [
    "Nur Broad Match nutzen, ohne Negative Keywords zu pflegen — führt zu irrelevantem Traffic.",
    "Eine generische Landingpage für alle Keywords verwenden, statt Relevanz zum Suchbegriff herzustellen.",
    "Den Quality Score ignorieren, obwohl er die effektiven Kosten pro Klick stark beeinflusst.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was beschreibt 'transactional Search Intent'?",
      type: "single",
      options: [
        { id: "a", label: "Der Nutzer sucht mit klarer Kaufabsicht" },
        { id: "b", label: "Der Nutzer sucht nur allgemeine Informationen" },
        { id: "c", label: "Der Nutzer sucht eine bestimmte Marken-Website" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — transactional Intent zeigt hohe, unmittelbare Kaufbereitschaft.",
      explanationIncorrect: "Transactional Intent bezeichnet konkrete Kaufabsicht, nicht reine Information oder Navigation.",
    },
    {
      id: "q2",
      prompt: "Wofür werden Negative Keywords genutzt?",
      type: "single",
      options: [
        { id: "a", label: "Um irrelevante Suchanfragen von der Anzeigenausspielung auszuschließen" },
        { id: "b", label: "Um den Preis pro Klick künstlich zu erhöhen" },
        { id: "c", label: "Um Anzeigen komplett zu deaktivieren" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — Negative Keywords verhindern Ausspielung bei irrelevanten Anfragen.",
      explanationIncorrect: "Negative Keywords schließen irrelevante Suchanfragen aus, sie beeinflussen nicht direkt den Preis oder deaktivieren Anzeigen komplett.",
    },
    {
      id: "q3",
      prompt: "Ein höherer Quality Score kann den effektiven CPC senken.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — Google belohnt höhere Relevanz mit günstigeren effektiven Kosten.",
      explanationIncorrect: "Tatsächlich senkt ein höherer Quality Score meist den effektiven CPC.",
    },
  ],
  task: {
    prompt: "Ein Autohaus verkauft ausschließlich Gebrauchtwagen. Welches Negative Keyword ist sinnvoll?",
    options: [
      { id: "1", label: "'Neuwagen'", isCorrect: true, feedback: "Richtig — schließt Suchende nach Neuwagen aus, die nicht zur Zielgruppe passen." },
      { id: "2", label: "'Gebrauchtwagen'", isCorrect: false, feedback: "Das ist das eigentliche Zielkeyword, kein sinnvolles Negative Keyword." },
      { id: "3", label: "'Hamburg'", isCorrect: false, feedback: "Der Standort ist meist relevant, kein Ausschlusskriterium." },
    ],
  },
  miniSimulation: {
    scenario: "Du schaltest deine erste Google-Ads-Kampagne für ein Autohaus. Welche Keyword-Strategie wählst du?",
    baseScore: 50,
    outcomeLabel: "Erwartete Trafficqualität",
    options: [
      { id: "a", label: "Nur Broad Match ohne Negative Keywords", scoreDelta: -20, feedback: "Hohes Risiko für irrelevanten Traffic ohne Negative Keywords." },
      { id: "b", label: "Phrase/Exact Match mit gepflegten Negative Keywords", scoreDelta: 25, feedback: "Starke Wahl — präziserer, relevanterer Traffic bei kontrollierten Kosten." },
      { id: "c", label: "Zufällige Keywords ohne Bezug zum Angebot", scoreDelta: -25, feedback: "Ohne Bezug zum Angebot verschwendet dies das Budget nahezu vollständig." },
    ],
  },
  summary: [
    "Search Intent zeigt die Absicht hinter einer Suche — transactional Intent ist für Marketing besonders wertvoll.",
    "Keyword Match Types und Negative Keywords steuern, wie präzise eine Kampagne Traffic gewinnt.",
    "Der Quality Score belohnt hohe Relevanz zwischen Keyword, Anzeige und Landingpage mit niedrigeren Kosten.",
  ],
};
