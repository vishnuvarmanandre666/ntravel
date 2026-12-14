import type { Metadata } from "next";
import PlaceCard from "@/components/destinations/PlaceCard";
import { sections } from "@/data/sections";

export const metadata: Metadata = {
  title: "All destinations",
  description: "Explore NTRAVELS destinations across North, South, East, West, North East and Central India, plus spiritual, honeymoon and educational tours.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <div className="shell pt-32 pb-24">
      <p className="eyebrow">Destinations</p>
      <h1 data-split className="mt-4 font-display text-5xl font-semibold md:text-7xl">All of India, section by section.</h1>
      <nav aria-label="Sections" className="mt-8 flex flex-wrap gap-2">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="btn btn-ghost !min-h-10 !px-4 !py-2">{s.title}</a>
        ))}
      </nav>
      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="pt-20">
          <h2 data-split id={`${s.id}-title`} className="border-b border-white/10 pb-4 font-display text-4xl font-semibold">{s.title}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5">
            {s.entries.map((e) => (
              <li key={e.label} data-reveal><PlaceCard slug={e.slug} label={e.label} /></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
