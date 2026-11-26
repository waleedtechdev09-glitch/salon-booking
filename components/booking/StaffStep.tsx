import { initials } from "@/lib/format";
import type { Staff } from "@/lib/types";

export const ANY_STAFF = "any";

type Props = {
  staff: Staff[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function StaffStep({ staff, selectedId, onSelect }: Props) {
  const options = [{ id: ANY_STAFF, name: "Any available specialist", role: "Fastest availability", bio: null }, ...staff];

  return (
    <fieldset>
      <legend className="font-serif text-2xl text-ink">Choose your specialist</legend>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {options.map((member) => {
          const selected = member.id === selectedId;
          const isAny = member.id === ANY_STAFF;
          return (
            <label
              key={member.id}
              className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition focus-within:ring-2 focus-within:ring-gold/50 ${
                selected ? "border-gold bg-gold/10" : "border-ink/10 bg-white hover:border-gold/50"
              }`}
            >
              <input
                type="radio"
                name="staff"
                value={member.id}
                checked={selected}
                onChange={() => onSelect(member.id)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-serif text-sm ${
                  isAny ? "border border-dashed border-gold text-gold" : "bg-gradient-to-br from-gold-light to-gold text-ink"
                }`}
              >
                {isAny ? "✦" : initials(member.name)}
              </span>
              <span className="min-w-0">
                <span className="block font-medium text-ink">{member.name}</span>
                <span className="block text-xs uppercase tracking-widest text-gold">{member.role}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
