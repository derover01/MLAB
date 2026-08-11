import type { LearningContent } from "@/lib/types";

export const content8: LearningContent = {
  intro:
    "Ein gutes Produkt reicht nicht. Erst ein gut gebautes Angebot macht aus Interesse einen Kauf.",
  explanation: [
    "Ein Angebot (Offer) ist mehr als nur ein Preis — es ist die gesamte Zusammenstellung, die eine Kaufentscheidung leicht macht.",
    "Typische Bausteine eines starken Angebots: Core Product (die eigentliche Leistung), Preis, Bonus (zusätzlicher Wert), Garantie (Risiko-Reduktion), Knappheit, Dringlichkeit, Social Proof und ein klarer CTA.",
    "Knappheit und Dringlichkeit erhöhen die Handlungsbereitschaft — aber nur, wenn sie glaubwürdig sind. Künstliche Verknappung schadet dem Vertrauen langfristig.",
    "Eine Garantie senkt das wahrgenommene Risiko des Kunden und macht es leichter, 'Ja' zu sagen.",
    "Zwei identische Produkte können völlig unterschiedlich performen, wenn eines als durchdachtes Angebot verpackt ist und das andere nicht.",
  ],
  example:
    "Ein Fitnessstudio verkauft dieselbe Mitgliedschaft zweimal. Version A: 'Mitgliedschaft 39,90 €/Monat.' Version B: 'Mitgliedschaft 39,90 €/Monat — keine Anmeldegebühr, 7 Tage kostenlos testen, Geld-zurück-Garantie im ersten Monat.' Version B senkt das Risiko und erhöht die Abschlussbereitschaft erheblich, ohne den Kernpreis zu ändern.",
  keyTerms: [
    { term: "Offer / Angebot", definition: "Die vollständige Zusammenstellung aus Produkt, Preis, Bonus, Garantie und weiteren Elementen, die eine Kaufentscheidung erleichtert." },
    { term: "Bonus", definition: "Ein zusätzlicher Wert, der ein Angebot attraktiver macht, ohne den Kernpreis zu senken." },
    { term: "Garantie", definition: "Ein Versprechen, das das wahrgenommene Risiko eines Kaufs für den Kunden reduziert." },
    { term: "Knappheit", definition: "Ein begrenztes Angebot (z. B. Stückzahl), das die Entscheidung beschleunigt." },
    { term: "Dringlichkeit", definition: "Eine zeitliche Begrenzung, die eine schnellere Kaufentscheidung fördert." },
  ],
  mistakes: [
    "Nur über den Preis verkaufen, statt das Gesamtangebot zu verbessern.",
    "Künstliche Knappheit vortäuschen ('nur noch 2 Stück'), die bei genauerem Hinsehen unglaubwürdig ist.",
    "Ein starkes Produkt anbieten, aber ohne Risiko-Reduktion (Garantie) — der Kunde bleibt unsicher.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Welche Aussage über Angebote (Offers) ist korrekt?",
      type: "single",
      options: [
        { id: "a", label: "Ein Angebot besteht nur aus Produkt und Preis" },
        { id: "b", label: "Ein Angebot umfasst zusätzlich Bonus, Garantie, Knappheit und weitere Elemente" },
        { id: "c", label: "Ein Angebot ist identisch mit der Positionierung" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — ein durchdachtes Angebot besteht aus mehreren Bausteinen, nicht nur Preis.",
      explanationIncorrect: "Ein Angebot ist mehr als Produkt und Preis — Bonus, Garantie und Knappheit können den Unterschied machen.",
    },
    {
      id: "q2",
      prompt: "Warum kann eine Garantie die Conversion Rate erhöhen?",
      type: "single",
      options: [
        { id: "a", label: "Weil sie das wahrgenommene Risiko des Kunden senkt" },
        { id: "b", label: "Weil sie den Preis automatisch erhöht" },
        { id: "c", label: "Weil sie gesetzlich vorgeschrieben ist" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — weniger wahrgenommenes Risiko macht das 'Ja' leichter.",
      explanationIncorrect: "Der Effekt kommt von der Risiko-Reduktion für den Kunden, nicht von Preis oder gesetzlicher Pflicht.",
    },
    {
      id: "q3",
      prompt: "Künstliche, unglaubwürdige Knappheit schadet dem Vertrauen langfristig.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — durchschaute Fake-Knappheit untergräbt Glaubwürdigkeit und Markenvertrauen.",
      explanationIncorrect: "Tatsächlich schadet unglaubwürdige Knappheit dem Vertrauen, sobald Kunden sie durchschauen.",
    },
  ],
  task: {
    prompt: "Welche Elemente gehören zu einem starken Angebot?",
    multiSelect: true,
    options: [
      { id: "1", label: "Geld-zurück-Garantie", isCorrect: true, feedback: "Ja — senkt das wahrgenommene Risiko." },
      { id: "2", label: "Ein zufällig gewähltes Logo", isCorrect: false, feedback: "Das Logo gehört zum Branding, nicht zum Angebot selbst." },
      { id: "3", label: "Ein klarer, glaubwürdiger Bonus", isCorrect: true, feedback: "Ja — erhöht den wahrgenommenen Wert ohne Preissenkung." },
      { id: "4", label: "Ein eindeutiger Call-to-Action", isCorrect: true, feedback: "Ja — ohne klaren CTA bleibt ein gutes Angebot oft ungenutzt." },
    ],
  },
  miniSimulation: {
    scenario: "Du baust ein Angebot für ein neues Online-Coaching-Programm (497 €). Welche Ergänzung wählst du zuerst?",
    baseScore: 50,
    outcomeLabel: "Erwartete Abschlussbereitschaft",
    options: [
      { id: "a", label: "Preis um 50 € senken", scoreDelta: 0, feedback: "Reine Preissenkung verändert selten die grundsätzliche Kaufbereitschaft und schmälert die Marge." },
      { id: "b", label: "30-Tage Geld-zurück-Garantie hinzufügen", scoreDelta: 25, feedback: "Starke Wahl — reduziert das wahrgenommene Risiko deutlich, ohne den Preis zu senken." },
      { id: "c", label: "Nichts ändern, nur öfter bewerben", scoreDelta: -10, feedback: "Mehr Traffic auf ein schwaches Angebot verbessert die Conversion Rate nicht." },
    ],
  },
  summary: [
    "Ein Angebot ist mehr als Produkt und Preis — Bonus, Garantie, Knappheit und CTA gehören dazu.",
    "Garantien senken das wahrgenommene Risiko und erhöhen dadurch die Abschlussbereitschaft.",
    "Künstliche Knappheit oder Dringlichkeit schadet dem Vertrauen, sobald sie unglaubwürdig wirkt.",
  ],
};
