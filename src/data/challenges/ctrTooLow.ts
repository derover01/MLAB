import type { Challenge } from "@/lib/types";

export const ctrTooLowChallenge: Challenge = {
  id: "ctr-too-low",
  title: "CTR zu niedrig",
  difficulty: "beginner",
  scenario:
    "Eine Social-Media-Kampagne erhält viele Impressionen, aber kaum jemand klickt. Analysiere die Daten und verbessere die Anzeige.",
  data: [
    { label: "Impressionen", value: "200.000" },
    { label: "Klicks", value: "1.000" },
    { label: "CTR", value: "0,5 %" },
    { label: "Ø Branchenbenchmark", value: "1,5 - 3 %" },
  ],
  diagnosisQuestion: "Was ist am wahrscheinlichsten die Hauptursache für die niedrige CTR?",
  diagnosisOptions: [
    { id: "targeting", label: "Die Zielgruppe ist komplett falsch gewählt", isCorrect: false },
    { id: "creative", label: "Hook und Creative der Anzeige sind zu schwach, um Aufmerksamkeit zu gewinnen", isCorrect: true },
    { id: "landingpage", label: "Die Landingpage nach dem Klick ist das Problem", isCorrect: false },
    { id: "budget", label: "Das Budget ist zu niedrig", isCorrect: false },
  ],
  diagnosisExplanation:
    "Eine niedrige CTR bei hohem Impressions-Volumen zeigt vor allem eins: Die Anzeige selbst schafft es nicht, genug Aufmerksamkeit zu gewinnen. Das Problem liegt vor dem Klick — meist an einem schwachen Hook oder unattraktiven Creative, nicht an der Landingpage (die erst nach dem Klick relevant wird) oder am Budget.",
  hint1: "Vergleiche, wie oft die Anzeige gezeigt wurde (Impressionen) mit dem, was danach passiert (Klicks). Wo genau entsteht das Problem?",
  hint2: "Die Landingpage kann hier noch keine Rolle spielen — die Nutzer klicken ja gar nicht erst.",
  decisionQuestion: "Was würdest du als Erstes tun, um die CTR zu verbessern?",
  decisionOptions: [
    { id: "more-budget", label: "Mehr Budget in dieselbe Anzeige stecken", score: 15, feedback: "Mehr Impressionen für dieselbe schwache Anzeige lösen das eigentliche Problem nicht." },
    { id: "fix-creative", label: "Hook und Creative der Anzeige grundlegend überarbeiten", score: 95, feedback: "Genau der richtige Hebel — das adressiert direkt die wahrscheinlichste Ursache." },
    { id: "shrink-audience", label: "Nur die Zielgruppe leicht verkleinern", score: 45, feedback: "Kann helfen, ist aber nicht der wahrscheinlichste Haupthebel bei diesem Datenmuster." },
    { id: "fix-landingpage", label: "Die Landingpage überarbeiten", score: 20, feedback: "Die Landingpage ist hier nicht das Problem, da die meisten Nutzer gar nicht erst klicken." },
  ],
};
