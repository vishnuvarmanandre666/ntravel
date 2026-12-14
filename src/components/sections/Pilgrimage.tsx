import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { bookingHref } from "@/lib/booking";
import Reveal from "../ui/Reveal";

const circuits = [
  { name: "Tirumala – Tiruchanur – Srikalahasti", destination: "Tirupati" },
  { name: "Srisailam – Mahanandi – Ahobilam", destination: "Srisailam" },
  { name: "Vijayawada – Amaravati – Mangalagiri", destination: "Vijayawada" },
  { name: "Thanjavur – Kumbakonam – Rameswaram", destination: "Thanjavur" },
];

export default function Pilgrimage() {
  return (
    <section id="pilgrimage" aria-labelledby="pilgrimage-title" className="relative isolate overflow-hidden py-28 md:py-40">
      <Image data-parallax src="/images/thanjavur.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
      <div className="shell">
        <Reveal className="max-w-xl">
          <p className="eyebrow">Temple & pilgrimage tours</p>
          <h2 id="pilgrimage-title" data-split className="mt-4 font-display text-4xl font-semibold leading-[1.05] md:text-5xl">
            Travel with devotion. Arrive with peace.
          </h2>
          <p className="mt-5 leading-relaxed text-white/75">
            Unhurried yatras with elders in mind: early starts, comfortable seats, clean stays and help planning your darshan.
          </p>
          <ul className="mt-10 space-y-3">
            {circuits.map((c) => (
              <li key={c.name}>
                <Link
                  href={bookingHref({ destination: c.destination, category: "Temple & Pilgrimage Tours" })}
                  className="glass group flex items-center justify-between gap-4 rounded-2xl px-5 py-4 transition-colors hover:border-sun/60"
                >
                  <span className="font-display text-xl">{c.name}</span>
                  <ArrowRight className="size-5 shrink-0 text-sun transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
