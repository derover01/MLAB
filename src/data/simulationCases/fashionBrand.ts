import type { SimulationCase } from "@/lib/types";

export const fashionBrandCase: SimulationCase = {
  id: "fashion-brand",
  title: "Loomé Fashion",
  industry: "Fashion / E-Commerce",
  location: "Deutschlandweit (Online)",
  currency: "EUR",
  budget: 20000,
  durationDays: 30,
  goal: "Direktverkäufe über den Online-Shop maximieren",
  situation:
    "Loomé ist eine junge Online-Modemarke. Du hast 20.000 € Marketingbudget für 30 Tage, um Verkäufe zu maximieren. Anders als bei Suchintention-getriebenen Branchen entscheidet hier vor allem starkes, visuelles Creative über den Erfolg.",
  marketSize: 2000000,
  price: 65,
  margin: 0.5,
  leadToCustomerRate: 65,
  audiences: [
    { id: "genZ", label: "Gen Z Trendsetters", description: "Junge Zielgruppe, sehr aktiv auf TikTok und Instagram, folgt Trends früh.", fitScore: 85, priceSensitivity: 65 },
    { id: "youngPro", label: "Junge Berufstätige, modebewusst", description: "Höheres verfügbares Einkommen, legt Wert auf Stil und Qualität.", fitScore: 80, priceSensitivity: 45 },
    { id: "bargain", label: "Schnäppchenjäger", description: "Kauft primär bei Rabattaktionen, sehr preissensibel.", fitScore: 50, priceSensitivity: 90 },
  ],
  channels: [
    { id: "tiktok", label: "TikTok", avgCpm: 9, avgCpc: 0.5, expectedCtr: 3.0, intentLevel: 25, fitByAudience: { genZ: 90, youngPro: 55, bargain: 60 } },
    { id: "instagram", label: "Instagram Ads", avgCpm: 11, avgCpc: 0.7, expectedCtr: 2.2, intentLevel: 35, fitByAudience: { genZ: 80, youngPro: 80, bargain: 55 } },
    { id: "meta", label: "Meta Ads", avgCpm: 13, avgCpc: 0.9, expectedCtr: 1.6, intentLevel: 40, fitByAudience: { genZ: 60, youngPro: 80, bargain: 65 } },
    { id: "influencer", label: "Influencer", avgCpm: 16, avgCpc: 1.1, expectedCtr: 2.5, intentLevel: 45, fitByAudience: { genZ: 88, youngPro: 70, bargain: 50 } },
    { id: "google", label: "Google Ads", avgCpm: 20, avgCpc: 1.3, expectedCtr: 3.0, intentLevel: 75, fitByAudience: { genZ: 45, youngPro: 70, bargain: 60 } },
    { id: "email", label: "Email", avgCpm: 3, avgCpc: 0.2, expectedCtr: 4.0, intentLevel: 60, fitByAudience: { genZ: 40, youngPro: 65, bargain: 70 } },
  ],
  offers: [
    { id: "basic", label: "Standardpreis ohne Extras", description: "Kein zusätzlicher Anreiz.", score: 40 },
    { id: "free-shipping", label: "Kostenloser Versand & Rückversand", description: "Senkt eine der größten Kaufhürden im Fashion-E-Commerce.", score: 78 },
    { id: "limited-drop", label: "Limited Drop – nur 48h verfügbar", description: "Erzeugt Knappheit und Dringlichkeit.", score: 70 },
    { id: "welcome-discount", label: "20% Willkommensrabatt für Newsletter-Anmeldung", description: "Senkt die Einstiegshürde, baut gleichzeitig eine Liste auf.", score: 66 },
  ],
  positioning: [
    { id: "cheap-fast-fashion", label: "Günstige Fast Fashion für alle", description: "Positionierung über niedrigen Preis.", score: 50 },
    { id: "trend-first", label: "Trendbewusste Mode für die, die zuerst dabei sind", description: "Fokus auf Status und Trendführerschaft.", score: 85 },
    { id: "sustainable", label: "Nachhaltige Mode ohne Kompromisse", description: "Fokus auf Nachhaltigkeit und Qualität.", score: 72 },
  ],
  copyOptions: [
    { id: "generic", label: "'Neue Kollektion – jetzt shoppen'", description: "Generischer Aufruf ohne Differenzierung.", score: 38 },
    { id: "hook-benefit", label: "'Der Look, über den alle reden' + limitierte Verfügbarkeit", description: "Hook + Knappheit + sozialer Status.", score: 88 },
    { id: "feature-only", label: "'Neue Kollektion jetzt online'", description: "Reine Ankündigung ohne emotionalen Hook.", score: 50 },
  ],
  landingPages: [
    { id: "simple-pricelist", label: "Einfache Produktliste ohne Storytelling", description: "Nur Produkte und Preise, kein Markenerlebnis.", score: 42 },
    { id: "trust-cta", label: "User Generated Content, Bewertungen, klarer CTA", description: "Starkes visuelles Markenerlebnis mit Social Proof.", score: 86 },
    { id: "long-no-cta", label: "Viele Bilder, aber unklarer Checkout-Weg", description: "Optisch ansprechend, aber verwirrender Kaufprozess.", score: 52 },
  ],
  benchmarks: {
    ctr: [1.5, 3.5],
    conversionRate: [1.5, 4],
    roas: [2, 5],
  },
};
