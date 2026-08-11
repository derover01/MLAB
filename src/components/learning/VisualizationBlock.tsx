import type { LearningContent } from "@/lib/types";
import { Check, X } from "lucide-react";

interface ComparisonSide {
  label: string;
  price?: string;
  points: string[];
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
  return null;
}
