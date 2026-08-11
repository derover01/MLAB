import type { FeedbackItem, FeedbackTier } from "@/lib/types";
import { uid } from "@/lib/utils";

export function benchmarkFeedback(
  label: string,
  value: number,
  range: [number, number],
  unit: string,
): FeedbackItem {
  const [low, high] = range;
  let tier: FeedbackTier = "info";
  let body: string;

  if (value > high * 1.3) {
    tier = "perfect";
    body = `${label} liegt bei ${value.toFixed(1)}${unit} und damit deutlich über dem simulierten Branchenbenchmark von ${low}-${high}${unit}. Das ist ein starkes Ergebnis.`;
  } else if (value >= high) {
    tier = "success";
    body = `${label} liegt bei ${value.toFixed(1)}${unit} und damit über dem simulierten Branchenbenchmark von ${low}-${high}${unit}.`;
  } else if (value >= low) {
    tier = "info";
    body = `${label} liegt bei ${value.toFixed(1)}${unit} und damit im erwarteten Bereich (${low}-${high}${unit}).`;
  } else if (value >= low * 0.6) {
    tier = "warning";
    body = `${label} liegt bei ${value.toFixed(1)}${unit} und damit unter dem simulierten Branchenbenchmark von ${low}-${high}${unit}. Hier liegt Optimierungspotenzial.`;
  } else {
    tier = "critical";
    body = `${label} liegt bei ${value.toFixed(1)}${unit} und damit deutlich unter dem simulierten Branchenbenchmark von ${low}-${high}${unit}.`;
  }

  return { id: uid("fb"), tier, title: `${label}: ${value.toFixed(1)}${unit}`, body };
}
