import { SectionHeading } from "@/components/ui/SectionHeading";
import { initials } from "@/lib/format";
import type { Staff } from "@/lib/types";

export function TeamSection({ staff }: { staff: Staff[] }) {
  return (
    <section id="team" className="scroll-mt-16 bg-white px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Our team"
          title="Meet the artists"
          description="Specialists who work with intention, precision and genuine care."
        />

        <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {staff.map((member) => (
            <li key={member.id} className="text-center">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-gold-light to-gold font-serif text-2xl text-ink shadow-inner">
                {initials(member.name)}
              </div>
              <h3 className="mt-5 font-serif text-xl text-ink">{member.name}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-widest text-gold">{member.role}</p>
              {member.bio && <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-stone">{member.bio}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
