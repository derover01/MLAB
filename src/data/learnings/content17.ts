import type { LearningContent } from "@/lib/types";

export const content17: LearningContent = {
  intro:
    "Instagram ist längst mehr als Fotos posten. Reels, Stories und Community-Interaktion entscheiden heute über Reichweite und Vertrauen.",
  explanation: [
    "Instagram bietet unterschiedliche Formate: Reels (kurze Videos mit hoher Reichweitenchance), Stories (24h-Inhalte für Nähe), Carousel-Posts (mehrere Bilder/Slides) und das Profil selbst als digitale Visitenkarte.",
    "Highlights auf dem Profil bündeln wichtige Stories dauerhaft sichtbar — z. B. FAQ, Kundenstimmen oder Angebote.",
    "Direct Messages (DMs) sind ein unterschätzter Kanal für persönliche Kundenkommunikation und Conversion.",
    "Wichtige Kennzahlen: Reach (Reichweite), Shares (Weiterleitungen), Saves (Speicherungen), Watchtime (Wiedergabedauer bei Videos), Profile Visits (Profilbesuche) und Follower Conversion (Besucher, die zu Followern werden).",
    "Saves und Shares gelten oft als stärkeres Qualitätssignal als reine Likes, da sie zeigen, dass Content wirklich wertvoll empfunden wird.",
  ],
  example:
    "Ein Reel mit einem starken Hook erzielt hohen Reach, aber wenige Saves — der Content war unterhaltsam, aber nicht 'aufhebenswert'. Ein anderes Reel mit konkreten, nützlichen Tipps erzielt weniger Reach, aber deutlich mehr Saves und Profile Visits — ein Hinweis auf höhere inhaltliche Relevanz für die Zielgruppe.",
  keyTerms: [
    { term: "Reel", definition: "Ein kurzes, vertikales Video-Format auf Instagram mit hohem Reichweitenpotenzial." },
    { term: "Story", definition: "Ein 24 Stunden sichtbarer Inhalt, der Nähe und Aktualität vermittelt." },
    { term: "Saves", definition: "Wie oft ein Post von Nutzern gespeichert wurde — starkes Qualitätssignal." },
    { term: "Profile Visits", definition: "Wie oft das Profil nach dem Sehen eines Posts besucht wurde." },
    { term: "Follower Conversion", definition: "Der Anteil an Profilbesuchern, die zu Followern werden." },
  ],
  mistakes: [
    "Nur auf Likes achten und aussagekräftigere Kennzahlen wie Saves und Shares ignorieren.",
    "Highlights und Profil vernachlässigen, obwohl viele Nutzer dort zuerst landen.",
    "Reels nur als Trend-Format ohne inhaltliche Substanz nutzen.",
  ],
  quiz: [
    {
      id: "q1",
      prompt: "Warum gelten Saves oft als stärkeres Signal als Likes?",
      type: "single",
      options: [
        { id: "a", label: "Weil Saves zeigen, dass der Content als wertvoll genug empfunden wird, um ihn wiederzufinden" },
        { id: "b", label: "Weil Saves technisch dasselbe wie Likes sind" },
        { id: "c", label: "Weil Saves nur bei bezahlten Posts möglich sind" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Genau — Saves deuten auf echten wahrgenommenen Nutzen hin.",
      explanationIncorrect: "Saves unterscheiden sich von Likes gerade dadurch, dass sie höhere wahrgenommene Relevanz signalisieren.",
    },
    {
      id: "q2",
      prompt: "Wofür werden Instagram Highlights typischerweise genutzt?",
      type: "single",
      options: [
        { id: "a", label: "Um wichtige Stories dauerhaft sichtbar auf dem Profil zu bündeln" },
        { id: "b", label: "Um bezahlte Anzeigen zu schalten" },
        { id: "c", label: "Um Kommentare zu löschen" },
      ],
      correctOptionIds: ["a"],
      explanationCorrect: "Richtig — Highlights machen wichtige Inhalte dauerhaft zugänglich.",
      explanationIncorrect: "Highlights dienen der dauerhaften Sichtbarkeit wichtiger Stories, nicht Werbeschaltung oder Moderation.",
    },
    {
      id: "q3",
      prompt: "Hoher Reach bedeutet automatisch hohe Kaufbereitschaft der erreichten Personen.",
      type: "boolean",
      options: [
        { id: "true", label: "Wahr" },
        { id: "false", label: "Falsch" },
      ],
      correctOptionIds: ["false"],
      explanationCorrect: "Richtig — Reichweite sagt nichts über die Kaufabsicht der erreichten Personen aus.",
      explanationIncorrect: "Reach zeigt nur, wie viele Menschen erreicht wurden — nicht, wie kaufbereit sie sind.",
    },
  ],
  task: {
    prompt: "Ein Reel hat hohen Reach, aber sehr wenige Saves und Profile Visits. Was lässt sich daraus am ehesten schließen?",
    options: [
      { id: "1", label: "Der Content war unterhaltsam, aber wenig nachhaltig relevant für die Zielgruppe", isCorrect: true, feedback: "Richtig — hoher Reach bei wenig Saves/Profile Visits deutet auf oberflächliche statt tiefe Relevanz hin." },
      { id: "2", label: "Das Reel wird garantiert zu vielen neuen Kunden führen", isCorrect: false, feedback: "Reach allein sagt nichts über Kaufabsicht oder Conversion aus." },
      { id: "3", label: "Die Kennzahlen sind fehlerhaft gemessen", isCorrect: false, feedback: "Diese Kombination ist ein normales, interpretierbares Muster, kein Messfehler." },
    ],
  },
  miniSimulation: {
    scenario: "Du planst den nächsten Instagram-Post für ein Fitnessstudio. Welchen Fokus wählst du für maximale Wirkung?",
    baseScore: 50,
    outcomeLabel: "Erwartete Content-Qualität",
    options: [
      { id: "a", label: "Nur auf Likes optimieren mit generischen Motivationssprüchen", scoreDelta: -10, feedback: "Likes allein sagen wenig über echten Mehrwert oder Conversion aus." },
      { id: "b", label: "Konkreten, nützlichen Trainingstipp als Reel mit klarem Hook", scoreDelta: 25, feedback: "Starke Wahl — kombiniert Reichweitenpotenzial mit echtem Mehrwert (Saves-Potenzial)." },
      { id: "c", label: "Ausschließlich Werbeangebot ohne Mehrwert posten", scoreDelta: -15, feedback: "Reiner Verkaufscontent performt organisch meist schwach." },
    ],
  },
  summary: [
    "Instagram bietet unterschiedliche Formate: Reels, Stories, Carousels und ein Profil mit Highlights.",
    "Saves, Shares und Profile Visits sind oft aussagekräftiger als reine Likes.",
    "Hoher Reach bedeutet nicht automatisch hohe Kaufbereitschaft der erreichten Personen.",
  ],
};
