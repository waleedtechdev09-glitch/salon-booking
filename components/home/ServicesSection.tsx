import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDuration, formatPrice } from "@/lib/format";
import type { Service } from "@/lib/types";

export function ServicesSection({ services }: { services: Service[] }) {
  const groups = services.reduce<Record<string, Service[]>>((acc, service) => {
    (acc[service.category] ??= []).push(service);
    return acc;
  }, {});

  return (
    <section id="services" className="scroll-mt-16 bg-cream px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="Treatments curated for you"
          description="Every service is tailored in a private consultation. Prices and durations are shown below."
        />

        <div className="mt-16 space-y-14">
          {Object.entries(groups).map(([category, items]) => (
            <div key={category}>
              <h3 className="mb-6 font-serif text-2xl text-ink">{category}</h3>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service) => (
                  <li
                    key={service.id}
                    className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-serif text-lg leading-snug text-ink">{service.name}</h4>
                      <span className="shrink-0 font-medium text-gold">{formatPrice(service.price_cents)}</span>
                    </div>
                    {service.description && (
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">{service.description}</p>
                    )}
                    <p className="mt-5 text-xs uppercase tracking-widest text-ink/60">
                      {formatDuration(service.duration_min)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
