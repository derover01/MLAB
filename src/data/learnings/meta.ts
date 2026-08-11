import type { Learning } from "@/lib/types";

// Base metadata for all learnings. Each gets its full `content` merged in
// from the content*.ts files (see index.ts). Learnings 1-27 are the core
// curriculum; learnings from 28 on are "Advanced" topics added afterwards.
export const LEARNINGS_META: Omit<Learning, "content">[] = [
  { id: "learning-01", order: 1, title: "Was ist Marketing?", subtitle: "Mehr als Werbung — die Grundlagen.", estimatedMinutes: 10, skillTags: ["strategy"], moduleGroup: "Marketing Fundamentals" },
  { id: "learning-02", order: 2, title: "Märkte verstehen", subtitle: "Nachfrage, Wettbewerb und Marktgröße einschätzen.", estimatedMinutes: 10, skillTags: ["strategy"], moduleGroup: "Marketing Fundamentals" },
  { id: "learning-03", order: 3, title: "Zielgruppen", subtitle: "Warum 'alle' keine Zielgruppe ist.", estimatedMinutes: 12, skillTags: ["targeting"], moduleGroup: "Audience" },
  { id: "learning-04", order: 4, title: "Customer Avatar / Persona", subtitle: "Aus einer Zielgruppe eine konkrete Person machen.", estimatedMinutes: 12, skillTags: ["targeting"], moduleGroup: "Audience" },
  { id: "learning-05", order: 5, title: "Probleme, Bedürfnisse und Kaufmotive", subtitle: "Warum Menschen wirklich kaufen.", estimatedMinutes: 10, skillTags: ["targeting"], moduleGroup: "Audience" },
  { id: "learning-06", order: 6, title: "Positionierung", subtitle: "Warum sollte der Kunde genau dich wählen?", estimatedMinutes: 12, skillTags: ["strategy"], moduleGroup: "Positioning" },
  { id: "learning-07", order: 7, title: "USP & Value Proposition", subtitle: "Feature vs. Vorteil vs. Nutzen.", estimatedMinutes: 10, skillTags: ["strategy"], moduleGroup: "Positioning" },
  { id: "learning-08", order: 8, title: "Angebot / Offer", subtitle: "Ein gutes Produkt ist noch kein gutes Angebot.", estimatedMinutes: 12, skillTags: ["strategy"], moduleGroup: "Positioning" },
  { id: "learning-09", order: 9, title: "Customer Journey", subtitle: "Von Awareness bis Advocacy.", estimatedMinutes: 10, skillTags: ["strategy"], moduleGroup: "Funnels" },
  { id: "learning-10", order: 10, title: "Branding", subtitle: "Brand ≠ Logo.", estimatedMinutes: 12, skillTags: ["branding"], moduleGroup: "Brand" },
  { id: "learning-11", order: 11, title: "Vertrauen & Social Proof", subtitle: "Wie Kaufentscheidungen abgesichert werden.", estimatedMinutes: 10, skillTags: ["branding"], moduleGroup: "Brand" },
  { id: "learning-12", order: 12, title: "Copywriting", subtitle: "Nicht beschreiben, sondern überzeugen.", estimatedMinutes: 14, skillTags: ["copywriting"], moduleGroup: "Copywriting" },
  { id: "learning-13", order: 13, title: "Hooks", subtitle: "Die ersten Sekunden entscheiden.", estimatedMinutes: 10, skillTags: ["copywriting"], moduleGroup: "Copywriting" },
  { id: "learning-14", order: 14, title: "Call-to-Action", subtitle: "Der richtige CTA für die richtige Funnel-Stufe.", estimatedMinutes: 8, skillTags: ["copywriting"], moduleGroup: "Copywriting" },
  { id: "learning-15", order: 15, title: "Content Marketing", subtitle: "Warum Unternehmen Content produzieren.", estimatedMinutes: 10, skillTags: ["content"], moduleGroup: "Content" },
  { id: "learning-16", order: 16, title: "Content Pillars", subtitle: "Struktur statt Zufall im Content-Plan.", estimatedMinutes: 10, skillTags: ["content"], moduleGroup: "Content" },
  { id: "learning-17", order: 17, title: "Instagram Marketing", subtitle: "Reels, Stories und Community.", estimatedMinutes: 12, skillTags: ["content"], moduleGroup: "Content" },
  { id: "learning-18", order: 18, title: "TikTok Marketing", subtitle: "Hook, Retention, Watchtime.", estimatedMinutes: 12, skillTags: ["content"], moduleGroup: "Content" },
  { id: "learning-19", order: 19, title: "YouTube Marketing", subtitle: "Titel, Thumbnail und Retention.", estimatedMinutes: 12, skillTags: ["content"], moduleGroup: "Content" },
  { id: "learning-20", order: 20, title: "Paid Advertising Grundlagen", subtitle: "Die wichtigsten Kennzahlen verstehen.", estimatedMinutes: 14, skillTags: ["performance"], moduleGroup: "Paid Marketing" },
  { id: "learning-21", order: 21, title: "Google Ads", subtitle: "Suchintention und Keywords.", estimatedMinutes: 14, skillTags: ["performance"], moduleGroup: "Paid Marketing" },
  { id: "learning-22", order: 22, title: "Meta Ads", subtitle: "Creative, Zielgruppen und Retargeting.", estimatedMinutes: 14, skillTags: ["performance"], moduleGroup: "Paid Marketing" },
  { id: "learning-23", order: 23, title: "Funnels", subtitle: "Vom Traffic zum Kunden.", estimatedMinutes: 12, skillTags: ["cro"], moduleGroup: "Funnels" },
  { id: "learning-24", order: 24, title: "Landingpages & CRO", subtitle: "Wo Klicks zu Kunden werden.", estimatedMinutes: 12, skillTags: ["cro"], moduleGroup: "Funnels" },
  { id: "learning-25", order: 25, title: "Marketing Analytics & KPIs", subtitle: "CAC, ROAS, LTV und Co. richtig lesen.", estimatedMinutes: 14, skillTags: ["analytics"], moduleGroup: "Analytics" },
  { id: "learning-26", order: 26, title: "Marketingbudget & Channel Mix", subtitle: "Budget ist nicht gleich Budget.", estimatedMinutes: 14, skillTags: ["analytics", "performance"], moduleGroup: "Analytics" },
  { id: "learning-27", order: 27, title: "Die komplette Marketingstrategie", subtitle: "Alles zusammenführen.", estimatedMinutes: 15, skillTags: ["strategy", "analytics"], moduleGroup: "Strategy" },
  { id: "learning-28", order: 28, title: "Attribution & Retention Marketing", subtitle: "Wem gehört der Erfolg — und was passiert nach dem Kauf?", estimatedMinutes: 14, skillTags: ["analytics", "cro"], moduleGroup: "Advanced" },
];
