"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import type { ChannelId, PhaseResult, SimulationCase } from "@/lib/types";
import { channelTotals } from "@/lib/simulationEngine";
import { formatCurrency } from "@/lib/utils";

function buildDailySeries(phaseResults: PhaseResult[]) {
  const byDay = new Map<number, { day: number; spend: number; revenue: number }>();
  for (const r of phaseResults) {
    const entry = byDay.get(r.day) ?? { day: r.day, spend: 0, revenue: 0 };
    entry.spend += r.spend;
    entry.revenue += r.revenue;
    byDay.set(r.day, entry);
  }
  const days = Array.from(byDay.values()).sort((a, b) => a.day - b.day);
  let cumSpend = 0;
  let cumRevenue = 0;
  return days.map((d) => {
    cumSpend += d.spend;
    cumRevenue += d.revenue;
    return { day: `Tag ${d.day}`, Spend: Math.round(cumSpend), Revenue: Math.round(cumRevenue) };
  });
}

const TOOLTIP_STYLE = {
  background: "var(--chart-surface)",
  border: "1px solid var(--chart-grid)",
  borderRadius: 8,
  fontSize: 12,
  color: "var(--chart-ink)",
};

export function SpendRevenueChart({ phaseResults }: { phaseResults: PhaseResult[] }) {
  const data = buildDailySeries(phaseResults);
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
          <XAxis dataKey="day" tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={{ stroke: "var(--chart-baseline)" }} tickLine={false} />
          <YAxis tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={false} tickLine={false} width={60} tickFormatter={(v) => formatCurrency(Number(v))} />
          <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => formatCurrency(Number(value))} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line type="monotone" dataKey="Spend" stroke="var(--chart-1)" strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="Revenue" stroke="var(--chart-3)" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ChannelPerformanceChart({
  simCase,
  phaseResults,
}: {
  simCase: SimulationCase;
  phaseResults: PhaseResult[];
}) {
  const channelIds = Array.from(new Set(phaseResults.map((r) => r.channelId))) as ChannelId[];
  const data = channelIds.map((id) => {
    const totals = channelTotals(phaseResults, id);
    const label = simCase.channels.find((c) => c.id === id)?.label ?? id;
    return { channel: label, ROAS: Number(totals.roas.toFixed(2)) };
  });

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
          <XAxis dataKey="channel" tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={{ stroke: "var(--chart-baseline)" }} tickLine={false} />
          <YAxis tick={{ fill: "var(--chart-ink-muted)", fontSize: 11 }} axisLine={false} tickLine={false} width={32} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="ROAS" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
