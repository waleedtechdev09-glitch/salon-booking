"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { createBooking, getAvailableTimes } from "@/app/actions/booking";
import { primaryButton, secondaryButton } from "@/components/ui/styles";
import { addDays } from "@/lib/time";
import type { BookingConfirmation as Confirmation, Service, Staff } from "@/lib/types";
import { BookingConfirmation } from "./BookingConfirmation";
import { BookingSummary } from "./BookingSummary";
import { DateTimeStep } from "./DateTimeStep";
import { DetailsStep, type DetailsForm } from "./DetailsStep";
import { ANY_STAFF, StaffStep } from "./StaffStep";
import { ServiceStep } from "./ServiceStep";
import { StepIndicator } from "./StepIndicator";

const STEPS = ["Service", "Specialist", "Date & time", "Your details"];
const DATE_OPTIONS = 14;

type Props = {
  services: Service[];
  staff: Staff[];
  /** Today's date in the salon's timezone, "YYYY-MM-DD". */
  today: string;
};

export function BookingWizard({ services, staff, today }: Props) {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [staffChoice, setStaffChoice] = useState<string>(ANY_STAFF);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState<DetailsForm>({ name: "", email: "", phone: "", notes: "" });

  // Availability results, tagged with the request key they belong to.
  const [timesState, setTimesState] = useState<{ key: string; times: string[]; error: string | null } | null>(null);

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [isSubmitting, startSubmit] = useTransition();

  const dates = useMemo(
    () => Array.from({ length: DATE_OPTIONS }, (_, i) => addDays(today, i)),
    [today],
  );
  const service = services.find((s) => s.id === serviceId) ?? null;
  const staffMember = staff.find((s) => s.id === staffChoice) ?? null;
  const staffName = staffChoice === ANY_STAFF ? "Any available specialist" : staffMember?.name ?? null;

  // Key identifying the availability request for the current selections (null when not on the time step).
  const timesKey = step === 2 && serviceId ? `${serviceId}|${staffChoice}|${date}` : null;

  // Load open times whenever the service, specialist or date changes on the time step.
  useEffect(() => {
    if (!timesKey || !serviceId) return;
    let active = true;

    getAvailableTimes(serviceId, date, staffChoice === ANY_STAFF ? null : staffChoice).then((res) => {
      if (!active) return;
      setTimesState({ key: timesKey, times: res.ok ? res.times : [], error: res.ok ? null : res.error });
      if (res.ok) {
        // Keep the chosen time only if it is still open.
        setTime((current) => (current && res.times.includes(current) ? current : null));
      }
    });

    return () => {
      active = false;
    };
  }, [timesKey, serviceId, date, staffChoice]);

  const currentTimes = timesState && timesKey && timesState.key === timesKey ? timesState : null;
  const timesLoading = timesKey !== null && currentTimes === null;
  const times = currentTimes?.times ?? [];
  const timesError = currentTimes?.error ?? null;

  const canContinue = (() => {
    switch (step) {
      case 0:
        return serviceId !== null;
      case 1:
        return true;
      case 2:
        return time !== null && !timesLoading && !timesError;
      case 3:
        return details.name.trim().length > 1 && details.email.includes("@") && details.phone.trim().length > 5;
      default:
        return false;
    }
  })();

  function handleSubmit() {
    if (!service || !time) return;
    setSubmitError(null);
    startSubmit(async () => {
      const result = await createBooking({
        serviceId: service.id,
        staffId: staffChoice === ANY_STAFF ? null : staffChoice,
        date,
        time,
        ...details,
      });
      if (result.ok) {
        setConfirmation(result.confirmation);
      } else {
        setSubmitError(result.error);
        // If the slot was taken, send the customer back to pick another time.
        if (result.error.includes("just booked") || result.error.includes("passed")) {
          setTime(null);
          setStep(2);
        }
      }
    });
  }

  function reset() {
    setConfirmation(null);
    setStep(0);
    setServiceId(null);
    setStaffChoice(ANY_STAFF);
    setDate(today);
    setTime(null);
    setDetails({ name: "", email: "", phone: "", notes: "" });
    setSubmitError(null);
  }

  if (confirmation) {
    return <BookingConfirmation confirmation={confirmation} onReset={reset} />;
  }

  const isLast = step === STEPS.length - 1;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
      <div className="min-w-0">
        <StepIndicator steps={STEPS} current={step} />

        <div className="mt-10 min-h-[320px]">
          {step === 0 && (
            <ServiceStep
              services={services}
              selectedId={serviceId}
              onSelect={(id) => {
                setServiceId(id);
                setTime(null);
              }}
            />
          )}

          {step === 1 && (
            <StaffStep
              staff={staff}
              selectedId={staffChoice}
              onSelect={(id) => {
                setStaffChoice(id);
                setTime(null);
              }}
            />
          )}

          {step === 2 && (
            <DateTimeStep
              dates={dates}
              date={date}
              onDateChange={(d) => {
                setDate(d);
                setTime(null);
              }}
              times={times}
              loading={timesLoading}
              error={timesError}
              selectedTime={time}
              onTimeChange={setTime}
            />
          )}

          {step === 3 && (
            <DetailsStep
              values={details}
              onChange={(field, value) => setDetails((prev) => ({ ...prev, [field]: value }))}
            />
          )}
        </div>

        {submitError && (
          <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
            {submitError}
          </p>
        )}

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-ink/10 pt-6">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0 || isSubmitting}
            className={`${secondaryButton} ${step === 0 ? "invisible" : ""}`}
          >
            Back
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canContinue || isSubmitting}
              className={primaryButton}
            >
              {isSubmitting ? "Confirming…" : "Confirm booking"}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canContinue}
              className={primaryButton}
            >
              Continue
            </button>
          )}
        </div>
      </div>

      <BookingSummary
        service={service}
        staffName={step >= 1 ? staffName : null}
        date={step >= 2 ? date : ""}
        time={time}
      />
    </div>
  );
}
