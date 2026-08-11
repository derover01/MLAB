import type { FeedbackTier } from "@/lib/types";
import { AlertTriangle, CheckCircle2, Info, Sparkles, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const TIER_CONFIG: Record<
  FeedbackTier,
  { icon: typeof Info; bg: string; text: string; border: string; label: string }
> = {
  critical: { icon: XCircle, bg: "bg-danger-soft", text: "text-danger", border: "border-danger/30", label: "Kritisches Problem" },
  warning: { icon: AlertTriangle, bg: "bg-warning-soft", text: "text-warning", border: "border-warning/30", label: "Achtung" },
  info: { icon: Info, bg: "bg-info-soft", text: "text-info", border: "border-info/30", label: "Hinweis" },
  success: { icon: CheckCircle2, bg: "bg-success-soft", text: "text-success", border: "border-success/30", label: "Starke Entscheidung" },
  perfect: { icon: Sparkles, bg: "bg-perfect-soft", text: "text-perfect", border: "border-perfect/30", label: "Excellent Choice" },
};

export function FeedbackCard({
  tier,
  title,
  body,
  className,
}: {
  tier: FeedbackTier;
  title: string;
  body: string;
  className?: string;
}) {
  const config = TIER_CONFIG[tier];
  const Icon = config.icon;
  return (
    <div className={cn("rounded-xl border p-4 flex gap-3", config.bg, config.border, className)}>
      <Icon size={18} className={cn("shrink-0 mt-0.5", config.text)} />
      <div>
        <p className={cn("text-xs font-semibold uppercase tracking-wide mb-0.5", config.text)}>
          {config.label}
        </p>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-sm text-foreground-muted mt-1">{body}</p>
      </div>
    </div>
  );
}
