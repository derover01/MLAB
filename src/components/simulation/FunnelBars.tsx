import { formatNumber } from "@/lib/utils";

export function FunnelBars({
  impressions,
  clicks,
  leads,
  customers,
}: {
  impressions: number;
  clicks: number;
  leads: number;
  customers: number;
}) {
  const stages = [
    { label: "Impressions", value: impressions, opacity: 1 },
    { label: "Clicks", value: clicks, opacity: 0.8 },
    { label: "Leads", value: leads, opacity: 0.6 },
    { label: "Customers", value: customers, opacity: 0.4 },
  ];
  const max = Math.max(impressions, 1);

  return (
    <div className="space-y-2">
      {stages.map((stage) => {
        const widthPct = Math.max((stage.value / max) * 100, 3);
        return (
          <div key={stage.label}>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-foreground-muted">{stage.label}</span>
              <span className="font-medium text-foreground">{formatNumber(stage.value, stage.value < 100 ? 1 : 0)}</span>
            </div>
            <div className="h-3 rounded-full bg-surface-muted overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${widthPct}%`, backgroundColor: "var(--chart-1)", opacity: stage.opacity }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
