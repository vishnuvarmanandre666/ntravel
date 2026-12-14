import { ArrowUpRight, Briefcase, Bus, Compass, GraduationCap, Heart, Landmark, Map, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { bookingHref } from "@/lib/booking";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const icons = { map: Map, school: GraduationCap, landmark: Landmark, users: Users, briefcase: Briefcase, compass: Compass, heart: Heart, bus: Bus };

export default function Categories() {
  return (
    <section id="tours" aria-labelledby="tours-title" className="shell py-24 md:py-36">
      <SectionHeading
        id="tours-title"
        eyebrow="Ways to travel"
        title="Every kind of journey, beautifully planned."
        text="Choose how you like to travel. We shape the route, the stay and the ride around you."
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:pb-8">
        {categories.map((c, i) => {
          const Icon = icons[c.icon];
          return (
            <li key={c.name} className={i % 2 ? "lg:translate-y-8" : ""}>
              <Reveal>
                <Link href={bookingHref({ category: c.name })} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
                  <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
                  <span className="glass absolute left-4 top-4 grid size-11 place-items-center rounded-full">
                    <Icon className="size-5 text-sand" />
                  </span>
                  <ArrowUpRight className="absolute right-5 top-6 size-5 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display text-2xl font-semibold leading-tight">{c.name}</h3>
                    <p className="mt-2 text-sm text-white/75">{c.blurb}</p>
                    <span className="mt-4 block h-px w-10 bg-sun transition-all duration-500 group-hover:w-full" />
                  </div>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
