"use client";

import Link from "next/link";
import { SIMULATION_CASES } from "@/data/simulationCases";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import { MapPin, Target, Wallet } from "lucide-react";

export default function SimulatorPage() {
  const sessions = useAppStore((s) => s.simulationSessions);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Simulator</h1>
        <p className="text-sm text-foreground-muted mt-1">
          Wähle ein Unternehmen und triff echte Marketingentscheidungen — der Simulator berechnet die Ergebnisse.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SIMULATION_CASES.map((simCase) => {
          const attempts = sessions.filter((s) => s.caseId === simCase.id).length;
          return (
            <Link key={simCase.id} href={`/simulator/${simCase.id}`}>
              <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <Badge tone="primary">{simCase.industry}</Badge>
                  {attempts > 0 && <Badge tone="neutral">{attempts}x versucht</Badge>}
                </div>
                <h3 className="text-base font-semibold text-foreground">{simCase.title}</h3>
                <p className="text-xs text-foreground-muted mt-1 flex items-center gap-1">
                  <MapPin size={12} /> {simCase.location}
                </p>
                <p className="text-sm text-foreground-muted mt-3">{simCase.goal}</p>
                <div className="flex items-center gap-4 mt-4 text-xs text-foreground-muted">
                  <span className="flex items-center gap-1">
                    <Wallet size={12} /> {formatCurrency(simCase.budget, simCase.currency)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Target size={12} /> {simCase.durationDays} Tage
                  </span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
