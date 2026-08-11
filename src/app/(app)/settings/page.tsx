"use client";

import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { FeedbackCard } from "@/components/feedback/FeedbackCard";

export default function SettingsPage() {
  const resetProgress = useAppStore((s) => s.resetProgress);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
        <p className="text-sm text-foreground-muted mt-1">Dein Fortschritt wird lokal in diesem Browser gespeichert.</p>
      </div>

      <Card>
        <CardHeader title="Darstellung" subtitle="Theme wechseln" action={<ThemeToggle />} />
      </Card>

      <Card>
        <CardHeader title="Fortschritt" subtitle="Geräteübergreifende Synchronisierung folgt in einer späteren Version." />
        <FeedbackCard
          tier="info"
          title="Fortschritt speichern"
          body="Aktuell wird dein Lern- und Simulationsfortschritt lokal auf diesem Gerät gespeichert, unabhängig von deinem Account. Eine Synchronisierung über dein Konto folgt später."
        />
      </Card>

      <Card>
        <CardHeader title="Fortschritt zurücksetzen" subtitle="Löscht XP, Learnings, Simulationen und Achievements unwiderruflich." />
        {!confirmReset ? (
          <Button variant="danger" onClick={() => setConfirmReset(true)}>
            Fortschritt zurücksetzen
          </Button>
        ) : (
          <div className="flex items-center gap-3">
            <Button variant="danger" onClick={() => { resetProgress(); setConfirmReset(false); }}>
              Wirklich zurücksetzen
            </Button>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              Abbrechen
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
