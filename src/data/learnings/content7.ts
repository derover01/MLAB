import type { LearningContent } from "@/lib/types";

export const content7: LearningContent = {
  intro:
    "Ein Feature ist, was ein Produkt hat. Ein Nutzen ist, was der Kunde davon hat. Die meisten Marketingtexte bleiben leider auf der Feature-Ebene stecken.",
  explanation: [
    "USP (Unique Selling Proposition) ist das, was ein Angebot einzigartig von der Konkurrenz unterscheidet.",
    "Value Proposition ist das Nutzenversprechen: Welchen konkreten Wert bekommt der Kunde durch dieses Angebot?",
    "Die Kette lautet: Feature → Vorteil → Nutzen. Ein Feature beschreibt eine Eigenschaft. Ein Vorteil erklärt, was diese Eigenschaft praktisch bewirkt. Ein Nutzen übersetzt das in die Konsequenz für den Kunden.",
    "Beispiel: Feature = '24h Lieferung'. Vorteil = 'Produkt kommt schnell an'. Nutzen = 'Du musst nicht tagelang warten und kannst sofort loslegen'.",
    "Kunden kaufen selten Features — sie kaufen die Lösung für ihr Problem oder den Fortschritt, den sie sich erhoffen.",
  ],
  example:
    "Ein Softwareanbieter bewirbt '256-Bit-Verschlüsselung' (Feature). Für die meisten Kunden bedeutungslos, bis daraus wird: 'Deine Kundendaten sind selbst bei einem Hackerangriff sicher, du musst dir keine Sorgen um Bußgelder machen' (Nutzen). Derselbe Fakt, aber jetzt verständlich und relevant.",
  visualization: {
    kind: "comparison",
    data: {
      title: "Feature vs. Nutzen",
      left: { label: "Nur Feature", points: ["'24h Lieferung'", "'256-Bit-Verschlüsselung'", "'500 GB Speicher'"] },
      right: { label: "In Nutzen übersetzt", points: ["Kein tagelanges Warten mehr", "Kundendaten bleiben sicher, auch bei Angriffen", "Nie wieder Speicherplatz-Sorgen"] },
    },
  },
  keyTerms: [
    { term: "USP", definition: "Unique Selling Proposition — das Alleinstellungsmerkmal eines Angebots." },
    { term: "Value Proposition", definition: "Das Versprechen, welchen Nutzen ein Kunde durch das Angebot erhält." },
    { term: "Feature", definition: "Eine objektive Eigenschaft eines Produkts oder einer Dienstleistung." },
    { term: "Vorteil", definition: "Was eine Eigenschaft praktisch bewirkt." },
    { term: "Nutzen", definition: "Die konkrete positive Konsequenz für den Kunden." },
  ],
  mistakes: [
    "Nur Features auflisten, ohne sie in Nutzen zu übersetzen.",
    "Einen USP behaupten, den auch jeder Wettbewerber für sich beanspruchen könnte.",
    "Nutzen so abstrakt formulieren, dass er nicht mehr konkret vorstellbar ist.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "'24h Lieferung' ist ein Beispiel für:",
      type: "single",
      options: [
        { id: "a", label: "Ein Feature" },
        { id: "b", label: "Einen Nutzen" },
        { id: "c", label: "Eine Positionierung" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — das ist eine objektive Eigenschaft, noch kein übersetzter Nutzen.",
      explanationIncorrect: "'24h Lieferung' beschreibt eine Eigenschaft (Feature). Der Nutzen wäre z. B. 'kein langes Warten mehr'.",
    },
    {
      id: "q2",
      prompt: "Warum reicht es meist nicht, nur Features zu kommunizieren?",
      type: "single",
      options: [
        { id: "a", label: "Weil Kunden meist die Konsequenz für sich selbst verstehen müssen, um zu handeln" },
        { id: "b", label: "Weil Features gesetzlich nicht beworben werden dürfen" },
        { id: "c", label: "Weil Features immer falsch sind" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — erst der Nutzen macht ein Feature für den Kunden relevant und handlungsrelevant.",
      explanationIncorrect: "Features sind nicht falsch, aber ohne Übersetzung in einen Nutzen bleiben sie für viele Kunden bedeutungslos.",
    },
    {
      id: "q3",
      prompt: "Ein guter USP sollte auch von jedem Wettbewerber behauptet werden können.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — ein USP muss gerade NICHT austauschbar sein, sonst ist es kein Alleinstellungsmerkmal.",
      explanationIncorrect: "Ein USP soll einzigartig sein. Wenn jeder Wettbewerber dasselbe behaupten kann, ist es kein echter USP.",
    },
  ],
  task: {
    prompt: "Übersetze das Feature '500 GB Cloud-Speicher' in den passenden Nutzen.",
    options: [
      { id: "1", label: "'Wir bieten 500 GB Speicher.'", isCorrect: false, feedback: "Das ist die Wiederholung des Features, keine Übersetzung in einen Nutzen." },
      { id: "2", label: "'Du musst dir nie wieder Gedanken über vollen Speicherplatz machen.'", isCorrect: true, feedback: "Richtig — das beschreibt die konkrete positive Konsequenz für den Kunden." },
      { id: "3", label: "'Unsere Server stehen in Deutschland.'", isCorrect: false, feedback: "Das ist ein anderes Feature, keine Nutzen-Übersetzung des Speicherplatzes." },
    ],
  },
  miniSimulation: {
    scenario: "Du schreibst eine Anzeige für eine Projektmanagement-Software mit dem Feature 'Automatische Erinnerungen'. Welche Formulierung nutzt du?",
    baseScore: 50,
    outcomeLabel: "Erwartete Verständlichkeit für den Kunden",
    options: [
      { id: "a", label: "'Unsere Software hat automatische Erinnerungen.'", scoreDelta: -10, feedback: "Reine Feature-Beschreibung, kein spürbarer Nutzen." },
      { id: "b", label: "'Verpasse nie wieder eine Deadline — ohne selbst daran denken zu müssen.'", scoreDelta: 25, feedback: "Starke Wahl — konkreter, emotional greifbarer Nutzen." },
      { id: "c", label: "'Mit KI-gestützten Push-Benachrichtigungen.'", scoreDelta: -5, feedback: "Technisches Buzzword ohne erkennbaren Nutzen für den Kunden." },
    ],
  },
  summary: [
    "USP ist das Alleinstellungsmerkmal, Value Proposition das Nutzenversprechen eines Angebots.",
    "Die Kette Feature → Vorteil → Nutzen übersetzt Eigenschaften in das, was für den Kunden zählt.",
    "Ein starker USP darf nicht von jedem Wettbewerber genauso behauptet werden können.",
  ],
};
