import type { Challenge } from "@/lib/types";

export const leadsNoCustomersChallenge: Challenge = {
  id: "leads-no-customers",
  title: "Viele Leads – keine Kunden",
  difficulty: "advanced",
  scenario:
    "Eine Kampagne generiert viele Leads, aber fast niemand wird tatsächlich Kunde. Diagnostiziere die Lead-Qualität und den Sales-Funnel.",
  data: [
    { label: "Leads", value: "300" },
    { label: "Neue Kunden", value: "3" },
    { label: "Lead-to-Customer Rate", value: "1 %" },
    { label: "Ø Branchenbenchmark", value: "15 - 25 %" },
  ],
  diagnosisQuestion: "Was ist am wahrscheinlichsten die Hauptursache für die niedrige Lead-to-Customer Rate?",
  diagnosisOptions: [
    { id: "unqualified-leads", label: "Das Angebot zieht viele unqualifizierte Leads an, die eigentlich nicht zur Zielgruppe passen", isCorrect: true },
    { id: "too-little-traffic", label: "Es gibt zu wenig Traffic auf der Landingpage", isCorrect: false },
    { id: "design-unattractive", label: "Das Design der Landingpage ist unattraktiv", isCorrect: false },
    { id: "price-too-low", label: "Der Preis ist zu niedrig angesetzt", isCorrect: false },
  ],
  diagnosisExplanation:
    "300 Leads bei nur 3 Kunden (1 % statt der üblichen 15-25 %) deutet stark darauf hin, dass viele dieser Leads gar nicht wirklich zur Zielgruppe passen — oft, weil ein zu breites oder zu verlockendes Lead-Magnet-Angebot auch Menschen anzieht, die nie kaufen werden. Das ist ein klassisches Qualitäts-, kein Mengenproblem.",
  hint1: "Die Anzahl der Leads ist hoch — deutet das eher auf ein Traffic-Problem oder auf ein Problem mit der Qualität dieser Leads hin?",
  hint2: "Frage dich: Wurde der Lead-Magnet so attraktiv gestaltet, dass auch Menschen reagieren, die nie eine Kaufabsicht hatten?",
  decisionQuestion: "Was würdest du als Erstes tun, um die Situation zu verbessern?",
  decisionOptions: [
    { id: "more-leads", label: "Noch mehr Leads generieren, unabhängig von der Qualität", score: 10, feedback: "Mehr unqualifizierte Leads verschärfen das eigentliche Problem eher." },
    { id: "qualify-better", label: "Lead-Magnet und Formular gezielter gestalten, um besser vorzuqualifizieren", score: 95, feedback: "Genau der richtige Ansatz — das adressiert direkt das Qualitätsproblem der Leads." },
    { id: "more-calls", label: "Den Vertrieb einfach mehr Leads anrufen lassen", score: 40, feedback: "Kann kurzfristig etwas helfen, löst aber nicht die strukturelle Ursache der schlechten Lead-Qualität." },
    { id: "lower-price", label: "Den Preis senken, um mehr Abschlüsse zu erzielen", score: 20, feedback: "Löst nicht das Grundproblem unqualifizierter Leads und schmälert zusätzlich die Marge." },
  ],
};
