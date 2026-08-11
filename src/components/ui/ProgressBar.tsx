import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  max = 100,
  className,
  colorClassName = "bg-primary",
  trackClassName = "bg-surface-muted",
  size = "md",
}: {
  value: number;
  max?: number;
  className?: string;
  colorClassName?: string;
  trackClassName?: string;
  size?: "sm" | "md" | "lg";
}) {
  const pct = Math.min(100, Math.max(0, (value / (max || 1)) * 100));
  const heights = { sm: "h-1.5", md: "h-2", lg: "h-3" };
  return (
    <div
      className={cn("w-full rounded-full overflow-hidden", heights[size], trackClassName, className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div
        className={cn("h-full rounded-full transition-all duration-500", colorClassName)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
