"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { safeDiv, formatCurrency, formatPercent } from "@/lib/utils";

function NumberField({
  label,
  value,
  onChange,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-foreground-muted">{label}</span>
      <div className="flex items-center gap-2 mt-1">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value) || 0)}
          className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
        />
        {suffix && <span className="text-xs text-foreground-muted">{suffix}</span>}
      </div>
    </label>
  );
}

function ResultTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-primary-soft px-4 py-3 text-center">
      <p className="text-2xl font-semibold text-primary">{value}</p>
      <p className="text-xs text-foreground-muted mt-0.5">{label}</p>
    </div>
  );
}

function CtrCalculator() {
  const [impressions, setImpressions] = useState(10000);
  const [clicks, setClicks] = useState(100);
  const ctr = safeDiv(clicks, impressions) * 100;
  return (
    <Card>
      <CardHeader title="CTR Calculator" subtitle="CTR = Clicks / Impressions × 100 — live berechnet" />
      <div className="grid grid-cols-2 gap-3 mb-4">
        <NumberField label="Impressions" value={impressions} onChange={setImpressions} />
        <NumberField label="Clicks" value={clicks} onChange={setClicks} />
      </div>
      <ResultTile label="CTR" value={formatPercent(ctr, 2)} />
    </Card>
  );
}

function RoasCalculator() {
  const [spend, setSpend] = useState(1000);
  const [revenue, setRevenue] = useState(3500);
  const roas = safeDiv(revenue, spend);
  return (
    <Card>
      <CardHeader title="ROAS Calculator" subtitle="ROAS = Revenue / Ad Spend" />
      <div className="grid grid-cols-2 gap-3 mb-4">
        <NumberField label="Ad Spend" value={spend} onChange={setSpend} suffix="€" />
        <NumberField label="Revenue" value={revenue} onChange={setRevenue} suffix="€" />
      </div>
      <ResultTile label="ROAS" value={`${roas.toFixed(2)}x`} />
    </Card>
  );
}

function CacCalculator() {
  const [marketingCost, setMarketingCost] = useState(5000);
  const [newCustomers, setNewCustomers] = useState(50);
  const cac = safeDiv(marketingCost, newCustomers);
  return (
    <Card>
      <CardHeader title="CAC Calculator" subtitle="CAC = (Marketing + Sales Kosten) / Neue Kunden" />
      <div className="grid grid-cols-2 gap-3 mb-4">
        <NumberField label="Marketing + Sales Kosten" value={marketingCost} onChange={setMarketingCost} suffix="€" />
        <NumberField label="Neue Kunden" value={newCustomers} onChange={setNewCustomers} />
      </div>
      <ResultTile label="CAC" value={formatCurrency(cac)} />
    </Card>
  );
}

function LtvCalculator() {
  const [aov, setAov] = useState(50);
  const [frequency, setFrequency] = useState(4);
  const [lifetimeYears, setLifetimeYears] = useState(2);
  const ltv = aov * frequency * lifetimeYears;
  return (
    <Card>
      <CardHeader title="LTV Calculator" subtitle="Vereinfachtes Modell: AOV × Kauffrequenz/Jahr × Kundenlebensdauer" />
      <div className="grid grid-cols-3 gap-3 mb-4">
        <NumberField label="AOV" value={aov} onChange={setAov} suffix="€" />
        <NumberField label="Käufe / Jahr" value={frequency} onChange={setFrequency} />
        <NumberField label="Jahre" value={lifetimeYears} onChange={setLifetimeYears} />
      </div>
      <ResultTile label="LTV" value={formatCurrency(ltv)} />
    </Card>
  );
}

export default function PlaygroundPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Playground</h1>
        <p className="text-sm text-foreground-muted mt-1">
          Experimentiere frei mit den wichtigsten Marketing-Formeln — live berechnet, ohne Learning-Kontext.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <CtrCalculator />
        <RoasCalculator />
        <CacCalculator />
        <LtvCalculator />
      </div>
    </div>
  );
}
