import { inputClass, labelClass } from "@/components/ui/styles";

export type DetailsForm = {
  name: string;
  email: string;
  phone: string;
  notes: string;
};

type Props = {
  values: DetailsForm;
  onChange: (field: keyof DetailsForm, value: string) => void;
};

export function DetailsStep({ values, onChange }: Props) {
  return (
    <div>
      <p className="font-serif text-2xl text-ink">Your details</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>Full name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={30}
            value={values.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={labelClass}>Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(e) => onChange("email", e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="notes" className={labelClass}>
            Notes <span className="font-normal text-stone">(optional)</span>
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            maxLength={500}
            value={values.notes}
            onChange={(e) => onChange("notes", e.target.value)}
            placeholder="Allergies, preferences or anything we should know"
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}
