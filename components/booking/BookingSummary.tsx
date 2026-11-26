import { formatLongDate, formatTime } from "@/lib/time";
import { formatDuration, formatPrice } from "@/lib/format";
import type { Service } from "@/lib/types";

type Props = {
  service: Service | null;
  staffName: string | null;
  date: string;
  time: string | null;
};

export function BookingSummary({ service, staffName, date, time }: Props) {
  const rows: [string, string | null][] = [
    ["Service", service?.name ?? null],
    ["Specialist", staffName],
    ["Date", date ? formatLongDate(date) : null],
    ["Time", time ? formatTime(time) : null],
  ];

  return (
    <aside className="rounded-2xl bg-ink p-6 text-cream lg:sticky lg:top-24">
      <p className="text-xs uppercase tracking-[0.3em] text-gold">Your booking</p>
      <dl className="mt-5 space-y-4">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-white/10 pb-3 last:border-0">
            <dt className="text-sm text-cream/60">{label}</dt>
            <dd className="text-right text-sm">{value ?? <span className="text-cream/30">Not selected</span>}</dd>
          </div>
        ))}
      </dl>
      {service && (
        <div className="mt-6 flex items-end justify-between">
          <span className="text-xs text-cream/60">{formatDuration(service.duration_min)}</span>
          <span className="font-serif text-2xl text-gold">{formatPrice(service.price_cents)}</span>
        </div>
      )}
    </aside>
  );
}
