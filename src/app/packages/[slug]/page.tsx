import { ArrowLeft, CalendarDays, Check, Clock } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, packages, upcoming } from "@/data/packages";
import { bookingHref, whatsappLink } from "@/lib/booking";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 86400;
export const dynamicParams = false;
export const generateStaticParams = () => packages.map((p) => ({ slug: p.slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return packages.find((p) => p.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  if (!p) return {};
  const title = `${p.title} (${p.duration})`;
  const description = `${p.destination} tour: ${p.highlights.join(", ")}.`;
  return {
    title,
    description,
    alternates: { canonical: `/packages/${p.slug}` },
    openGraph: { title, description, url: `/packages/${p.slug}`, images: [p.image] },
    twitter: { card: "summary_large_image", title, description, images: [p.image] },
  };
}

export default async function PackagePage({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  const dates = upcoming(p.dates);
  return (
    <article>
      <header className="relative isolate flex h-[65svh] min-h-96 items-end">
        <Image src={p.image} alt={p.destination} fill sizes="100vw" preload className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/40 to-night/50" />
        <div className="shell pb-12">
          <Link href="/#packages" className="mb-6 inline-flex items-center gap-2 text-sm text-white/75 hover:text-sand">
            <ArrowLeft className="size-4" /> All packages
          </Link>
          <p className="eyebrow">{p.destination}</p>
          <h1 data-split className="mt-3 font-display text-5xl font-semibold md:text-7xl">{p.title}</h1>
          <p className="mt-3 flex items-center gap-2"><Clock className="size-4 text-sun" /> {p.duration}</p>
        </div>
      </header>

      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h2 data-split className="font-display text-3xl font-semibold">Tour highlights</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="glass flex gap-3 rounded-2xl p-4 text-sm"><Check className="size-5 shrink-0 text-sun" />{h}</li>
            ))}
          </ul>
          <h2 data-split className="mt-14 font-display text-3xl font-semibold">Itinerary</h2>
          <ol className="mt-6 border-l border-sun/40">
            {p.itinerary.map((d) => (
              <li key={d.day} className="relative pb-7 pl-7 before:absolute before:-left-[5px] before:top-1.5 before:size-2.5 before:rounded-full before:bg-sun">
                <h3 className="font-bold text-sand">{d.day}</h3>
                <p className="mt-1 text-white/70">{d.plan}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="glass h-fit rounded-[2rem] p-7 lg:sticky lg:top-24">
          <h2 className="flex items-center gap-2 text-sm font-bold"><CalendarDays className="size-4 text-sun" /> Available dates</h2>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {dates.length ? dates.map((d) => <li key={d} className="rounded-full border border-white/20 px-3 py-1">{formatDate(d)}</li>) : <li>On request</li>}
          </ul>
          <div className="mt-7 grid gap-3">
            <Link href={bookingHref({ destination: p.destination, category: p.category })} className="btn btn-sun">Book Now</Link>
            <a href={whatsappLink(`Hello NTRAVELS, please share details of "${p.title}" (${p.duration}).`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Ask on WhatsApp
            </a>
          </div>
          <p className="mt-4 text-xs text-white/50">Dates are indicative and confirmed when you enquire.</p>
        </aside>
      </div>
    </article>
  );
}
