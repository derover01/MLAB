import type { SimulationCase } from "@/lib/types";

export const fitnessStudioCase: SimulationCase = {
  id: "fitness-studio",
  title: "PulsPoint Fitness",
  industry: "Fitnessstudio",
  location: "Stadt mit 100.000 Einwohnern",
  currency: "EUR",
  budget: 10000,
  durationDays: 90,
  goal: "150 neue Mitglieder in 90 Tagen gewinnen",
  situation:
    "PulsPoint ist ein neu eröffnetes Fitnessstudio. Die Mitgliedschaft kostet 39,90 € / Monat. Du hast 10.000 € Marketingbudget für 90 Tage, um so viele qualifizierte Mitglieder wie möglich zu gewinnen.",
  marketSize: 100000,
  price: 39.9,
  margin: 0.55,
  audiences: [
    { id: "students", label: "Students", description: "Junge, preissensible Zielgruppe mit viel Freizeit, aber wenig Budget.", fitScore: 42, priceSensitivity: 80 },
    { id: "youngProfessionals", label: "Young Professionals", description: "Berufstätige 25-40, wenig Zeit, überdurchschnittliches Einkommen.", fitScore: 85, priceSensitivity: 40 },
    { id: "fitnessEnthusiasts", label: "Fitness Enthusiasts", description: "Bereits sportlich aktiv, hohe Zahlungsbereitschaft für gute Ausstattung.", fitScore: 90, priceSensitivity: 30 },
    { id: "over40", label: "40+", description: "Gesundheitsbewusst, schätzt Beständigkeit und persönliche Betreuung.", fitScore: 60, priceSensitivity: 50 },
  ],
  channels: [
    {
      id: "google", label: "Google Ads", avgCpm: 25, avgCpc: 1.8, expectedCtr: 3.5, intentLevel: 85,
      fitByAudience: { students: 50, youngProfessionals: 80, fitnessEnthusiasts: 85, over40: 65 },
    },
    {
      id: "meta", label: "Meta Ads", avgCpm: 12, avgCpc: 0.9, expectedCtr: 1.8, intentLevel: 55,
      fitByAudience: { students: 65, youngProfessionals: 85, fitnessEnthusiasts: 80, over40: 55 },
    },
    {
      id: "tiktok", label: "TikTok", avgCpm: 8, avgCpc: 0.6, expectedCtr: 2.5, intentLevel: 30,
      fitByAudience: { students: 90, youngProfessionals: 60, fitnessEnthusiasts: 55, over40: 20 },
    },
    {
      id: "influencer", label: "Influencer", avgCpm: 15, avgCpc: 1.2, expectedCtr: 2.0, intentLevel: 45,
      fitByAudience: { students: 75, youngProfessionals: 70, fitnessEnthusiasts: 75, over40: 30 },
    },
    {
      id: "seo", label: "SEO", avgCpm: 5, avgCpc: 0.4, expectedCtr: 4.0, intentLevel: 75,
      fitByAudience: { students: 45, youngProfessionals: 70, fitnessEnthusiasts: 80, over40: 60 },
    },
    {
      id: "localPartnerships", label: "Local Partnerships", avgCpm: 10, avgCpc: 1.0, expectedCtr: 3.0, intentLevel: 65,
      fitByAudience: { students: 40, youngProfessionals: 55, fitnessEnthusiasts: 60, over40: 85 },
    },
    {
      id: "content", label: "Content", avgCpm: 6, avgCpc: 0.5, expectedCtr: 2.2, intentLevel: 40,
      fitByAudience: { students: 60, youngProfessionals: 65, fitnessEnthusiasts: 70, over40: 45 },
    },
  ],
  offers: [
    { id: "basic", label: "Basis-Mitgliedschaft ohne Extras", description: "Nur der Standardpreis, keine zusätzlichen Anreize.", score: 40 },
    { id: "trial", label: "Keine Anmeldegebühr + 7 Tage kostenloses Probetraining", description: "Reduziert die Einstiegshürde spürbar.", score: 75 },
    { id: "premium", label: "Personal-Training-Session + Geld-zurück-Garantie", description: "Starkes Angebot mit Risiko-Reduktion für den Kunden.", score: 90 },
    { id: "discount", label: "50 % Rabatt im ersten Monat", description: "Kurzfristig attraktiv, zieht aber auch preissensible Interessenten an.", score: 58 },
  ],
  positioning: [
    { id: "cheapest", label: "Das günstigste Fitnessstudio der Stadt", description: "Positionierung über den Preis.", score: 45 },
    { id: "premium-time", label: "Das Premium-Studio für Berufstätige mit wenig Zeit", description: "Fokus auf Effizienz und Qualität.", score: 85 },
    { id: "community", label: "Die freundliche Community für jedes Fitness-Level", description: "Fokus auf Zugehörigkeit und Einstieg ohne Hemmschwelle.", score: 66 },
  ],
  copyOptions: [
    { id: "generic", label: "'Trainiere jetzt bei uns!'", description: "Generischer Aufruf ohne konkreten Nutzen.", score: 35 },
    { id: "hook-benefit", label: "'Nur 20 Minuten am Tag für mehr Energie?' + konkreter Nutzen", description: "Hook + klares Kaufmotiv (Zeit sparen, Energie).", score: 87 },
    { id: "feature-only", label: "'Modernste Geräte und großzügige Fläche'", description: "Reine Feature-Beschreibung ohne emotionalen Nutzen.", score: 52 },
  ],
  landingPages: [
    { id: "simple-pricelist", label: "Einfache Seite mit Preisliste", description: "Nur Preise, kein Vertrauen, kein klarer CTA.", score: 38 },
    { id: "trust-cta", label: "Testimonials, klares Angebot, ein klarer CTA", description: "Starke Struktur mit Social Proof.", score: 88 },
    { id: "long-no-cta", label: "Lange Seite mit vielen Fotos, aber unklarem CTA", description: "Viel Content, aber Nutzer wissen nicht, was als Nächstes zu tun ist.", score: 50 },
  ],
  benchmarks: {
    ctr: [1.5, 3.5],
    conversionRate: [2, 5],
    roas: [2, 4],
  },
};
