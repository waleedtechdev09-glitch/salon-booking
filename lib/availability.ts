import { BUSINESS_HOURS } from "./config";
import { fromMinutes, toMinutes } from "./time";

/** One row from the get_booked_intervals RPC. Timestamps look like "2026-11-26T10:00:00". */
export type BookedInterval = {
  staff_id: string;
  starts_at: string;
  ends_at: string;
};

export type OpenSlot = { time: string; staffId: string };

const minutesOf = (timestamp: string) => toMinutes(timestamp.slice(11, 16));

/**
 * Pure function: given one day's bookings, list every start time where at
 * least one of `staffIds` is free for the full service duration.
 * The first free staff member is assigned to each slot.
 */
export function computeOpenSlots(args: {
  durationMin: number;
  staffIds: string[];
  booked: BookedInterval[];
  earliestMinute: number;
}): OpenSlot[] {
  const { durationMin, staffIds, booked, earliestMinute } = args;
  const slots: OpenSlot[] = [];

  for (
    let start = BUSINESS_HOURS.open;
    start + durationMin <= BUSINESS_HOURS.close;
    start += BUSINESS_HOURS.step
  ) {
    if (start < earliestMinute) continue;
    const end = start + durationMin;

    const freeStaff = staffIds.find(
      (id) =>
        !booked.some(
          (b) =>
            b.staff_id === id &&
            minutesOf(b.starts_at) < end &&
            minutesOf(b.ends_at) > start,
        ),
    );

    if (freeStaff) slots.push({ time: fromMinutes(start), staffId: freeStaff });
  }

  return slots;
}
