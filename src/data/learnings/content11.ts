import type { LearningContent } from "@/lib/types";

export const content11: LearningContent = {
  intro:
    "Bevor jemand kauft, stellt sich unbewusst eine Frage: 'Kann ich diesem Unternehmen vertrauen?' Social Proof beantwortet sie.",
  explanation: [
    "Menschen orientieren sich bei unsicheren Entscheidungen am Verhalten anderer — das ist die Grundlage von Social Proof.",
    "Typische Formen: Kundenbewertungen, Testimonials, Case Studies, Kundenanzahl ('Über 10.000 zufriedene Kunden'), Zertifikate, Medienerwähnungen, Influencer-Empfehlungen und User Generated Content.",
    "Je unsicherer oder teurer eine Kaufentscheidung, desto wichtiger wird Trust — bei einem Impulskauf für 5 € braucht es weniger Vertrauen als bei einer 2.000-€-Investition.",
    "Social Proof wirkt am stärksten, wenn er konkret und spezifisch ist: 'Hat mir geholfen, in 3 Monaten 20 neue Kunden zu gewinnen' überzeugt mehr als 'Tolle Erfahrung!'.",
    "Fehlender Trust ist einer der häufigsten, aber unsichtbarsten Gründe für niedrige Conversion Rates.",
  ],
  example:
    "Eine Landingpage ohne jegliche Bewertungen, Kundenlogos oder Erfahrungsberichte wirkt neutral bis unsicher — Besucher zögern. Dieselbe Seite mit fünf konkreten Kundenstimmen, einer Kundenanzahl und einem Gütesiegel wirkt sofort vertrauenswürdiger, ohne dass sich Produkt oder Preis verändert haben.",
  visualization: {
    kind: "comparison",
    data: {
      title: "Landingpage ohne vs. mit Trust-Elementen",
      left: { label: "Ohne Trust-Elemente", points: ["Keine Bewertungen sichtbar", "Keine Kundenzahl", "Wirkt unsicher bei höherem Preis"] },
      right: { label: "Mit Trust-Elementen", points: ["Konkrete Kundenstimmen", "'Über 10.000 zufriedene Kunden'", "Reduziert wahrgenommenes Risiko"] },
    },
  },
  keyTerms: [
    { term: "Social Proof", definition: "Der psychologische Effekt, dass Menschen sich am Verhalten und der Meinung anderer orientieren." },
    { term: "Testimonial", definition: "Eine konkrete Kundenaussage über die eigene Erfahrung mit einem Angebot." },
    { term: "Case Study", definition: "Eine detaillierte Fallstudie, die ein konkretes Ergebnis eines Kunden zeigt." },
    { term: "User Generated Content", definition: "Von Kunden selbst erstellter Content über ein Produkt oder eine Marke." },
  ],
  mistakes: [
    "Keine oder nur sehr allgemeine, unglaubwürdige Bewertungen zeigen ('Super Produkt!!!').",
    "Trust-Elemente erst ganz unten auf der Seite platzieren, wo sie kaum gesehen werden.",
    "Bei teuren, erklärungsbedürftigen Angeboten komplett auf Social Proof verzichten.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was beschreibt Social Proof am besten?",
      type: "single",
      options: [
        { id: "a", label: "Menschen orientieren sich bei Entscheidungen am Verhalten anderer" },
        { id: "b", label: "Ein rechtlicher Nachweis für Produktqualität" },
        { id: "c", label: "Eine Form der bezahlten Werbung" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — Social Proof nutzt das menschliche Bedürfnis, sich an anderen zu orientieren.",
      explanationIncorrect: "Social Proof ist kein rechtlicher Nachweis oder reine Werbeform, sondern ein psychologischer Effekt.",
    },
    {
      id: "q2",
      prompt: "Wann ist Vertrauen (Trust) besonders wichtig für eine Kaufentscheidung?",
      type: "single",
      options: [
        { id: "a", label: "Bei teuren oder unsicheren Entscheidungen" },
        { id: "b", label: "Nur bei kostenlosen Angeboten" },
        { id: "c", label: "Nie — Vertrauen spielt für Kaufentscheidungen keine Rolle" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — je höher Preis oder Unsicherheit, desto wichtiger wird Trust.",
      explanationIncorrect: "Vertrauen wird gerade bei teuren oder unsicheren Entscheidungen besonders wichtig.",
    },
    {
      id: "q3",
      prompt: "Konkrete, spezifische Testimonials wirken meist überzeugender als vage Aussagen.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — Konkretheit macht ein Testimonial glaubwürdiger und nachvollziehbarer.",
      explanationIncorrect: "Tatsächlich wirken konkrete, spezifische Aussagen deutlich überzeugender als vage Lobeshymnen.",
    },
  ],
  task: {
    prompt: "Welches Testimonial ist am überzeugendsten?",
    options: [
      { id: "1", label: "'Tolles Produkt, sehr empfehlenswert!'", isCorrect: false, feedback: "Zu allgemein und austauschbar — wenig Glaubwürdigkeit." },
      { id: "2", label: "'Dank des Kurses habe ich in 6 Wochen meine ersten 5 zahlenden Kunden gewonnen.'", isCorrect: true, feedback: "Richtig — konkret, spezifisch und nachvollziehbar." },
      { id: "3", label: "'5 Sterne'", isCorrect: false, feedback: "Eine reine Sternebewertung ohne Kontext überzeugt weniger als eine konkrete Aussage." },
    ],
  },
  miniSimulation: {
    scenario: "Deine Landingpage hat aktuell keine Trust-Elemente und eine niedrige Conversion Rate. Was ergänzt du zuerst?",
    baseScore: 50,
    outcomeLabel: "Erwartete Vertrauenswirkung",
    options: [
      { id: "a", label: "Nichts, nur den Preis senken", scoreDelta: -10, feedback: "Preis ist selten die Hauptursache für fehlendes Vertrauen." },
      { id: "b", label: "3 konkrete Kundenstimmen mit Ergebnis ergänzen", scoreDelta: 25, feedback: "Starke Wahl — konkrete Ergebnisse schaffen glaubwürdiges Vertrauen." },
      { id: "c", label: "Ein generisches Stockfoto von 'zufriedenen Menschen' einfügen", scoreDelta: 0, feedback: "Wirkt kaum vertrauensbildend, da nicht spezifisch und leicht als Stockfoto erkennbar." },
    ],
  },
  summary: [
    "Social Proof nutzt die menschliche Tendenz, sich am Verhalten anderer zu orientieren.",
    "Je teurer oder unsicherer eine Entscheidung, desto wichtiger wird Vertrauen.",
    "Konkrete, spezifische Testimonials wirken deutlich überzeugender als allgemeine Aussagen.",
  ],
};
