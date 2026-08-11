import type { SimulationCase } from "@/lib/types";

export const immobilienmaklerCase: SimulationCase = {
  id: "immobilienmakler",
  title: "Homeway Immobilien",
  industry: "Immobilien",
  location: "München",
  currency: "EUR",
  budget: 8000,
  durationDays: 60,
  goal: "Qualifizierte Verkäufer-Leads (Eigentümer) gewinnen",
  situation:
    "Homeway ist ein Immobilienmakler in München. Du hast 8.000 € Marketingbudget für 60 Tage, um Eigentümer zu gewinnen, die ihre Immobilie verkaufen möchten. Die Customer Journey ist hier deutlich länger als bei anderen Branchen — Vertrauen und Lead-Pflege sind entscheidend.",
  marketSize: 150000,
  price: 6000,
  margin: 0.7,
  leadToCustomerRate: 4,
  audiences: [
    { id: "sellers55plus", label: "Eigentümer 55+, planen Ruhestand", description: "Planen den Verkauf im Rahmen einer Lebensveränderung, hohe Kaufkraft.", fitScore: 82, priceSensitivity: 30 },
    { id: "inheritance", label: "Erben einer Immobilie", description: "Müssen eine geerbte Immobilie verkaufen, oft wenig Erfahrung mit dem Prozess.", fitScore: 75, priceSensitivity: 40 },
    { id: "investors", label: "Kapitalanleger", description: "Verkaufen eine Anlageimmobilie aus wirtschaftlichen Gründen.", fitScore: 60, priceSensitivity: 50 },
  ],
  channels: [
    { id: "google", label: "Google Ads", avgCpm: 28, avgCpc: 2.2, expectedCtr: 3.5, intentLevel: 85, fitByAudience: { sellers55plus: 85, inheritance: 80, investors: 65 } },
    { id: "meta", label: "Meta Ads", avgCpm: 11, avgCpc: 0.8, expectedCtr: 1.3, intentLevel: 30, fitByAudience: { sellers55plus: 55, inheritance: 50, investors: 45 } },
    { id: "localPartnerships", label: "Local Partnerships", avgCpm: 9, avgCpc: 0.9, expectedCtr: 2.8, intentLevel: 60, fitByAudience: { sellers55plus: 80, inheritance: 60, investors: 50 } },
    { id: "seo", label: "SEO", avgCpm: 5, avgCpc: 0.4, expectedCtr: 3.2, intentLevel: 65, fitByAudience: { sellers55plus: 65, inheritance: 60, investors: 55 } },
    { id: "content", label: "Content (Ratgeber)", avgCpm: 6, avgCpc: 0.5, expectedCtr: 2.0, intentLevel: 45, fitByAudience: { sellers55plus: 60, inheritance: 65, investors: 60 } },
    { id: "email", label: "Email (Lead Nurturing)", avgCpm: 3, avgCpc: 0.2, expectedCtr: 3.5, intentLevel: 55, fitByAudience: { sellers55plus: 50, inheritance: 45, investors: 60 } },
  ],
  offers: [
    { id: "basic", label: "Standard-Maklerdienstleistung", description: "Keine zusätzlichen Anreize.", score: 40 },
    { id: "free-valuation", label: "Kostenlose Immobilienbewertung", description: "Niedrigschwelliger Lead-Magnet mit hohem wahrgenommenem Wert.", score: 88 },
    { id: "no-fee-if-unsold", label: "Keine Provision bei Nichtverkauf", description: "Reduziert das wahrgenommene Risiko erheblich.", score: 72 },
    { id: "home-staging", label: "Kostenloses Home Staging inklusive", description: "Zusätzlicher Wert, der den Verkaufsprozess erleichtert.", score: 68 },
  ],
  positioning: [
    { id: "cheapest-fee", label: "Die niedrigste Provision der Stadt", description: "Positionierung über den Preis.", score: 45 },
    { id: "trusted-expert", label: "Verkauft dein Zuhause zum besten Preis, mit voller Transparenz", description: "Fokus auf Vertrauen, Ergebnis und Transparenz.", score: 85 },
    { id: "local-expert", label: "Regionaler Experte seit 20 Jahren", description: "Fokus auf lokale Marktkenntnis und Erfahrung.", score: 73 },
  ],
  copyOptions: [
    { id: "generic", label: "'Wir verkaufen Ihre Immobilie'", description: "Generische Aussage ohne konkreten Nutzen.", score: 38 },
    { id: "hook-benefit", label: "'Wussten Sie, wie viel Ihr Zuhause heute wert ist?'", description: "Curiosity-Hook mit direktem Bezug zum Eigeninteresse.", score: 87 },
    { id: "feature-only", label: "'20 Jahre Erfahrung im Immobilienmarkt'", description: "Reine Fakten-Aussage ohne emotionalen Bezug.", score: 51 },
  ],
  landingPages: [
    { id: "simple-pricelist", label: "Einfache Kontaktseite ohne Mehrwert", description: "Nur ein Kontaktformular, kein Vertrauensaufbau.", score: 40 },
    { id: "trust-cta", label: "Bewertungstool, Referenzen, klarer CTA", description: "Starke Struktur mit sofortigem Mehrwert (Bewertung) und Trust.", score: 88 },
    { id: "long-no-cta", label: "Lange Seite mit vielen Fotos, aber unklarem CTA", description: "Viel Information, aber kein klarer nächster Schritt.", score: 50 },
  ],
  benchmarks: {
    ctr: [1.5, 3.5],
    conversionRate: [0.5, 2],
    roas: [3, 10],
  },
};
