import type { BookingInput } from "./types";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/**
 * Validates and normalises booking input. Returns the cleaned input, or an
 * error message. Runs on the server, so the browser cannot skip it.
 */
export function validateBookingInput(
  input: BookingInput,
): { ok: true; value: BookingInput } | { ok: false; error: string } {
  const value: BookingInput = {
    ...input,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone.trim(),
    notes: input.notes.trim(),
  };

  if (!value.serviceId) return { ok: false, error: "Please choose a service." };
  if (value.name.length < 2 || value.name.length > 100) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (!EMAIL_RE.test(value.email) || value.email.length > 254) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  const digits = value.phone.replace(/\D/g, "");
  if (digits.length < 6 || value.phone.length > 30) {
    return { ok: false, error: "Please enter a valid phone number." };
  }
  if (value.notes.length > 500) {
    return { ok: false, error: "Notes must be 500 characters or fewer." };
  }

  return { ok: true, value };
}
