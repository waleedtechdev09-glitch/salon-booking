import { primaryButton, secondaryButton } from "@/components/ui/styles";
import { SALON } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-cream">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(201,164,92,0.25),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(201,164,92,0.15),transparent_55%)]"
      />
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">Est. 2012</p>
        <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
          Where craft meets <span className="italic text-gold">quiet luxury</span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
          {SALON.tagline} Reserve your visit in under a minute.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#book" className={`${primaryButton} bg-gold text-ink hover:bg-gold-light`}>
            Book an appointment
          </a>
          <a href="#services" className={`${secondaryButton} border-cream/30 text-cream hover:border-gold hover:text-gold`}>
            Explore services
          </a>
        </div>
      </div>
    </section>
  );
}
