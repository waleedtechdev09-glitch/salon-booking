import { SALON } from "@/lib/config";

export function Footer() {
  return (
    <footer className="bg-ink text-cream/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl uppercase tracking-[0.25em] text-cream">{SALON.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">{SALON.tagline}</p>
        </div>

        <div className="text-sm leading-relaxed">
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-gold">Visit</p>
          <p>{SALON.address}</p>
          <p className="mt-2">Open daily, 10:00 AM to 8:00 PM</p>
        </div>

        <div className="text-sm leading-relaxed">
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-gold">Contact</p>
          <a href={`tel:${SALON.phone.replace(/[^+\d]/g, "")}`} className="block transition hover:text-gold">
            {SALON.phone}
          </a>
          <a href={`mailto:${SALON.email}`} className="mt-2 block transition hover:text-gold">
            {SALON.email}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-cream/50 sm:px-8">
          © {SALON.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
