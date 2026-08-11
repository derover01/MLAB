import type { Challenge } from "@/lib/types";

export const socialMediaStagnantChallenge: Challenge = {
  id: "social-media-stagnant",
  title: "Social Media wächst nicht",
  difficulty: "beginner",
  scenario:
    "Ein Unternehmens-Account postet seit Monaten, aber Follower-Zahl und Engagement bewegen sich kaum. Analysiere die Content-Daten.",
  data: [
    { label: "Follower-Wachstum / Monat", value: "+5" },
    { label: "Postings / Woche", value: "1" },
    { label: "Ø Engagement Rate", value: "0,4 %" },
    { label: "Ø Branchenbenchmark", value: "2 - 4 %" },
  ],
  diagnosisQuestion: "Was ist am wahrscheinlichsten die Hauptursache für das Stagnieren?",
  diagnosisOptions: [
    { id: "frequency", label: "Zu seltene Postings und fehlende erkennbare Content-Strategie", isCorrect: true },
    { id: "audience-too-small", label: "Der Zielmarkt ist grundsätzlich zu klein", isCorrect: false },
    { id: "platform-dead", label: "Die Plattform funktioniert generell nicht mehr für Unternehmen", isCorrect: false },
    { id: "price-too-high", label: "Die Preise des Unternehmens sind zu hoch", isCorrect: false },
  ],
  diagnosisExplanation:
    "Nur ein Posting pro Woche ohne erkennbare Content Pillars erzeugt selten Momentum — Algorithmen und Follower belohnen Konsistenz und klare Wiedererkennbarkeit. Die niedrige Engagement Rate (0,4 % gegenüber 2-4 % Benchmark) deutet zusätzlich auf fehlende inhaltliche Relevanz hin, nicht auf ein grundsätzliches Marktproblem oder zu hohe Preise.",
  hint1: "Wie oft wird gepostet, und lässt sich erkennen, worüber der Account eigentlich regelmäßig spricht?",
  hint2: "Sowohl Frequenz als auch inhaltliche Konsistenz (Content Pillars) beeinflussen Wachstum und Engagement stark.",
  decisionQuestion: "Was würdest du als Erstes ändern?",
  decisionOptions: [
    { id: "paid-instead", label: "Statt organischem Content nur noch bezahlte Anzeigen schalten", score: 30, feedback: "Kann helfen, löst aber nicht das grundsätzliche Problem der fehlenden Content-Strategie." },
    { id: "pillars-frequency", label: "Klare Content Pillars definieren und Postfrequenz deutlich erhöhen", score: 95, feedback: "Genau der richtige Ansatz — mehr Konsistenz und klare Struktur adressieren direkt die Ursache." },
    { id: "delete-restart", label: "Den Account löschen und komplett neu starten", score: 10, feedback: "Unnötig radikal — das Problem liegt an Strategie und Frequenz, nicht am Account selbst." },
    { id: "hashtags-only", label: "Nur die verwendeten Hashtags ändern", score: 25, feedback: "Ein kleiner Hebel, der das strukturelle Frequenz- und Strategieproblem nicht löst." },
  ],
};
