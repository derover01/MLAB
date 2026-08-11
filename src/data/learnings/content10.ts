import type { LearningContent } from "@/lib/types";

export const content10: LearningContent = {
  intro:
    "Ein Logo ist nicht die Marke. Eine Marke ist alles, was jemand fühlt und erwartet, wenn er an dein Unternehmen denkt.",
  explanation: [
    "Branding baut auf der Positionierung auf, geht aber weiter: Es umfasst Persönlichkeit, Design, Tonalität, Werte, die tatsächliche Erfahrung mit dem Unternehmen, Wiedererkennung und Vertrauen.",
    "Eine Markenpersönlichkeit macht ein Unternehmen greifbarer — ist die Marke seriös, verspielt, rebellisch, fürsorglich?",
    "Konsistenz ist entscheidend: Farben, Ton und Botschaft sollten über alle Kontaktpunkte hinweg wiedererkennbar sein.",
    "Vertrauen entsteht nicht durch ein einzelnes Element, sondern durch wiederholte, konsistente Erfahrungen über Zeit.",
    "Starke Marken erlauben höhere Preise, weil Kunden nicht nur ein Produkt, sondern ein Vertrauen und Gefühl mitkaufen.",
  ],
  example:
    "Zwei Kaffeemarken verkaufen technisch denselben Kaffee. Marke A hat kein einheitliches Design, wechselt ständig Ton und Farben. Marke B nutzt konsequent dieselbe Farbpalette, denselben warmen, persönlichen Ton in allen Kanälen und liefert dieses Gefühl auch im Laden. Marke B wirkt vertrauenswürdiger und kann mehr verlangen — nicht wegen des Kaffees, sondern wegen der Marke.",
  keyTerms: [
    { term: "Brand / Marke", definition: "Die Summe aus Wahrnehmung, Erfahrung und Vertrauen, die Menschen mit einem Unternehmen verbinden." },
    { term: "Markenpersönlichkeit", definition: "Die menschlichen Charaktereigenschaften, die einer Marke zugeschrieben werden." },
    { term: "Tonalität", definition: "Die Art, wie eine Marke kommuniziert — formell, verspielt, direkt, warmherzig etc." },
    { term: "Brand Trust", definition: "Das Vertrauen, das eine Zielgruppe einer Marke entgegenbringt." },
    { term: "Wiedererkennung", definition: "Wie leicht eine Marke anhand von Design und Ton identifiziert werden kann." },
  ],
  mistakes: [
    "Branding mit Logo-Design gleichsetzen und Ton/Erfahrung vernachlässigen.",
    "Design und Tonalität über verschiedene Kanäle hinweg inkonsistent gestalten.",
    "Eine Markenpersönlichkeit versprechen, die im tatsächlichen Kundenkontakt nicht eingelöst wird.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was ist eine Marke laut diesem Learning?",
      type: "single",
      options: [
        { id: "a", label: "Ausschließlich das Logo eines Unternehmens" },
        { id: "b", label: "Die Summe aus Wahrnehmung, Erfahrung und Vertrauen" },
        { id: "c", label: "Der offizielle Firmenname" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — Branding ist deutlich mehr als nur ein visuelles Element.",
      explanationIncorrect: "Ein Logo ist nur ein kleiner Teil. Eine Marke umfasst Wahrnehmung, Erfahrung und Vertrauen insgesamt.",
    },
    {
      id: "q2",
      prompt: "Warum ist Konsistenz für Branding so wichtig?",
      type: "single",
      options: [
        { id: "a", label: "Weil Vertrauen durch wiederholte, gleichbleibende Erfahrungen entsteht" },
        { id: "b", label: "Weil es gesetzlich vorgeschrieben ist" },
        { id: "c", label: "Weil Kunden Abwechslung grundsätzlich ablehnen" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — Konsistenz über Zeit und Kanäle baut Wiedererkennung und Vertrauen auf.",
      explanationIncorrect: "Der Kerngedanke ist: Vertrauen entsteht durch wiederholte, konsistente Erfahrungen.",
    },
    {
      id: "q3",
      prompt: "Starke Marken erlauben oft höhere Preise als vergleichbare Produkte ohne starke Marke.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["true"],
      explanationCorrect: "Richtig — Kunden zahlen für Vertrauen und Gefühl, nicht nur für das reine Produkt.",
      explanationIncorrect: "Tatsächlich erlauben starke Marken meist höhere Preise, da Vertrauen den wahrgenommenen Wert steigert.",
    },
  ],
  task: {
    prompt: "Welche Elemente gehören zum Aufbau einer starken Marke?",
    multiSelect: true,
    options: [
      { id: "1", label: "Konsistente Tonalität über alle Kanäle", isCorrect: true, feedback: "Ja — Konsistenz ist zentral für Wiedererkennung." },
      { id: "2", label: "Ein einmaliges, gutes Logo, danach keine weitere Pflege", isCorrect: false, feedback: "Ein Logo allein reicht nicht — Branding ist ein fortlaufender Prozess." },
      { id: "3", label: "Die tatsächliche Erfahrung mit dem Unternehmen", isCorrect: true, feedback: "Ja — die reale Erfahrung prägt die Markenwahrnehmung entscheidend." },
      { id: "4", label: "Eine klar definierte Markenpersönlichkeit", isCorrect: true, feedback: "Ja — das macht eine Marke greifbarer und differenzierbarer." },
    ],
  },
  miniSimulation: {
    scenario: "Du baust die Marke für ein neues Café auf. Wofür entscheidest du dich zuerst?",
    baseScore: 50,
    outcomeLabel: "Erwartete Markenwahrnehmung",
    options: [
      { id: "a", label: "Nur ein Logo entwerfen lassen, Rest später klären", scoreDelta: -10, feedback: "Ein Logo allein baut keine vollständige Markenwahrnehmung auf." },
      { id: "b", label: "Klare Werte, Tonalität und Farbwelt definieren und konsequent umsetzen", scoreDelta: 25, feedback: "Starke Wahl — das schafft die Grundlage für konsistente Wiedererkennung." },
      { id: "c", label: "Bei jedem Post Design und Ton neu erfinden", scoreDelta: -20, feedback: "Inkonsistenz verhindert Wiedererkennung und schwächt Vertrauen." },
    ],
  },
  summary: [
    "Eine Marke ist mehr als ein Logo — sie umfasst Persönlichkeit, Ton, Design, Werte und Erfahrung.",
    "Konsistenz über Zeit und Kanäle ist die Grundlage für Wiedererkennung und Vertrauen.",
    "Starke Marken ermöglichen höhere Preise, weil Kunden Vertrauen und Gefühl mitkaufen.",
  ],
};
