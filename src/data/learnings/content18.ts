import type { LearningContent } from "@/lib/types";

export const content18: LearningContent = {
  intro:
    "Ein Video mit einer Million Views kann trotzdem null Umsatz bringen. TikTok belohnt Aufmerksamkeit — nicht automatisch Kaufabsicht.",
  explanation: [
    "TikTok-Erfolg hängt stark von Hook, Retention (wie lange Zuschauer bleiben), Watchtime (Gesamtwiedergabedauer), Rewatch (wie oft ein Video erneut angesehen wird), Comments und Shares ab.",
    "Der Algorithmus belohnt vor allem Signale, die Zuschauerbindung zeigen — nicht unbedingt Signale, die auf Kaufabsicht hindeuten.",
    "Ein viral gehendes Video kann viele Views generieren, ohne die richtige Zielgruppe zu erreichen oder ein Kaufmotiv anzusprechen.",
    "Für Marketing-Erfolg zählt nicht nur 'Wie viele haben es gesehen', sondern 'Wie relevant war es für potenzielle Käufer'.",
    "TikTok eignet sich stark für Awareness und Content-Experimente, erfordert aber gezielte CTAs und Landingpages, um Views tatsächlich in Umsatz zu verwandeln.",
  ],
  example:
    "Ein TikTok-Video eines Fitnessstudios mit einem lustigen Trend-Sound erreicht 2 Millionen Views, aber kaum jemand besucht die Website oder meldet sich an — der Trend passte nicht zur eigentlichen Zielgruppe. Ein anderes Video mit nur 50.000 Views, aber einer klaren Botschaft zum Studio-Angebot und einem CTA zur Anmeldung, bringt deutlich mehr echte Leads.",
  keyTerms: [
    { term: "Retention", definition: "Wie lange Zuschauer ein Video im Durchschnitt ansehen, bevor sie abspringen." },
    { term: "Watchtime", definition: "Die gesamte Wiedergabedauer eines Videos über alle Zuschauer hinweg." },
    { term: "Rewatch", definition: "Wie oft ein Video von denselben Zuschauern erneut angesehen wird." },
    { term: "Virality", definition: "Der Zustand, wenn ein Video sich durch Algorithmus und Teilen sehr stark verbreitet." },
  ],
  mistakes: [
    "Views als einzigen Erfolgsmaßstab betrachten, ohne auf Zielgruppen-Relevanz zu achten.",
    "Bei viralen Trends mitmachen, ohne einen Bezug zur eigenen Botschaft oder Zielgruppe herzustellen.",
    "Kein klares CTA oder keine Landingpage bereitstellen, um Aufmerksamkeit in Leads umzuwandeln.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Warum bedeuten viele Views nicht automatisch viel Umsatz?",
      type: "single",
      options: [
        { id: "a", label: "Weil Views nichts darüber aussagen, ob die richtige Zielgruppe erreicht wurde oder ein Kaufmotiv angesprochen wurde" },
        { id: "b", label: "Weil TikTok keine Käufer als Nutzer hat" },
        { id: "c", label: "Weil Views technisch nicht korrekt gezählt werden" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — Views sind ein Reichweiten-, kein Kaufabsichts-Signal.",
      explanationIncorrect: "Views zeigen Reichweite, sagen aber nichts über Zielgruppen-Passung oder Kaufabsicht aus.",
    },
    {
      id: "q2",
      prompt: "Welche Kennzahl deutet am ehesten auf starke Zuschauerbindung hin?",
      type: "single",
      options: [
        { id: "a", label: "Retention / Watchtime" },
        { id: "b", label: "Die Videolänge in Sekunden" },
        { id: "c", label: "Das Datum der Veröffentlichung" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — Retention und Watchtime zeigen, wie sehr ein Video die Zuschauer hält.",
      explanationIncorrect: "Videolänge und Veröffentlichungsdatum sagen nichts über Zuschauerbindung aus.",
    },
    {
      id: "q3",
      prompt: "TikTok eignet sich gut für Awareness, erfordert aber gezielte CTAs, um Views in Leads umzuwandeln.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — ohne CTA und Landingpage bleibt viel Reichweite ungenutzt.",
      explanationIncorrect: "Tatsächlich braucht es gezielte CTAs, um Aufmerksamkeit in echte Leads zu verwandeln.",
    },
  ],
  task: {
    prompt: "Drei TikTok-Videos stehen zur Auswahl. Welches hat das größte Marketingpotenzial für ein Autohaus?",
    options: [
      { id: "1", label: "Ein Trend-Tanzvideo ohne Bezug zu Autos, 3 Mio. Views", isCorrect: false, feedback: "Hohe Reichweite, aber ohne jeden Bezug zur Zielgruppe oder Botschaft." },
      { id: "2", label: "Ein Video mit Kaufberatungstipps + CTA zur Probefahrt, 80.000 Views", isCorrect: true, feedback: "Richtig — relevanter Inhalt mit klarem CTA schlägt reine Reichweite." },
      { id: "3", label: "Ein zufälliges Meme ohne Unternehmensbezug, 1 Mio. Views", isCorrect: false, feedback: "Kein erkennbarer Bezug zum Unternehmen oder zur Zielgruppe." },
    ],
  },
  miniSimulation: {
    scenario: "Dein TikTok-Video für ein Fitnessstudio geht viral (2 Mio. Views), aber die Anmeldungen bleiben aus. Was ist die wahrscheinlichste Ursache?",
    baseScore: 50,
    outcomeLabel: "Erwartete Diagnosequalität",
    options: [
      { id: "a", label: "Das Video hatte keinen klaren Bezug zum Studio-Angebot oder CTA", scoreDelta: 25, feedback: "Starke Diagnose — Viralität ohne Botschaft und CTA führt selten zu Leads." },
      { id: "b", label: "TikTok funktioniert generell nicht für Fitnessstudios", scoreDelta: -15, feedback: "Zu pauschal — das Problem liegt meist an Inhalt/CTA, nicht an der Plattform selbst." },
      { id: "c", label: "Das Studio sollte einfach mehr Budget in denselben Content stecken", scoreDelta: -10, feedback: "Mehr Reichweite auf denselben unklaren Inhalt löst das eigentliche Problem nicht." },
    ],
  },
  summary: [
    "TikTok-Erfolg hängt von Hook, Retention, Watchtime und Rewatch ab — nicht nur von Views.",
    "Viralität bedeutet nicht automatisch, dass die richtige Zielgruppe oder ein Kaufmotiv erreicht wurde.",
    "Ohne klaren CTA und Landingpage bleibt Reichweite oft ungenutzt für echten Umsatz.",
  ],
};
