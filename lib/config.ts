// Central place for salon details. Edit these to match the real business.
export const SALON = {
  name: "Aurea Salon",
  tagline: "Luxury hair, skin and beauty, by appointment.",
  phone: "+1 (555) 010-2030",
  email: "hello@aurea-salon.example",
  address: "123 Boulevard Avenue, Suite 4",
  currency: "USD",
  // IANA timezone the salon operates in (drives "today" and past-slot checks).
  timezone: "UTC",
} as const;

export const BUSINESS_HOURS = {
  /** Opening time, minutes after midnight (10:00). */
  open: 10 * 60,
  /** Closing time, minutes after midnight (20:00). */
  close: 20 * 60,
  /** Slot granularity in minutes. */
  step: 30,
  /** How many days ahead customers can book. */
  bookableDays: 60,
} as const;
