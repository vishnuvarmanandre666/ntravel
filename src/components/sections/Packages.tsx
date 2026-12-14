import { CalendarDays, Check, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatDate, packages, upcoming, type TourPackage } from "@/data/packages";
import { bookingHref } from "@/lib/booking";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

function PackageCard({ p }: { p: TourPackage }) {
  const dates = upcoming(p.dates).slice(0, 3);
  return (
    <article className="group glass flex h-full flex-col overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-2 hover:border-sun/60">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={p.image} alt={p.destination} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-110" />
        <span className="glass absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold">
          <Clock className="size-3.5" /> {p.duration}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{p.destination}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
        <ul className="mt-4 space-y-2 text-sm text-white/75">
          {p.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-sun" />{h}</li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-white/70">
          <CalendarDays className="size-4 text-sun" />
          <span className="sr-only">Available dates:</span>
          {dates.length ? dates.map((d) => <span key={d} className="rounded-full border border-white/15 px-2.5 py-1">{formatDate(d)}</span>) : <span>Dates on request</span>}
        </div>
        <div className="mt-auto pt-6">
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link href={`/packages/${p.slug}`} className="btn btn-ghost !px-3" aria-label={`View Details: ${p.title}`}>View Details</Link>
            <Link href={bookingHref({ destination: p.destination, category: p.category })} className="btn btn-sun !px-3" aria-label={`Book Now: ${p.title}`}>Book Now</Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Packages() {
  return (
    <section id="packages" aria-labelledby="packages-title" className="shell py-24 md:py-32">
      <SectionHeading
        id="packages-title"
        eyebrow="Curated packages"
        title="Journeys ready when you are."
        text="Sample itineraries to start from. Ask us to tailor any of them to your dates and group."
      />
      <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {packages.map((p, i) => (
          <li key={p.slug}>
            <Reveal className="h-full">
              <PackageCard p={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
