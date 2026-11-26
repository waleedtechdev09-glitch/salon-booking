-- =====================================================================
-- Aurea Salon — Supabase schema
-- Run this once in: Supabase Dashboard -> SQL Editor -> New query
-- Then run supabase/seed.sql to load sample services and staff.
-- =====================================================================

create extension if not exists btree_gist;

-- ---------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------
create table if not exists public.services (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  category     text not null,
  description  text,
  duration_min integer not null check (duration_min between 15 and 480),
  price_cents  integer not null check (price_cents >= 0),
  is_active    boolean not null default true,
  sort_order   integer not null default 0,
  created_at   timestamptz not null default now()
);

create table if not exists public.staff (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  role       text not null,
  bio        text,
  is_active  boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Salon-local wall-clock times (no timezone), so a 10:00 slot is always 10:00.
create table if not exists public.bookings (
  id             uuid primary key default gen_random_uuid(),
  service_id     uuid not null references public.services (id),
  staff_id       uuid not null references public.staff (id),
  customer_name  text not null check (char_length(btrim(customer_name)) between 2 and 100),
  customer_email text not null check (customer_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  customer_phone text not null check (char_length(customer_phone) between 6 and 30),
  notes          text check (notes is null or char_length(notes) <= 500),
  starts_at      timestamp not null,
  ends_at        timestamp not null,
  status         text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  created_at     timestamptz not null default now(),
  check (ends_at > starts_at),
  -- A specialist can never be double-booked. Enforced by the database,
  -- so two customers submitting at the same moment cannot both win.
  constraint bookings_no_double_booking exclude using gist (
    staff_id with =,
    tsrange(starts_at, ends_at) with &&
  ) where (status = 'confirmed')
);

create index if not exists bookings_starts_at_idx on public.bookings (starts_at);

-- ---------------------------------------------------------------------
-- Row Level Security
-- Visitors (anon key) may READ services and staff, and INSERT bookings.
-- Nobody can read other customers' bookings from the browser.
-- ---------------------------------------------------------------------
alter table public.services enable row level security;
alter table public.staff    enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "Public read active services" on public.services;
create policy "Public read active services"
  on public.services for select
  to anon, authenticated
  using (is_active);

drop policy if exists "Public read active staff" on public.staff;
create policy "Public read active staff"
  on public.staff for select
  to anon, authenticated
  using (is_active);

drop policy if exists "Public can create confirmed bookings" on public.bookings;
create policy "Public can create confirmed bookings"
  on public.bookings for insert
  to anon, authenticated
  with check (status = 'confirmed');

-- Table privileges. RLS policies only apply once the role also has the
-- underlying GRANT, so both are required for the browser (anon) key.
grant select on public.services to anon, authenticated;
grant select on public.staff    to anon, authenticated;
grant insert on public.bookings to anon, authenticated;

-- ---------------------------------------------------------------------
-- Availability helper
-- Returns only (staff_id, start, end) for one day — no customer data.
-- ---------------------------------------------------------------------
create or replace function public.get_booked_intervals(p_date date)
returns table (staff_id uuid, starts_at timestamp, ends_at timestamp)
language sql
stable
security definer
set search_path = public
as $$
  select b.staff_id, b.starts_at, b.ends_at
  from public.bookings b
  where b.status = 'confirmed'
    and b.starts_at >= p_date::timestamp
    and b.starts_at <  (p_date + 1)::timestamp;
$$;

grant execute on function public.get_booked_intervals(date) to anon, authenticated;
