import { GraduationCap } from "lucide-react";

export function CoachCard({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary-soft p-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <GraduationCap size={16} />
      </div>
      <div>
        <p className="text-xs font-semibold text-primary mb-0.5">Marketing Coach</p>
        <p className="text-sm text-foreground">{message}</p>
      </div>
    </div>
  );
}
