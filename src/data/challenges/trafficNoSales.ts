import type { Challenge } from "@/lib/types";

export const trafficNoSalesChallenge: Challenge = {
  id: "traffic-no-sales",
  title: "Traffic, aber keine Sales",
  difficulty: "beginner",
  scenario:
    "Ein Online-Shop bekommt viel Besucherverkehr über eine laufende Kampagne, aber kaum jemand kauft. Analysiere die Daten und finde die wahrscheinlichste Ursache.",
  data: [
    { label: "Besucher", value: "10.000" },
    { label: "Käufe", value: "50" },
    { label: "Conversion Rate", value: "0,5 %" },
    { label: "Ø Branchenbenchmark", value: "2 - 4 %" },
  ],
  diagnosisQuestion: "Was ist am wahrscheinlichsten die Hauptursache für die niedrige Conversion Rate?",
  diagnosisOptions: [
    { id: "targeting", label: "Die Zielgruppe wird falsch angesprochen (Targeting-Problem)", isCorrect: false },
    { id: "landingpage-offer", label: "Landingpage oder Angebot überzeugen die Besucher nach dem Klick nicht", isCorrect: true },
    { id: "pricing", label: "Der Preis ist grundsätzlich zu hoch für den Markt", isCorrect: false },
    { id: "channel", label: "Der Werbekanal erreicht generell die falschen Personen", isCorrect: false },
  ],
  diagnosisExplanation:
    "Bei hohem Traffic-Volumen, aber sehr niedriger Conversion Rate (0,5 % gegenüber einem Branchenbenchmark von 2-4 %), liegt das Problem meist nicht im Traffic selbst, sondern in dem, was nach dem Klick passiert: unklare Landingpage, schwaches Angebot oder fehlender Trust. Targeting- oder Preisprobleme würden sich eher in niedrigerem Traffic-Volumen oder anderen Symptomen zeigen.",
  hint1: "Vergleiche die Menge an Traffic mit der Anzahl der Käufe. Ist das Problem eher die Menge oder das, was mit dem Traffic passiert?",
  hint2: "10.000 Besucher sind ein gesundes Volumen. Das Problem entsteht wahrscheinlich erst, nachdem jemand bereits auf der Seite ist.",
  decisionQuestion: "Was würdest du als Erstes tun, um die Conversion Rate zu verbessern?",
  decisionOptions: [
    { id: "more-budget", label: "Mehr Budget in dieselbe Kampagne stecken", score: 15, feedback: "Mehr Traffic auf eine schwache Landingpage zu schicken verschärft nur das Problem — die Grundursache bleibt bestehen." },
    { id: "new-audience", label: "Komplett neue Zielgruppe testen", score: 40, feedback: "Kann helfen, ist hier aber nicht der wahrscheinlichste Hebel — das Kernproblem liegt nach dem Klick, nicht in der Zielgruppe." },
    { id: "fix-landingpage", label: "Landingpage überarbeiten: klarer Nutzen, Social Proof, ein eindeutiger CTA", score: 95, feedback: "Genau der richtige Hebel — das adressiert direkt die wahrscheinlichste Ursache für die niedrige Conversion Rate." },
    { id: "lower-price", label: "Sofort den Preis senken", score: 35, feedback: "Kann kurzfristig helfen, löst aber nicht das strukturelle Problem der Landingpage und schmälert die Marge." },
  ],
};
