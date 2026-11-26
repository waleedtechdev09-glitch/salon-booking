import { formatDayLabel, formatTime } from "@/lib/time";

type Props = {
  dates: string[];
  date: string;
  onDateChange: (date: string) => void;
  times: string[];
  loading: boolean;
  error: string | null;
  selectedTime: string | null;
  onTimeChange: (time: string) => void;
};

export function DateTimeStep({
  dates,
  date,
  onDateChange,
  times,
  loading,
  error,
  selectedTime,
  onTimeChange,
}: Props) {
  return (
    <div className="space-y-8">
      <div>
        <p className="font-serif text-2xl text-ink">Choose a date</p>
        <div
          role="radiogroup"
          aria-label="Date"
          className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none]"
        >
          {dates.map((d) => {
            const label = formatDayLabel(d);
            const selected = d === date;
            return (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onDateChange(d)}
                className={`flex w-16 shrink-0 flex-col items-center rounded-2xl border py-3 transition ${
                  selected
                    ? "border-gold bg-ink text-cream"
                    : "border-ink/10 bg-white text-ink hover:border-gold/60"
                }`}
              >
                <span className="text-[11px] uppercase tracking-widest opacity-70">{label.weekday}</span>
                <span className="mt-1 font-serif text-xl">{label.day}</span>
                <span className="text-[11px] opacity-70">{label.month}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="font-serif text-2xl text-ink">Choose a time</p>
        <div className="mt-5 min-h-24">
          {loading && (
            <p className="text-sm text-stone" role="status">
              Checking availability…
            </p>
          )}
          {!loading && error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          {!loading && !error && times.length === 0 && (
            <p className="text-sm text-stone">
              No times left on this day. Please try another date.
            </p>
          )}
          {!loading && !error && times.length > 0 && (
            <div role="radiogroup" aria-label="Time" className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {times.map((t) => {
                const selected = t === selectedTime;
                return (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onTimeChange(t)}
                    className={`rounded-xl border px-2 py-3 text-sm transition ${
                      selected
                        ? "border-gold bg-gold text-ink"
                        : "border-ink/10 bg-white text-ink hover:border-gold/60"
                    }`}
                  >
                    {formatTime(t)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
