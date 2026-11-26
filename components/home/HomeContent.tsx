import { connection } from "next/server";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getServices, getStaff } from "@/lib/data";
import { salonNow } from "@/lib/time";
import { ServicesSection } from "./ServicesSection";
import { TeamSection } from "./TeamSection";

/** Data-dependent sections. Rendered per request inside a Suspense boundary. */
export async function HomeContent() {
  // Render per request so the booking date and open slots are always current.
  await connection();
  const [services, staff] = await Promise.all([getServices(), getStaff()]);
  const { date: today } = salonNow();

  return (
    <>
      <ServicesSection services={services} />
      <TeamSection staff={staff} />

      <section id="book" className="scroll-mt-16 bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Reservations"
            title="Book your appointment"
            description="Choose a service, your specialist and a time that suits you."
          />
          <div className="mt-14">
            <BookingWizard services={services} staff={staff} today={today} />
          </div>
        </div>
      </section>
    </>
  );
}

export function HomeContentFallback() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8" role="status" aria-live="polite">
      <div className="mx-auto h-10 w-64 animate-pulse rounded-full bg-ink/10" />
      <div className="mx-auto mt-6 h-4 w-96 max-w-full animate-pulse rounded-full bg-ink/5" />
      <p className="mt-12 text-center text-sm text-stone">Loading our services…</p>
    </div>
  );
}
