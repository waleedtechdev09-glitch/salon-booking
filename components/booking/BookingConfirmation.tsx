import { secondaryButton } from "@/components/ui/styles";
import { formatLongDate, formatTime } from "@/lib/time";
import { SALON } from "@/lib/config";
import type { BookingConfirmation as Confirmation } from "@/lib/types";

type Props = {
  confirmation: Confirmation;
  onReset: () => void;
};

export function BookingConfirmation({ confirmation, onReset }: Props) {
  return (
    <div className="mx-auto max-w-xl text-center" role="status">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-2xl text-ink">
        ✓
      </span>
      <h3 className="mt-6 font-serif text-3xl text-ink">Your appointment is confirmed</h3>
      <p className="mt-3 text-stone">
        Thank you, {confirmation.customerName}. We look forward to welcoming you.
      </p>

      <dl className="mt-8 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white text-left">
        <Row label="Service" value={confirmation.serviceName} />
        <Row label="Specialist" value={confirmation.staffName} />
        <Row label="Date" value={formatLongDate(confirmation.date)} />
        <Row label="Time" value={formatTime(confirmation.time)} />
      </dl>

      <p className="mt-6 text-sm text-stone">
        Need to change it? Call us at{" "}
        <a href={`tel:${SALON.phone.replace(/[^+\d]/g, "")}`} className="text-gold underline-offset-4 hover:underline">
          {SALON.phone}
        </a>
        .
      </p>

      <button type="button" onClick={onReset} className={`${secondaryButton} mt-8`}>
        Book another appointment
      </button>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 px-5 py-4">
      <dt className="text-sm text-stone">{label}</dt>
      <dd className="text-right text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}
