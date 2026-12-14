import { ArrowLeft, CalendarDays, Check, Info, MapPin, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PhotoCarousel from "@/components/destinations/PhotoCarousel";
import PlaceCard from "@/components/destinations/PlaceCard";
import { packages } from "@/data/packages";
import { getPlace, places } from "@/data/places";
import { sections } from "@/data/sections";
import { bookingHref, whatsappLink } from "@/lib/booking";
import { photosFor } from "@/lib/photos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => places.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const place = getPlace((await params).slug);
  if (!place) return {};
  const title = `${place.name} tour`;
  const cover = photosFor(place.slug)[0]?.file;
  const images = cover ? [cover] : undefined;
  return {
    title,
    description: place.about,
    alternates: { canonical: `/destinations/${place.slug}` },
    openGraph: { title, description: place.about, url: `/destinations/${place.slug}`, images },
    twitter: { card: "summary_large_image", title, description: place.about, images },
  };
}

export default async function PlacePage({ params }: Props) {
  const place = getPlace((await params).slug);
  if (!place) notFound();

  const mine = sections.filter((s) => s.entries.some((e) => e.slug === place.slug));
  const home = mine[0];
  const related = home.entries.filter((e) => e.slug !== place.slug);
  const at = home.entries.findIndex((e) => e.slug === place.slug);
  const nearby = [...related.slice(at), ...related.slice(0, at)].slice(0, 5);
  const tours = packages.filter((p) => p.destination === place.name);
  const category = mine.some((s) => s.id === "spiritual") ? "Temple & Pilgrimage Tours" : "Domestic Tours";
  const book = bookingHref({ destination: place.name, category });

  return (
    <article>
      <div className="h-[72svh] min-h-[26rem]">
        <PhotoCarousel photos={photosFor(place.slug)} name={place.name} />
      </div>

      <div className="shell grid gap-12 py-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <Link href={`/destinations#${home.id}`} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-sand">
            <ArrowLeft className="size-4" /> {home.title}
          </Link>
          <p className="eyebrow mt-6 flex items-center gap-2"><MapPin className="size-4" /> {place.area}</p>
          <h1 data-split className="mt-3 font-display text-5xl font-semibold md:text-7xl">{place.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{place.about}</p>

          <h2 data-split className="mt-12 font-display text-3xl font-semibold">What to see and do</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {place.highlights.map((h) => (
              <li key={h} className="glass flex gap-3 rounded-2xl p-4 text-sm"><Check className="size-5 shrink-0 text-sun" />{h}</li>
            ))}
          </ul>

          {tours.length > 0 && (
            <>
              <h2 data-split className="mt-12 font-display text-3xl font-semibold">Ready-made itineraries</h2>
              <ul className="mt-5 space-y-3">
                {tours.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/packages/${t.slug}`} className="glass flex justify-between gap-4 rounded-2xl p-5 hover:border-sun/60">
                      <span className="font-display text-xl">{t.title}</span>
                      <span className="shrink-0 text-sm text-sand">{t.duration}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="glass h-fit rounded-[2rem] p-7 lg:sticky lg:top-24">
          <h2 className="flex items-center gap-2 text-sm font-bold"><CalendarDays className="size-4 text-sun" /> Best time to visit</h2>
          <p className="mt-2 font-display text-2xl text-sand">{place.bestTime}</p>
          {place.note && (
            <p className="mt-5 flex gap-2 text-sm text-white/70"><Info className="mt-0.5 size-4 shrink-0 text-coral" />{place.note}</p>
          )}
          <div className="mt-7 grid gap-3">
            <Link href={book} className="btn btn-sun">Book Now</Link>
            <a href={whatsappLink(`Hello NTRAVELS, I would like to plan a trip to ${place.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <MessageCircle className="size-4" /> Ask on WhatsApp
            </a>
          </div>
        </aside>
      </div>

      <div className="shell pb-24">
        <h2 data-split className="font-display text-3xl font-semibold">More in {home.title}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
          {nearby.map((e) => (
            <li key={e.label} data-reveal><PlaceCard slug={e.slug} label={e.label} /></li>
          ))}
        </ul>
      </div>
    </article>
  );
}
