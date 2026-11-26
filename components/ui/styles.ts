// Shared Tailwind class strings so every form control and button looks the same.
export const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-stone " +
  "focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 transition";

export const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-medium " +
  "tracking-wide text-cream transition hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-50";

export const secondaryButton =
  "inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-3 text-sm " +
  "font-medium tracking-wide text-ink transition hover:border-gold hover:text-gold";
