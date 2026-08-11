import type { LearningContent } from "@/lib/types";

export const content22: LearningContent = {
  intro:
    "Bei Meta Ads sucht niemand aktiv nach deinem Angebot — du musst Aufmerksamkeit unterbrechen. Deshalb entscheidet hier vor allem das Creative.",
  explanation: [
    "Die Struktur von Meta Ads: Eine Campaign definiert das Ziel, ein Ad Set definiert Zielgruppe und Budget, eine Ad ist die konkrete Anzeige mit Creative und Copy.",
    "Die Audience (Zielgruppe) kann über Interessen, Verhalten, demografische Merkmale oder Custom Audiences (z. B. Website-Besucher) definiert werden.",
    "Das Pixel ist ein Tracking-Code, der Website-Verhalten erfasst — Grundlage für Retargeting und Optimierung.",
    "Retargeting spricht Menschen erneut an, die bereits Interesse gezeigt haben (z. B. Website besucht, aber nicht gekauft) — oft günstiger und effektiver als Neukundengewinnung.",
    "Eine Lookalike Audience findet neue Nutzer, die bestehenden Kunden ähneln — eine Möglichkeit, profitable Zielgruppen zu skalieren.",
    "Da Meta Ads unterbrechend statt suchbasiert sind, entscheidet das Creative (Bild/Video + Copy) oft stärker über den Erfolg als bei Google Ads.",
  ],
  example:
    "Ein Fitnessstudio schaltet dieselbe Zielgruppen-Einstellung mit zwei unterschiedlichen Creatives: Ein generisches Stockfoto mit 'Werde jetzt Mitglied' erzielt eine CTR von 0,8%. Ein authentisches Video eines echten Mitglieds mit einer persönlichen Geschichte erzielt eine CTR von 2,4% — bei identischer Zielgruppe und Budget.",
  keyTerms: [
    { term: "Campaign", definition: "Die oberste Ebene einer Meta-Ads-Struktur, definiert das übergeordnete Ziel." },
    { term: "Ad Set", definition: "Definiert Zielgruppe, Budget und Platzierung innerhalb einer Kampagne." },
    { term: "Pixel", definition: "Ein Tracking-Code, der Website-Verhalten für Optimierung und Retargeting erfasst." },
    { term: "Lookalike Audience", definition: "Eine neue Zielgruppe, die bestehenden Kunden ähnelt." },
    { term: "Creative", definition: "Das visuelle und textliche Material einer Anzeige — Bild, Video und Copy." },
  ],
  mistakes: [
    "Das Creative vernachlässigen und sich nur auf Targeting-Einstellungen konzentrieren.",
    "Kein Pixel einrichten und dadurch auf Retargeting und datenbasierte Optimierung verzichten.",
    "Immer dieselbe Zielgruppe für Neukunden und bestehende Website-Besucher verwenden, statt Retargeting gezielt einzusetzen.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Warum spielt das Creative bei Meta Ads eine besonders große Rolle?",
      type: "single",
      options: [
        { id: "a", label: "Weil Nutzer nicht aktiv suchen, sondern unterbrochen werden müssen" },
        { id: "b", label: "Weil Meta Ads keine Zielgruppen-Einstellungen erlauben" },
        { id: "c", label: "Weil Creative günstiger ist als Targeting" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — ohne Suchintention muss das Creative selbst Aufmerksamkeit erzeugen.",
      explanationIncorrect: "Der Grund liegt im unterbrechenden statt suchbasierten Charakter von Meta Ads, nicht in fehlenden Einstellungen oder Kosten.",
    },
    {
      id: "q2",
      prompt: "Was ist eine Lookalike Audience?",
      type: "single",
      options: [
        { id: "a", label: "Eine neue Zielgruppe, die bestehenden Kunden ähnelt" },
        { id: "b", label: "Eine Liste von Website-Besuchern" },
        { id: "c", label: "Ein Creative-Format" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — Lookalikes nutzen die Ähnlichkeit zu bestehenden Kunden für Skalierung.",
      explanationIncorrect: "Eine Lookalike Audience basiert auf Ähnlichkeit zu bestehenden Kunden, nicht auf einer reinen Besucherliste oder einem Creative-Format.",
    },
    {
      id: "q3",
      prompt: "Retargeting ist oft günstiger und effektiver als reine Neukundengewinnung.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — bereits interessierte Nutzer konvertieren meist leichter.",
      explanationIncorrect: "Retargeting ist meist günstiger und effektiver, da bereits Interesse gezeigt wurde.",
    },
  ],
  task: {
    prompt: "Ein Nutzer hat die Website besucht, aber nichts gekauft. Welche Meta-Ads-Strategie passt am besten?",
    options: [
      { id: "1", label: "Lookalike Audience ansprechen", isCorrect: false, feedback: "Lookalikes richten sich an neue, ähnliche Nutzer — nicht an bereits bekannte Besucher." },
      { id: "2", label: "Retargeting-Kampagne für diesen Website-Besucher", isCorrect: true, feedback: "Richtig — Retargeting nutzt gezielt bereits gezeigtes Interesse." },
      { id: "3", label: "Eine komplett neue, breite Zielgruppe ansprechen", isCorrect: false, feedback: "Das verschenkt das bereits vorhandene Interesse dieses Nutzers." },
    ],
  },
  miniSimulation: {
    scenario: "Du testest zwei Creatives mit identischer Zielgruppe für ein Fitnessstudio. Welches wählst du als Favorit?",
    baseScore: 50,
    outcomeLabel: "Erwartete CTR",
    options: [
      { id: "a", label: "Generisches Stockfoto mit 'Werde jetzt Mitglied'", scoreDelta: -10, feedback: "Austauschbares Creative ohne Authentizität, meist niedrigere CTR." },
      { id: "b", label: "Authentisches Video eines echten Mitglieds mit persönlicher Geschichte", scoreDelta: 25, feedback: "Starke Wahl — Authentizität und Story performen bei Meta Ads meist deutlich besser." },
      { id: "c", label: "Reines Textbild ohne visuelle Gestaltung", scoreDelta: -15, feedback: "Wenig ansprechend im visuell geprägten Feed-Umfeld." },
    ],
  },
  summary: [
    "Meta Ads bestehen aus Campaign, Ad Set und Ad, mit Zielgruppen-Definition über Interessen, Verhalten oder Custom Audiences.",
    "Pixel-Daten ermöglichen Retargeting und Lookalike Audiences.",
    "Da Meta Ads unterbrechend statt suchbasiert wirken, ist das Creative oft der entscheidende Erfolgsfaktor.",
  ],
};
