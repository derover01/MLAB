import type { SimulationCase } from "@/lib/types";

export const autohausCase: SimulationCase = {
  id: "autohaus",
  title: "DrivePoint Gebrauchtwagen",
  industry: "Gebrauchtwagen",
  location: "Hamburg",
  currency: "EUR",
  budget: 5000,
  durationDays: 30,
  goal: "Mehr qualifizierte Websitebesucher und Leads gewinnen",
  situation:
    "DrivePoint ist ein etabliertes Gebrauchtwagen-Autohaus in Hamburg. Du hast 5.000 € Marketingbudget für 30 Tage, um qualifizierte Websitebesucher und Leads zu gewinnen. Der Erfolg hängt stark davon ab, ob du bestehende Kaufabsicht abschöpfst oder erst neue Nachfrage erzeugen musst.",
  marketSize: 250000,
  price: 18000,
  margin: 0.12,
  leadToCustomerRate: 8,
  audiences: [
    { id: "activeBuyers", label: "Aktive Käufer (Google-Suche)", description: "Suchen aktiv nach einem konkreten Fahrzeug — hohe Kaufabsicht.", fitScore: 88, priceSensitivity: 55 },
    { id: "browsers", label: "Autointeressierte (Social Media)", description: "Interessieren sich allgemein für Autos, aber ohne akuten Kaufplan.", fitScore: 52, priceSensitivity: 60 },
    { id: "localCommunity", label: "Lokale Community", description: "Menschen aus der Region mit allgemeinem Interesse an lokalen Angeboten.", fitScore: 62, priceSensitivity: 55 },
  ],
  channels: [
    { id: "google", label: "Google Search", avgCpm: 32, avgCpc: 2.6, expectedCtr: 4.2, intentLevel: 90, fitByAudience: { activeBuyers: 90, browsers: 45, localCommunity: 55 } },
    { id: "meta", label: "Meta Ads", avgCpm: 12, avgCpc: 0.8, expectedCtr: 1.5, intentLevel: 40, fitByAudience: { activeBuyers: 50, browsers: 80, localCommunity: 55 } },
    { id: "instagram", label: "Instagram Organic", avgCpm: 4, avgCpc: 0.3, expectedCtr: 2.0, intentLevel: 30, fitByAudience: { activeBuyers: 35, browsers: 85, localCommunity: 50 } },
    { id: "tiktok", label: "TikTok", avgCpm: 8, avgCpc: 0.6, expectedCtr: 2.3, intentLevel: 25, fitByAudience: { activeBuyers: 30, browsers: 78, localCommunity: 35 } },
    { id: "seo", label: "Local SEO", avgCpm: 6, avgCpc: 0.4, expectedCtr: 3.6, intentLevel: 70, fitByAudience: { activeBuyers: 68, browsers: 55, localCommunity: 80 } },
    { id: "marketplace", label: "Marketplace (Fahrzeugbörsen)", avgCpm: 22, avgCpc: 1.4, expectedCtr: 5.5, intentLevel: 85, fitByAudience: { activeBuyers: 85, browsers: 60, localCommunity: 50 } },
  ],
  offers: [
    { id: "basic", label: "Standardangebot ohne Extras", description: "Nur das Fahrzeug zum Listenpreis.", score: 40 },
    { id: "testdrive-warranty", label: "Kostenlose Probefahrt + 12 Monate Anschlussgarantie", description: "Senkt Risiko und Einstiegshürde spürbar.", score: 85 },
    { id: "trade-in", label: "Ankaufgarantie für dein altes Fahrzeug", description: "Erleichtert den Wechsel für Bestandsfahrzeug-Besitzer.", score: 70 },
    { id: "financing", label: "0 € Anzahlung Finanzierung", description: "Senkt die finanzielle Einstiegshürde deutlich.", score: 76 },
  ],
  positioning: [
    { id: "cheapest", label: "Die günstigsten Preise der Stadt", description: "Positionierung über den Preis.", score: 45 },
    { id: "quality-trust", label: "Geprüfte Qualität ohne Verhandlungsstress", description: "Fokus auf Vertrauen, Festpreis und Garantie.", score: 85 },
    { id: "selection", label: "Die größte Auswahl für jeden Geschmack", description: "Fokus auf Sortimentsbreite.", score: 56 },
  ],
  copyOptions: [
    { id: "generic", label: "'Jetzt Fahrzeuge ansehen'", description: "Generischer Aufruf ohne konkreten Nutzen.", score: 40 },
    { id: "hook-benefit", label: "'Noch auf der Suche nach deinem nächsten Auto?' + geprüfte Qualität, faire Preise", description: "Hook + klares Vertrauensversprechen.", score: 86 },
    { id: "feature-only", label: "'Große Auswahl an Modellen und Marken'", description: "Reine Sortiments-Beschreibung ohne emotionalen Nutzen.", score: 51 },
  ],
  landingPages: [
    { id: "simple-pricelist", label: "Einfache Fahrzeugliste mit Preisen", description: "Nur Preise, kein Vertrauen, kein klarer CTA.", score: 40 },
    { id: "trust-cta", label: "Testimonials, Finanzierungsrechner, klarer CTA", description: "Starke Struktur mit Social Proof und Risiko-Reduktion.", score: 87 },
    { id: "long-no-cta", label: "Lange Seite mit vielen Fotos, aber unklarem CTA", description: "Viel Content, aber kein klarer nächster Schritt.", score: 50 },
  ],
  benchmarks: {
    ctr: [1.5, 4],
    conversionRate: [1, 3],
    roas: [3, 8],
  },
};
