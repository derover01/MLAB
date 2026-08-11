"use client";

import type { ChannelParameters } from "@/lib/types";
import { formatCurrency, clamp } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function BudgetAllocator({
  channels,
  budget,
  currency,
  allocations,
  onChange,
}: {
  channels: ChannelParameters[];
  budget: number;
  currency: string;
  allocations: Record<string, number>;
  onChange: (channelId: string, amount: number) => void;
}) {
  const total = Object.values(allocations).reduce((sum, v) => sum + (v || 0), 0);
  const remaining = budget - total;
  const overBudget = remaining < 0;

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {channels.map((channel) => {
          const amount = allocations[channel.id] || 0;
          const pct = budget ? (amount / budget) * 100 : 0;
          return (
            <div key={channel.id}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground">{channel.label}</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={amount || ""}
                    placeholder="0"
                    onChange={(e) =>
                      onChange(channel.id, clamp(Number(e.target.value) || 0, 0, budget * 2))
                    }
                    className="w-24 rounded-md border border-border bg-surface px-2 py-1 text-right text-sm outline-none focus:border-primary"
                  />
                  <span className="text-xs text-foreground-muted w-8">{currency}</span>
                </div>
              </div>
              <ProgressBar value={pct} max={100} size="sm" />
            </div>
          );
        })}
      </div>

      <div
        className={`flex items-center justify-between rounded-lg border px-4 py-3 text-sm ${
          overBudget ? "border-danger bg-danger-soft text-danger" : "border-border bg-surface-muted"
        }`}
      >
        <span>Verteilt: {formatCurrency(total, currency)} / {formatCurrency(budget, currency)}</span>
        <span className="font-medium">
          {overBudget ? "Budget überschritten!" : `Verbleibend: ${formatCurrency(remaining, currency)}`}
        </span>
      </div>
    </div>
  );
}
