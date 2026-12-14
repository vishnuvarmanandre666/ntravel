import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { sections } from "@/data/sections";
import PlaceCard from "../destinations/PlaceCard";
import SectionTabs from "../destinations/SectionTabs";
import SectionHeading from "../ui/SectionHeading";

const PREVIEW = 10;

export default function Destinations() {
  return (
    <section id="destinations" aria-labelledby="destinations-title" className="bg-gradient-to-b from-transparent via-deep/70 to-transparent py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          id="destinations-title"
          eyebrow="Destinations"
          title="Where will the road take you?"
          text="Choose a region, open a place to see its photographs and highlights, then book your journey."
        />
        <SectionTabs
          tabs={sections.map((s) => ({
            id: s.id,
            title: s.title,
            content: (
              <>
                <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5">
                  {s.entries.slice(0, PREVIEW).map((e) => (
                    <li key={e.label}><PlaceCard slug={e.slug} label={e.label} /></li>
                  ))}
                </ul>
                <div className="mt-8 text-center">
                  <Link href={`/destinations#${s.id}`} className="btn btn-ghost">
                    View all {s.entries.length} in {s.title} <ArrowRight className="size-4" />
                  </Link>
                </div>
              </>
            ),
          }))}
        />
      </div>
    </section>
  );
}
