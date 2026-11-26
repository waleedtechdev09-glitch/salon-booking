# Aurea Salon — Booking Website

Next.js 16 + Supabase luxury salon website with an online booking flow.

## Setup

1. **Create the database.** In the Supabase dashboard open *SQL Editor* and run, in order:
   - `supabase/schema.sql` (tables, row-level security, double-booking protection)
   - `supabase/seed.sql` (sample services and staff; edit them later in the Table Editor)
2. **Environment.** `.env` must contain:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
   ```
3. **Run.**
   ```bash
   npm install
   npm run dev     # http://localhost:3000
   npm run build   # production build
   ```

## Customising

- Salon name, contact details, timezone: `lib/config.ts`
- Opening hours, slot length, booking window: `BUSINESS_HOURS` in `lib/config.ts`
- Services, prices and staff: Supabase Table Editor (`services`, `staff`)

## Structure

```
app/
  page.tsx              Home (hero, services, team, booking)
  actions/booking.ts    Server actions: availability + create booking
components/
  layout/               Navbar, Footer
  home/                 Hero, Features, ServicesSection, TeamSection, HomeContent
  booking/              BookingWizard and one component per step
  ui/                   Shared styles and SectionHeading
lib/
  supabase.ts           Supabase client
  data.ts               Services and staff queries
  availability.ts       Pure slot calculation
  validation.ts         Server-side input validation
  time.ts, format.ts    Date/time and price helpers
supabase/
  schema.sql, seed.sql  Database definition
```

## How booking stays safe

- The browser only uses the publishable key. Row-level security lets visitors read active services and staff and insert bookings, but never read other customers' bookings.
- Availability comes from `get_booked_intervals`, which returns only times and staff IDs for a single day.
- The database rejects overlapping bookings for the same specialist (exclusion constraint), so two simultaneous submissions cannot both succeed.
