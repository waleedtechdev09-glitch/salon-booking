type Props = { steps: string[]; current: number };

export function StepIndicator({ steps, current }: Props) {
  return (
    <ol className="flex items-center gap-2 sm:gap-4" aria-label="Booking progress">
      {steps.map((label, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={label} className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium transition ${
                active
                  ? "bg-gold text-ink"
                  : done
                    ? "bg-ink text-cream"
                    : "border border-ink/20 text-stone"
              }`}
              aria-current={active ? "step" : undefined}
            >
              {done ? "✓" : index + 1}
            </span>
            <span
              className={`hidden truncate text-sm md:block ${active ? "text-ink" : "text-stone"}`}
            >
              {label}
            </span>
            {index < steps.length - 1 && <span className="h-px flex-1 bg-ink/15" aria-hidden />}
          </li>
        );
      })}
    </ol>
  );
}
