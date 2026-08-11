"use client";

import { useState } from "react";
import type { LearningContent } from "@/lib/types";
import { Check, X } from "lucide-react";
import { formatNumber, safeDiv } from "@/lib/utils";

interface ComparisonSide {
  label: string;
  price?: string;
  points: string[];
}

interface FormulaSpec {
  title: string;
  formulaLabel: string;
  aLabel: string;
  aDefault: number;
  bLabel: string;
  bDefault: number;
  computeType: "percentage" | "ratio" | "perMille";
  resultLabel: string;
  resultSuffix: string;
}

interface FunnelSpec {
  title: string;
  stages: { label: string; value: number }[];
}

function computeResult(a: number, b: number, type: FormulaSpec["computeType"]): number {
  if (type === "percentage") return safeDiv(a, b) * 100;
  if (type === "perMille") return safeDiv(a, b) * 1000;
  return safeDiv(a, b);
}

function FormulaCalculator({ spec }: { spec: FormulaSpec }) {
  const [a, setA] = useState(spec.aDefault);
  const [b, setB] = useState(spec.bDefault);
  const result = computeResult(a, b, spec.computeType);

  return (
    <div>
      <p className="text-sm font-medium text-foreground mb-1">{spec.title}</p>
      <p className="text-xs font-mono text-primary bg-primary-soft rounded px-2 py-1 inline-block mb-4">
        {spec.formulaLabel}
      </p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <label className="block">
          <span className="text-xs font-medium text-foreground-muted">{spec.aLabel}</span>
          <input
            type="number"
            value={a}
            onChange={(e) => setA(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-foreground-muted">{spec.bLabel}</span>
          <input
            type="number"
            value={b}
            onChange={(e) => setB(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </label>
      </div>
      <div className="rounded-lg bg-primary-soft px-4 py-3 text-center">
        <p className="text-2xl font-semibold text-primary">
          {formatNumber(result, spec.computeType === "ratio" ? 2 : 1)}
          {spec.resultSuffix}
        </p>
        <p className="text-xs text-foreground-muted mt-0.5">{spec.resultLabel}</p>
      </div>
    </div>
  );
}

function FunnelPreview({ spec }: { spec: FunnelSpec }) {
  const max = Math.max(...spec.stages.map((s) => s.value), 1);
  return (
    <div>
      <p className="text-sm font-medium text-foreground mb-3">{spec.title}</p>
      <div className="space-y-2">
        {spec.stages.map((stage, i) => {
          const widthPct = Math.max((stage.value / max) * 100, 6);
          const opacity = 1 - i * (0.6 / Math.max(spec.stages.length - 1, 1));
          return (
            <div key={stage.label}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-foreground-muted">{stage.label}</span>
                <span className="font-medium text-foreground">{formatNumber(stage.value)}</span>
              </div>
              <div className="h-3 rounded-full bg-surface-muted overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${widthPct}%`, backgroundColor: "var(--chart-1)", opacity }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function VisualizationBlock({ visualization }: { visualization: NonNullable<LearningContent["visualization"]> }) {
  if (visualization.kind === "comparison") {
    const data = visualization.data as { title: string; left: ComparisonSide; right: ComparisonSide };
    return (
      <div>
        <p className="text-sm font-medium text-foreground mb-3">{data.title}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[data.left, data.right].map((side, i) => (
            <div key={side.label} className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-foreground">{side.label}</p>
                {side.price && (
                  <span className="text-sm font-semibold text-primary">{side.price}</span>
                )}
              </div>
              <ul className="space-y-1.5">
                {side.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs text-foreground-muted">
                    {i === 0 ? (
                      <X size={13} className="text-danger shrink-0 mt-0.5" />
                    ) : (
                      <Check size={13} className="text-success shrink-0 mt-0.5" />
                    )}
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visualization.kind === "formula") {
    return <FormulaCalculator spec={visualization.data as unknown as FormulaSpec} />;
  }

  if (visualization.kind === "funnel") {
    return <FunnelPreview spec={visualization.data as unknown as FunnelSpec} />;
  }

  return null;
}
