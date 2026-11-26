"use client";

import { useState } from "react";
import { SALON } from "@/lib/config";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#team", label: "Our Team" },
  { href: "#book", label: "Book" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-serif text-lg uppercase tracking-[0.25em] text-cream">
          {SALON.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-cream/80 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-ink transition hover:bg-gold-light"
          >
            Book now
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
          className="rounded-md p-2 text-cream md:hidden"
        >
          <span className="block text-sm uppercase tracking-widest">{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-gold/20 bg-ink md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-1 px-5 py-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="rounded-lg px-3 py-3 text-base text-cream transition hover:bg-white/5 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
