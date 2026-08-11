import type { Challenge } from "@/lib/types";

export const budgetBurningChallenge: Challenge = {
  id: "budget-burning",
  title: "Werbebudget verbrennt",
  difficulty: "intermediate",
  scenario:
    "Eine laufende Kampagne verbraucht kontinuierlich Budget, aber der Umsatz bleibt dahinter zurück. Analysiere die Situation und verteile das Budget neu.",
  data: [
    { label: "Spend", value: "5.000 €" },
    { label: "Revenue", value: "4.000 €" },
    { label: "ROAS", value: "0,8" },
    { label: "Ø Branchenbenchmark ROAS", value: "2 - 4" },
  ],
  diagnosisQuestion: "Was ist am wahrscheinlichsten das Hauptproblem?",
  diagnosisOptions: [
    { id: "offer", label: "Das Angebot ist grundsätzlich zu schwach für den Markt", isCorrect: false },
    { id: "no-reallocation", label: "Budget wird unverändert in unterschiedlich performende Kampagnen gesteckt, ohne umzuschichten", isCorrect: true },
    { id: "market-saturated", label: "Der Markt ist komplett gesättigt", isCorrect: false },
    { id: "too-little-traffic", label: "Es gibt schlicht zu wenig Traffic", isCorrect: false },
  ],
  diagnosisExplanation:
    "Ein ROAS von 0,8 bei einem Branchenbenchmark von 2-4 zeigt ein strukturelles Problem: Wahrscheinlich laufen manche Kampagnen oder Kanäle profitabel, andere deutlich im Minus — und das Budget wird trotzdem unverändert weiterverteilt, statt es zu den stärkeren Kampagnen umzuschichten. Das ist der typische Fall von 'Budget verbrennt', nicht zwangsläufig ein grundsätzliches Marktproblem.",
  hint1: "Ein ROAS unter 1 bedeutet: Insgesamt kommt weniger Umsatz zurück, als investiert wurde. Aber bedeutet das, dass ALLE Kampagnen schlecht laufen?",
  hint2: "Meist performen einzelne Kampagnen oder Kanäle sehr unterschiedlich. Das Problem liegt oft darin, das Budget nicht entsprechend anzupassen.",
  decisionQuestion: "Was würdest du als Erstes tun, um die Situation zu verbessern?",
  decisionOptions: [
    { id: "increase-budget", label: "Das Gesamtbudget einfach erhöhen", score: 10, feedback: "Mehr Budget auf dieselbe unveränderte Verteilung verschärft das Problem eher." },
    { id: "reallocate", label: "Budget von schwach performenden zu stark performenden Kampagnen umschichten", score: 95, feedback: "Genau der richtige Ansatz — das adressiert direkt die Ursache des schlechten Gesamt-ROAS." },
    { id: "stop-everything", label: "Alle Kampagnen sofort und ohne Analyse stoppen", score: 35, feedback: "Voreilig — auch profitable Kampagnen würden hier ohne Grund gestoppt." },
    { id: "wait", label: "Nichts ändern und abwarten", score: 15, feedback: "Passives Abwarten löst das strukturelle Problem nicht und verbrennt weiter Budget." },
  ],
};
