import type { LearningContent } from "@/lib/types";

export const content27: LearningContent = {
  intro:
    "Du hast jeden Baustein einzeln gelernt. Jetzt kommt der entscheidende Schritt: alles zu einer kohärenten Strategie zusammenzuführen.",
  explanation: [
    "Eine vollständige Marketingstrategie verbindet alle bisherigen Bausteine: Ziel, Zielgruppe, Persona, Positionierung, USP, Angebot, Brand, Kanäle, Content, Ads, Funnel, Landingpage, KPIs und Budget.",
    "Der entscheidende Erfolgsfaktor ist nicht ein einzelner brillanter Baustein, sondern die Kohärenz zwischen allen Elementen — Zielgruppe, Positionierung, Kanalwahl und Angebot müssen zueinander passen.",
    "Eine Strategie beginnt immer mit einem klaren, messbaren Ziel — ohne Ziel lässt sich später auch kein Erfolg bewerten.",
    "Die beste Positionierung nützt wenig, wenn die gewählten Kanäle nicht zur Zielgruppe passen, oder das Angebot nicht zur Positionierung.",
    "Eine gute Strategie wird nach der Umsetzung anhand von KPIs überprüft und iterativ angepasst — Strategie ist ein Kreislauf, kein einmaliges Dokument.",
  ],
  example:
    "Ein Unternehmen positioniert sich als 'Premium-Anbieter für Berufstätige mit wenig Zeit', wählt aber TikTok mit reinen Rabatt-Anzeigen als Hauptkanal — ein Widerspruch: Die Zielgruppe und der Kanal-Ton passen nicht zur Premium-Positionierung. Eine kohärente Strategie würde stattdessen Google Ads (High Intent) und eine hochwertige Landingpage mit Zeitersparnis-Botschaft in den Mittelpunkt stellen.",
  keyTerms: [
    { term: "Marketingstrategie", definition: "Das kohärente Zusammenspiel aller Marketingbausteine zur Erreichung eines definierten Ziels." },
    { term: "Kohärenz", definition: "Wie gut Zielgruppe, Positionierung, Angebot, Kanäle und Kommunikation zueinander passen." },
    { term: "Strategie-Kreislauf", definition: "Der fortlaufende Prozess aus Planen, Umsetzen, Messen und Anpassen einer Strategie." },
  ],
  mistakes: [
    "Einzelne Bausteine (z. B. Ads) isoliert optimieren, ohne die Gesamtstrategie zu betrachten.",
    "Eine Positionierung wählen, die nicht zu den gewählten Kanälen oder zum Angebot passt.",
    "Eine Strategie einmalig festlegen und nie anhand von Ergebnissen überprüfen oder anpassen.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Was ist der wichtigste Erfolgsfaktor einer vollständigen Marketingstrategie?",
      type: "single",
      options: [
        { id: "a", label: "Ein einzelner brillanter Baustein, z. B. sehr gute Ads" },
        { id: "b", label: "Die Kohärenz zwischen allen Bausteinen" },
        { id: "c", label: "Ein möglichst hohes Budget" },
      ],
      correctOptionIds: ["b"],
      explanationCorrect: "Genau — erst das Zusammenspiel aller Elemente macht eine Strategie stark.",
      explanationIncorrect: "Ein einzelner starker Baustein reicht nicht — entscheidend ist, wie gut alle Elemente zusammenpassen.",
    },
    {
      id: "q2",
      prompt: "Warum sollte eine Strategie nach der Umsetzung überprüft werden?",
      type: "single",
      options: [
        { id: "a", label: "Weil Strategie ein fortlaufender Kreislauf aus Planen, Messen und Anpassen ist" },
        { id: "b", label: "Weil eine Strategie sonst automatisch ungültig wird" },
        { id: "c", label: "Weil das gesetzlich vorgeschrieben ist" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — Strategie lebt vom kontinuierlichen Lernen aus echten Daten.",
      explanationIncorrect: "Der Grund ist der iterative Charakter von Strategie, nicht rechtliche Vorgaben.",
    },
    {
      id: "q3",
      prompt: "Positionierung, Kanalwahl und Angebot sollten unabhängig voneinander entwickelt werden.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — alle Bausteine sollten aufeinander abgestimmt sein, nicht unabhängig entwickelt werden.",
      explanationIncorrect: "Tatsächlich sollten alle Bausteine bewusst aufeinander abgestimmt werden, um kohärent zu wirken.",
    },
  ],
  task: {
    prompt: "Ein Unternehmen positioniert sich als Premium-Marke, bewirbt sich aber ausschließlich über aggressive Rabatt-Anzeigen. Was ist das Problem?",
    options: [
      { id: "1", label: "Es gibt kein Problem — jede Kombination funktioniert gleich gut", isCorrect: false, feedback: "Positionierung und Kommunikation widersprechen sich hier deutlich." },
      { id: "2", label: "Positionierung (Premium) und Kommunikation (Rabatte) widersprechen sich", isCorrect: true, feedback: "Richtig — fehlende Kohärenz zwischen Positionierung und Umsetzung schwächt die gesamte Strategie." },
      { id: "3", label: "Das Problem liegt nur am gewählten Werbekanal", isCorrect: false, feedback: "Das eigentliche Problem ist der inhaltliche Widerspruch, nicht allein die Kanalwahl." },
    ],
  },
  miniSimulation: {
    scenario: "Du entwickelst die Gesamtstrategie für ein neues Unternehmen. Welchen Ansatz wählst du?",
    baseScore: 50,
    outcomeLabel: "Erwartete strategische Kohärenz",
    options: [
      { id: "a", label: "Jeden Baustein (Zielgruppe, Kanal, Angebot) unabhängig voneinander optimieren", scoreDelta: -15, feedback: "Ohne Abstimmung der Bausteine untereinander entsteht selten eine kohärente Strategie." },
      { id: "b", label: "Zielgruppe, Positionierung, Angebot und Kanäle bewusst aufeinander abstimmen", scoreDelta: 25, feedback: "Starke Wahl — genau das macht aus einzelnen Bausteinen eine funktionierende Strategie." },
      { id: "c", label: "Nur das größte Budget in den beliebtesten Kanal stecken, Rest ignorieren", scoreDelta: -20, feedback: "Ignoriert Zielgruppen-Passung und Kohärenz vollständig." },
    ],
  },
  summary: [
    "Eine vollständige Marketingstrategie verbindet Ziel, Zielgruppe, Positionierung, Angebot, Kanäle, Content, KPIs und Budget.",
    "Kohärenz zwischen allen Bausteinen ist wichtiger als ein einzelner brillanter Baustein.",
    "Strategie ist ein fortlaufender Kreislauf aus Planen, Umsetzen, Messen und Anpassen — kein einmaliges Dokument.",
  ],
};
