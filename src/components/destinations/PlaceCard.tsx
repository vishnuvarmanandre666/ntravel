import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getPlace } from "@/data/places";
import { coverFor } from "@/lib/photos";

export default function PlaceCard({ slug, label }: { slug: string; label: string }) {
  const place = getPlace(slug)!;
  const cover = coverFor(slug);
  return (
    <Link href={`/destinations/${slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-lagoon to-night">
      {cover && (
        <Image src={cover} alt="" fill sizes="(min-width: 1280px) 18rem, (min-width: 768px) 25vw, 50vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-sand">{place.area}</p>
        <h3 className="mt-1 font-display text-xl font-semibold leading-tight md:text-2xl">{label}</h3>
        <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/75 group-hover:text-sand">
          Explore <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
