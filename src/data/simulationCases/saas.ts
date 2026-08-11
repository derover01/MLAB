import type { SimulationCase } from "@/lib/types";

export const saasCase: SimulationCase = {
  id: "saas",
  title: "Flowbase",
  industry: "B2B SaaS (Projektmanagement)",
  location: "DACH-Region (Online)",
  currency: "EUR",
  budget: 30000,
  durationDays: 45,
  goal: "Kostenlose Trial-Signups gewinnen",
  situation:
    "Flowbase ist eine Projektmanagement-Software für Teams. Du hast 30.000 € Marketingbudget für 45 Tage, um kostenlose Trial-Signups zu gewinnen. Anders als im E-Commerce zählt hier nicht nur der erste Klick — CAC, Trial-Conversion und langfristiger Kundenwert (LTV) entscheiden über echten Erfolg.",
  marketSize: 500000,
  price: 480,
  margin: 0.75,
  leadToCustomerRate: 20,
  audiences: [
    { id: "startups", label: "Startups & kleine Teams", description: "Schnell wachsend, offen für neue Tools, aber preissensibel.", fitScore: 80, priceSensitivity: 65 },
    { id: "smb", label: "Etablierte KMU", description: "Mittelständische Unternehmen mit stabilerem Budget.", fitScore: 75, priceSensitivity: 45 },
    { id: "enterprise", label: "Enterprise IT-Entscheider", description: "Größere Organisationen mit höherem Budget, aber langsameren Entscheidungen.", fitScore: 55, priceSensitivity: 25 },
  ],
  channels: [
    { id: "google", label: "Google Ads", avgCpm: 35, avgCpc: 3.2, expectedCtr: 4.0, intentLevel: 88, fitByAudience: { startups: 80, smb: 78, enterprise: 60 } },
    { id: "linkedin", label: "LinkedIn Ads", avgCpm: 40, avgCpc: 3.8, expectedCtr: 1.2, intentLevel: 55, fitByAudience: { startups: 50, smb: 65, enterprise: 88 } },
    { id: "meta", label: "Meta Ads", avgCpm: 12, avgCpc: 0.9, expectedCtr: 1.4, intentLevel: 30, fitByAudience: { startups: 65, smb: 55, enterprise: 25 } },
    { id: "content", label: "Content Marketing", avgCpm: 5, avgCpc: 0.4, expectedCtr: 2.5, intentLevel: 50, fitByAudience: { startups: 70, smb: 65, enterprise: 45 } },
    { id: "seo", label: "SEO", avgCpm: 4, avgCpc: 0.3, expectedCtr: 3.5, intentLevel: 70, fitByAudience: { startups: 68, smb: 65, enterprise: 50 } },
    { id: "email", label: "Email", avgCpm: 2, avgCpc: 0.15, expectedCtr: 3.0, intentLevel: 60, fitByAudience: { startups: 55, smb: 60, enterprise: 55 } },
  ],
  offers: [
    { id: "basic", label: "Standard-Trial ohne Extras", description: "Nur der reine Testzugang.", score: 40 },
    { id: "trial-no-card", label: "14 Tage kostenlose Testversion, keine Kreditkarte nötig", description: "Senkt die Einstiegshürde für den Trial-Start massiv.", score: 90 },
    { id: "annual-discount", label: "50% Rabatt im ersten Jahr bei Jahresabo", description: "Attraktiv für preissensible Teams, aber senkt kurzfristig die Marge.", score: 68 },
    { id: "onboarding", label: "Persönliches Onboarding inklusive", description: "Erhöht die Wahrscheinlichkeit, dass der Trial tatsächlich zum Abschluss führt.", score: 76 },
  ],
  positioning: [
    { id: "cheapest", label: "Die günstigste Projektmanagement-Software", description: "Positionierung über den Preis.", score: 45 },
    { id: "simplicity", label: "Die einfachste Projektmanagement-Software für wachsende Teams", description: "Fokus auf Einfachheit und schnelle Einführung.", score: 85 },
    { id: "enterprise-security", label: "Enterprise-grade Sicherheit für jedes Team", description: "Fokus auf Sicherheit und Skalierbarkeit.", score: 69 },
  ],
  copyOptions: [
    { id: "generic", label: "'Teste unsere Software kostenlos'", description: "Generischer Aufruf ohne konkretes Kaufmotiv.", score: 40 },
    { id: "hook-benefit", label: "'Verbringst du mehr Zeit mit Tool-Chaos als mit echter Arbeit?'", description: "Hook, der ein konkretes, alltägliches Problem anspricht.", score: 87 },
    { id: "feature-only", label: "'Über 50 Integrationen verfügbar'", description: "Reine Feature-Liste ohne erkennbaren Nutzen.", score: 52 },
  ],
  landingPages: [
    { id: "simple-pricelist", label: "Reine Preistabelle ohne Kontext", description: "Nur Preise, kein Vertrauen, kein Produktverständnis.", score: 42 },
    { id: "trust-cta", label: "Kundenlogos, Demo-Video, klarer Trial-CTA", description: "Starke Struktur mit Social Proof und Produktverständnis.", score: 88 },
    { id: "long-no-cta", label: "Lange Feature-Liste ohne klaren nächsten Schritt", description: "Viele Informationen, aber unklar, wie man startet.", score: 52 },
  ],
  benchmarks: {
    ctr: [1.5, 4],
    conversionRate: [3, 8],
    roas: [1.5, 4],
  },
};
