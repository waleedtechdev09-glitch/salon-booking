import { formatDuration, formatPrice } from "@/lib/format";
import type { Service } from "@/lib/types";

type Props = {
  services: Service[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function ServiceStep({ services, selectedId, onSelect }: Props) {
  return (
    <fieldset>
      <legend className="font-serif text-2xl text-ink">Choose a service</legend>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {services.map((service) => {
          const selected = service.id === selectedId;
          return (
            <label
              key={service.id}
              className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition focus-within:ring-2 focus-within:ring-gold/50 ${
                selected ? "border-gold bg-gold/10" : "border-ink/10 bg-white hover:border-gold/50"
              }`}
            >
              <input
                type="radio"
                name="service"
                value={service.id}
                checked={selected}
                onChange={() => onSelect(service.id)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  selected ? "border-gold bg-gold" : "border-ink/30"
                }`}
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-3">
                  <span className="font-medium text-ink">{service.name}</span>
                  <span className="shrink-0 text-sm font-medium text-gold">
                    {formatPrice(service.price_cents)}
                  </span>
                </span>
                <span className="mt-1 block text-xs uppercase tracking-widest text-ink/50">
                  {service.category} · {formatDuration(service.duration_min)}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
