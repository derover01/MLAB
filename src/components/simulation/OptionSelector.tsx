import { cn } from "@/lib/utils";

interface SelectableOption {
  id: string;
  label: string;
  description: string;
}

export function OptionSelector<T extends SelectableOption>({
  options,
  value,
  onChange,
}: {
  options: T[];
  value: string | null;
  onChange: (id: string) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          className={cn(
            "text-left rounded-lg border px-4 py-3 text-sm transition-colors",
            value === option.id
              ? "border-primary bg-primary-soft"
              : "border-border hover:bg-surface-muted",
          )}
        >
          <div className={cn("font-medium", value === option.id ? "text-primary" : "text-foreground")}>
            {option.label}
          </div>
          <div className="text-xs text-foreground-muted mt-0.5">{option.description}</div>
        </button>
      ))}
    </div>
  );
}
