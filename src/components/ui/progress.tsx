import { cn } from "@/lib/utils";

interface ProgressProps {
  className?: string;
  indicatorClassName?: string;
  value: number;
}

export function Progress({ className, indicatorClassName, value }: ProgressProps) {
  const clampedValue = Math.max(0, Math.min(100, value));

  return (
    <div
      aria-label="Progresso"
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={clampedValue}
      role="progressbar"
      className={cn("h-3 overflow-hidden rounded-full bg-secondary", className)}
    >
      <div
        className={cn("h-full rounded-full bg-primary transition-all", indicatorClassName)}
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  );
}
