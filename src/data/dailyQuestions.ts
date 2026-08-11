export interface DailyQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanation: string;
}

export const DAILY_QUESTIONS: DailyQuestion[] = [
  {
    id: "dq1",
    prompt: "Was ist der Unterschied zwischen CTR und Conversion Rate?",
    options: [
      { id: "a", label: "CTR misst Klicks pro Impression, Conversion Rate misst Käufe pro Klick" },
      { id: "b", label: "Beide messen dasselbe" },
      { id: "c", label: "CTR misst Umsatz, Conversion Rate misst Kosten" },
    ],
    correctId: "a",
    explanation: "CTR = Clicks/Impressions, Conversion Rate = Conversions/Clicks — zwei unterschiedliche Funnel-Stufen.",
  },
  {
    id: "dq2",
    prompt: "Ein ROAS von 3 bedeutet:",
    options: [
      { id: "a", label: "Für jeden € Werbebudget kommen 3 € Umsatz zurück" },
      { id: "b", label: "Die Kampagne kostet 3 € pro Klick" },
      { id: "c", label: "Es wurden 3 % Conversion Rate erzielt" },
    ],
    correctId: "a",
    explanation: "ROAS = Revenue / Ad Spend. Ein ROAS von 3 heißt: 3€ Umsatz je 1€ Werbeausgabe.",
  },
  {
    id: "dq3",
    prompt: "Warum reicht ein hoher ROAS allein nicht als Erfolgsmaßstab?",
    options: [
      { id: "a", label: "Weil die Marge nicht berücksichtigt wird — bei niedriger Marge kann die Kampagne trotzdem unprofitabel sein" },
      { id: "b", label: "Weil ROAS nichts mit Umsatz zu tun hat" },
      { id: "c", label: "Weil ROAS nur für Social Media gilt" },
    ],
    correctId: "a",
    explanation: "Unit Economics zählen: Ein ROAS von 3 bei 20% Marge kann trotzdem Verlust bedeuten.",
  },
  {
    id: "dq4",
    prompt: "Was beschreibt CAC am besten?",
    options: [
      { id: "a", label: "Die Kosten, um einen neuen Kunden zu gewinnen" },
      { id: "b", label: "Die Kosten pro Klick" },
      { id: "c", label: "Der durchschnittliche Bestellwert" },
    ],
    correctId: "a",
    explanation: "CAC = (Marketing + Sales Kosten) / Neue Kunden.",
  },
  {
    id: "dq5",
    prompt: "Hohe CTR, aber niedrige Conversion Rate deutet meist auf ein Problem hin bei:",
    options: [
      { id: "a", label: "Landingpage oder Angebot nach dem Klick" },
      { id: "b", label: "Der Anzeige selbst" },
      { id: "c", label: "Der Zielgruppenauswahl" },
    ],
    correctId: "a",
    explanation: "Die Anzeige funktioniert offensichtlich (hohe CTR) — das Problem entsteht meist erst nach dem Klick.",
  },
];

export function getDailyQuestion(dateSeed: string): DailyQuestion {
  let hash = 0;
  for (let i = 0; i < dateSeed.length; i++) hash = (hash * 31 + dateSeed.charCodeAt(i)) >>> 0;
  return DAILY_QUESTIONS[hash % DAILY_QUESTIONS.length];
}
