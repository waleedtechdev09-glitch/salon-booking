"use server";

import { computeOpenSlots, type BookedInterval } from "@/lib/availability";
import { BUSINESS_HOURS } from "@/lib/config";
import { getSupabase } from "@/lib/supabase";
import { addDays, DATE_RE, fromMinutes, nextSlotMinute, salonNow, TIME_RE, toMinutes } from "@/lib/time";
import type { BookingConfirmation, BookingInput } from "@/lib/types";
import { validateBookingInput } from "@/lib/validation";

export type AvailabilityResult = { ok: true; times: string[] } | { ok: false; error: string };
export type BookingResult = { ok: true; confirmation: BookingConfirmation } | { ok: false; error: string };

/** Postgres error code raised by the bookings_no_double_booking constraint. */
const DOUBLE_BOOKING_CODE = "23P01";

function checkDate(date: string): string | null {
  if (!DATE_RE.test(date)) return "Invalid date.";
  const today = salonNow().date;
  const last = addDays(today, BUSINESS_HOURS.bookableDays);
  if (date < today || date > last) return "That date is outside our booking window.";
  return null;
}

/** Loads everything needed to decide availability for one service on one day. */
async function loadDay(serviceId: string, date: string) {
  const supabase = getSupabase();
  const [serviceRes, staffRes, bookedRes] = await Promise.all([
    supabase
      .from("services")
      .select("id, name, duration_min")
      .eq("id", serviceId)
      .eq("is_active", true)
      .maybeSingle(),
    supabase.from("staff").select("id, name").eq("is_active", true).order("sort_order"),
    supabase.rpc("get_booked_intervals", { p_date: date }),
  ]);

  if (serviceRes.error) throw new Error(serviceRes.error.message);
  if (staffRes.error) throw new Error(staffRes.error.message);
  if (bookedRes.error) throw new Error(bookedRes.error.message);

  return {
    service: serviceRes.data as { id: string; name: string; duration_min: number } | null,
    staff: (staffRes.data ?? []) as { id: string; name: string }[],
    booked: (bookedRes.data ?? []) as BookedInterval[],
  };
}

/** Available start times ("HH:MM") for a service on a date. */
export async function getAvailableTimes(
  serviceId: string,
  date: string,
  staffId: string | null,
): Promise<AvailabilityResult> {
  const dateError = checkDate(date);
  if (dateError) return { ok: false, error: dateError };

  try {
    const day = await loadDay(serviceId, date);
    if (!day.service) return { ok: false, error: "That service is no longer available." };

    const staffIds = day.staff.map((s) => s.id).filter((id) => !staffId || id === staffId);
    if (staffIds.length === 0) return { ok: false, error: "That specialist is not available." };

    const now = salonNow();
    const earliestMinute = date === now.date ? nextSlotMinute(now.minutes) : 0;

    const slots = computeOpenSlots({
      durationMin: day.service.duration_min,
      staffIds,
      booked: day.booked,
      earliestMinute,
    });

    return { ok: true, times: [...new Set(slots.map((s) => s.time))] };
  } catch {
    return { ok: false, error: "We could not load availability. Please try again." };
  }
}

/** Creates a booking after re-checking availability on the server. */
export async function createBooking(input: BookingInput): Promise<BookingResult> {
  const validated = validateBookingInput(input);
  if (!validated.ok) return validated;
  const v = validated.value;

  const dateError = checkDate(v.date);
  if (dateError) return { ok: false, error: dateError };
  if (!TIME_RE.test(v.time)) return { ok: false, error: "Invalid time." };

  const startMin = toMinutes(v.time);
  if (
    startMin < BUSINESS_HOURS.open ||
    startMin % BUSINESS_HOURS.step !== 0 ||
    startMin >= BUSINESS_HOURS.close
  ) {
    return { ok: false, error: "That time is outside our opening hours." };
  }

  try {
    const day = await loadDay(v.serviceId, v.date);
    if (!day.service) return { ok: false, error: "That service is no longer available." };

    const endMin = startMin + day.service.duration_min;
    if (endMin > BUSINESS_HOURS.close) {
      return { ok: false, error: "Not enough time before closing for this service." };
    }

    const now = salonNow();
    if (v.date === now.date && startMin < now.minutes) {
      return { ok: false, error: "That time has already passed. Please choose another." };
    }

    const candidates = day.staff.filter((s) => !v.staffId || s.id === v.staffId);
    const startsAt = `${v.date}T${v.time}:00`;
    const endsAt = `${v.date}T${fromMinutes(endMin)}:00`;

    for (const candidate of candidates) {
      const busy = day.booked.some(
        (b) =>
          b.staff_id === candidate.id &&
          toMinutes(b.starts_at.slice(11, 16)) < endMin &&
          toMinutes(b.ends_at.slice(11, 16)) > startMin,
      );
      if (busy) continue;

      const { error } = await getSupabase().from("bookings").insert({
        service_id: day.service.id,
        staff_id: candidate.id,
        customer_name: v.name,
        customer_email: v.email,
        customer_phone: v.phone,
        notes: v.notes || null,
        starts_at: startsAt,
        ends_at: endsAt,
        status: "confirmed",
      });

      if (!error) {
        return {
          ok: true,
          confirmation: {
            serviceName: day.service.name,
            staffName: candidate.name,
            date: v.date,
            time: v.time,
            customerName: v.name,
          },
        };
      }
      // Another customer grabbed this specialist a moment ago: try the next one.
      if (error.code === DOUBLE_BOOKING_CODE) continue;

      return { ok: false, error: "We could not save your booking. Please try again." };
    }

    return { ok: false, error: "That time was just booked. Please choose another time." };
  } catch {
    return { ok: false, error: "We could not save your booking. Please try again." };
  }
}
