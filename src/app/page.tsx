import Link from "next/link";
import {
  FlaskConical,
  BookOpen,
  Target,
  BarChart3,
  Trophy,
  Building2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const STEPS = [
  { icon: BookOpen, title: "Learn", body: "Verstehe Marketing-Konzepte in kurzen, interaktiven Learnings — von den Grundlagen bis zur Strategie." },
  { icon: Target, title: "Apply", body: "Wende jedes Konzept direkt in einer praktischen Mini-Aufgabe an — kein passives Lesen." },
  { icon: FlaskConical, title: "Simulate", body: "Triff echte Marketingentscheidungen und beobachte, wie sich eine realistische Kampagne entwickelt." },
  { icon: BarChart3, title: "Optimize", body: "Analysiere deine Ergebnisse, erhalte Feedback und verbessere deine Strategie im nächsten Versuch." },
];

const FEATURES = [
  { icon: BookOpen, title: "27 interaktive Learnings", body: "Von 'Was ist Marketing?' bis zur kompletten Marketingstrategie — mit Quiz, Aufgabe und Mini-Simulation in jedem Learning." },
  { icon: FlaskConical, title: "Marketing Simulator", body: "Wähle Zielgruppe, Angebot, Copy und Budget für reale Business-Cases und beobachte, wie sich Traffic in Umsatz verwandelt." },
  { icon: Target, title: "Problemorientierte Challenges", body: "Diagnostiziere reale Marketingprobleme wie 'Traffic, aber keine Sales' und triff die richtige Entscheidung." },
  { icon: BarChart3, title: "Skill Tracking & Analytics", body: "Ein Skill-Radar über Strategy, Targeting, Branding, Copywriting, Content, Performance, Analytics und CRO." },
  { icon: Building2, title: "Reale Business-Cases", body: "Fitnessstudio, Autohaus, Fashion Brand, Immobilienmakler und SaaS — jede Branche mit eigenen Marktparametern." },
  { icon: Trophy, title: "XP, Level & Achievements", body: "10 Marketing-Level von Rookie bis CMO, dazu Achievements für starke Entscheidungen und Fortschritt." },
];

const FAQ = [
  { q: "Muss ich mich registrieren?", a: "Nein. Du kannst Marketing Lab direkt im Demo-Modus ausprobieren — dein Fortschritt wird lokal in deinem Browser gespeichert." },
  { q: "Brauche ich Marketing-Vorwissen?", a: "Nein. Learning 1 setzt keinerlei Vorwissen voraus und baut systematisch darauf auf." },
  { q: "Sind die Simulationsdaten realistisch?", a: "Ja. Die Simulations-Engine basiert auf einem Funnel-Modell mit branchenspezifischen Parametern (CPC, CPM, Conversion Rates) statt Zufallszahlen." },
  { q: "Ist Marketing Lab für Unternehmer geeignet?", a: "Ja. Die Plattform ist bewusst so gestaltet, dass sie sowohl für absolute Einsteiger als auch für Marketing-Mitarbeiter und Unternehmer nützlich ist." },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <FlaskConical size={18} />
            </div>
            <span className="font-semibold tracking-tight">Marketing Lab</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-sm text-foreground-muted hover:text-foreground hidden sm:block">
              Demo ausprobieren
            </Link>
            <Link href="/onboarding">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity">
                Kostenlos starten <ArrowRight size={14} />
              </span>
            </Link>
          </div>
        </div>
      </header>

      <section className="max-w-4xl mx-auto text-center px-6 pt-20 pb-16">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft text-primary px-3 py-1 text-xs font-medium mb-6">
          <Sparkles size={13} /> Learn. Apply. Simulate. Analyze. Optimize.
        </span>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground leading-tight">
          Learn Marketing. <br className="hidden sm:block" />
          Build Strategies. Simulate Results.
        </h1>
        <p className="text-base sm:text-lg text-foreground-muted mt-6 max-w-2xl mx-auto">
          Lerne Marketing nicht nur theoretisch. Baue Kampagnen, analysiere Daten und teste deine
          Entscheidungen in realistischen Business-Simulationen.
        </p>
        <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
          <Link href="/onboarding">
            <span className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity">
              Kostenlos starten <ArrowRight size={15} />
            </span>
          </Link>
          <Link href="/dashboard">
            <span className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground hover:bg-surface-muted transition-colors">
              Demo ausprobieren
            </span>
          </Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-4 gap-4">
          {STEPS.map((step, i) => (
            <div key={step.title} className="card p-5 relative">
              <span className="absolute top-4 right-4 text-xs font-mono text-foreground-muted">
                0{i + 1}
              </span>
              <step.icon size={20} className="text-primary mb-3" />
              <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
              <p className="text-xs text-foreground-muted mt-1.5">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface-muted border-y border-border py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-foreground">Eine Plattform, kein Kurs</h2>
            <p className="text-sm text-foreground-muted mt-2 max-w-xl mx-auto">
              Eine Mischung aus Duolingo, Business School, Marketing-Simulator und Analytics Dashboard.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title} className="card p-5 bg-surface">
                <f.icon size={18} className="text-primary mb-3" />
                <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
                <p className="text-xs text-foreground-muted mt-1.5">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-semibold text-foreground text-center mb-10">Häufige Fragen</h2>
        <div className="space-y-4">
          {FAQ.map((item) => (
            <div key={item.q} className="card p-5">
              <p className="text-sm font-semibold text-foreground flex items-start gap-2">
                <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" /> {item.q}
              </p>
              <p className="text-xs text-foreground-muted mt-2 pl-6">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="max-w-3xl mx-auto text-center px-6 py-20">
          <h2 className="text-2xl sm:text-3xl font-semibold text-foreground">
            Stop learning marketing. Start practicing it.
          </h2>
          <p className="text-sm text-foreground-muted mt-3">
            Dein Marketing-Playground wartet — kostenlos, ohne Registrierung.
          </p>
          <Link href="/onboarding">
            <span className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity mt-6">
              Jetzt kostenlos starten <ArrowRight size={15} />
            </span>
          </Link>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 text-xs text-foreground-muted flex items-center justify-between">
          <span>Marketing Lab</span>
          <span>Demo Mode · Lokal gespeicherter Fortschritt</span>
        </div>
      </footer>
    </div>
  );
}
