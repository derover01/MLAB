import type { LearningContent } from "@/lib/types";

export const content1: LearningContent = {
  intro:
    "Die meisten Menschen denken bei 'Marketing' zuerst an Werbung. Aber Werbung ist nur ein kleiner, sichtbarer Teil von etwas viel Größerem.",
  explanation: [
    "Marketing bedeutet, den Markt und die Kunden so gut zu verstehen, dass sich ein Angebot fast von selbst verkauft.",
    "Dazu gehören: den Markt verstehen, Kundenbedürfnisse erkennen, ein passendes Angebot entwickeln, eine klare Positionierung finden, die richtige Kommunikation wählen und Kunden über Distributionskanäle erreichen.",
    "Werbung (Advertising) ist nur die bezahlte Kommunikation eines Angebots — ein Werkzeug innerhalb des Marketings, nicht das Ganze.",
    "Vertrieb (Sales) übernimmt den direkten Abschluss, oft im persönlichen Kontakt. Marketing bereitet diesen Abschluss vor, indem es Nachfrage und Vertrauen aufbaut.",
    "Branding ist der langfristige Teil von Marketing: wie eine Marke wahrgenommen wird, unabhängig von einzelnen Kampagnen.",
  ],
  example:
    "Zwei Cafés verkaufen exakt denselben Kaffee. Café A schreibt nur 'Kaffee 3 €' auf ein Schild. Café B investiert in ein hochwertiges Interior, eine klare Markenidentität, aktive Social-Media-Präsenz, besondere Verpackung und eine Geschichte hinter der Marke. Beide verkaufen dasselbe Produkt — aber Café B kann einen höheren Preis verlangen, weil Marketing den wahrgenommenen Wert erhöht hat.",
  visualization: {
    kind: "comparison",
    data: {
      title: "Gleiches Produkt, unterschiedlicher wahrgenommener Wert",
      left: { label: "Café A", price: "3,00 €", points: ["Kein Branding", "Keine Community", "Nur Produkt"] },
      right: { label: "Café B", price: "4,80 €", points: ["Starke Marke", "Social Media Community", "Story & Erlebnis"] },
    },
  },
  keyTerms: [
    { term: "Marketing", definition: "Der gesamte Prozess, einen Markt zu verstehen und Kunden zu gewinnen und zu halten." },
    { term: "Werbung", definition: "Bezahlte Kommunikation, um ein Angebot bekannt zu machen — ein Teilbereich des Marketings." },
    { term: "Vertrieb", definition: "Der Prozess, aus Interesse einen tatsächlichen Kaufabschluss zu machen." },
    { term: "Branding", definition: "Der langfristige Aufbau von Wahrnehmung, Vertrauen und Wiedererkennung einer Marke." },
    { term: "Wahrgenommener Wert", definition: "Der Wert, den ein Kunde einem Angebot subjektiv zuschreibt — unabhängig vom reinen Herstellungspreis." },
  ],
  mistakes: [
    "Marketing mit Werbung gleichsetzen und nur an Anzeigen denken.",
    "Ein gutes Produkt für ausreichend halten, ohne Positionierung oder Kommunikation.",
    "Kurzfristige Kampagnen fahren, ohne an langfristiges Branding zu denken.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was beschreibt Marketing am treffendsten?",
      type: "single",
      options: [
        { id: "a", label: "Nur bezahlte Werbeanzeigen schalten" },
        { id: "b", label: "Markt und Kunden verstehen, um Nachfrage zu schaffen und zu bedienen" },
        { id: "c", label: "Ausschließlich das Design eines Logos" },
        { id: "d", label: "Den direkten Verkaufsabschluss am Telefon" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — Marketing ist der gesamte Prozess von Marktverständnis bis Kundenbindung, nicht nur ein einzelnes Werkzeug.",
      explanationIncorrect: "Nicht ganz. Werbung, Logo-Design und Vertrieb sind jeweils nur Teile von Marketing, nicht das Ganze.",
    },
    {
      id: "q2",
      prompt: "Café A und Café B verkaufen denselben Kaffee, aber Café B kann mehr verlangen. Warum?",
      type: "single",
      options: [
        { id: "a", label: "Café B hat einen besseren Kaffee-Lieferanten" },
        { id: "b", label: "Marketing hat den wahrgenommenen Wert erhöht" },
        { id: "c", label: "Café B hat weniger Konkurrenz" },
        { id: "d", label: "Zufall" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Richtig. Gleiches Produkt, aber Branding, Erlebnis und Community erhöhen den wahrgenommenen Wert.",
      explanationIncorrect: "Der Kaffee ist identisch — der Unterschied liegt im wahrgenommenen Wert, den Marketing erzeugt.",
    },
    {
      id: "q3",
      prompt: "Welche Aussage ist korrekt?",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig erkannt — Werbung ist ein Teilbereich von Marketing, nicht umgekehrt.",
      explanationIncorrect: "Marketing ist der Oberbegriff. Werbung ist ein Werkzeug innerhalb des Marketings, nicht andersherum.",
    },
  ],
  task: {
    prompt: "Welche dieser Aktivitäten gehört zu Marketing (nicht nur zu Werbung oder Vertrieb)?",
    multiSelect: true,
    options: [
      { id: "1", label: "Eine Zielgruppenanalyse durchführen", isCorrect: true, feedback: "Ja — Marktverständnis ist ein Kernbestandteil von Marketing." },
      { id: "2", label: "Eine Google-Ads-Kampagne schalten", isCorrect: false, feedback: "Das ist Werbung — ein Werkzeug innerhalb des Marketings, aber nicht Marketing als Ganzes." },
      { id: "3", label: "Die Positionierung einer Marke festlegen", isCorrect: true, feedback: "Ja — Positionierung ist zentraler Bestandteil von Marketing." },
      { id: "4", label: "Einen Kaufvertrag unterschreiben lassen", isCorrect: false, feedback: "Das ist der Vertriebsabschluss, kein Marketing." },
    ],
  },
  miniSimulation: {
    scenario: "Ein neues Café eröffnet. Welche erste Priorität würdest du setzen?",
    baseScore: 50,
    outcomeLabel: "Erwarteter wahrgenommener Wert",
    options: [
      { id: "a", label: "Sofort Rabattaktion starten", scoreDelta: -10, feedback: "Rabatte senken kurzfristig den Preis, aber nicht den wahrgenommenen Wert — langfristig eher schädlich." },
      { id: "b", label: "Klare Markenidentität & Story entwickeln", scoreDelta: 25, feedback: "Starke Wahl — das erhöht den wahrgenommenen Wert nachhaltig, wie bei Café B." },
      { id: "c", label: "Nur auf den Kaffeepreis fokussieren", scoreDelta: -5, feedback: "Reine Preisfokussierung führt in einen Wettbewerb um den niedrigsten Preis." },
    ],
  },
  summary: [
    "Marketing ist mehr als Werbung — es umfasst Marktverständnis, Angebot, Positionierung, Kommunikation und Kundenbindung.",
    "Werbung, Vertrieb und Branding sind jeweils Teilbereiche von Marketing.",
    "Marketing kann den wahrgenommenen Wert eines identischen Produkts massiv verändern.",
  ],
};
