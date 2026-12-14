import { Award, Bus, Headphones, Map, ShieldCheck, Wallet } from "lucide-react";
import Image from "next/image";
import { categories } from "@/data/categories";
import { packages } from "@/data/packages";
import { places } from "@/data/places";
import { sections } from "@/data/sections";
import Counter from "../ui/Counter";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const reasons = [
  { icon: Award, title: "Experienced travel professionals", text: "People who know the routes, the timings and the small details that matter." },
  { icon: Bus, title: "Comfortable transportation", text: "Well-kept coaches and cabs matched to your group size." },
  { icon: Wallet, title: "Affordable tour packages", text: "Packages shaped around your group and budget, with inclusions explained up front." },
  { icon: Headphones, title: "Reliable customer support", text: "A real person to reach before and during your trip." },
  { icon: Map, title: "Customized travel planning", text: "Change the pace, the stay or the stops to suit you." },
  { icon: ShieldCheck, title: "Safe and convenient journeys", text: "Sensible driving hours, checked stays and planned halts." },
];

export default function About() {
  const stats = [
    { value: places.length, label: "Destinations" },
    { value: categories.length, label: "Ways to travel" },
    { value: packages.length, label: "Curated packages" },
    { value: sections.length, label: "Destination sections" },
  ];
  return (
    <section id="about" aria-labelledby="about-title" className="shell py-24 md:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <SectionHeading
          id="about-title"
          eyebrow="About NTRAVELS"
          title={<>Why travel with <span className="text-sunset">NTRAVELS?</span></>}
          text="We are a Hyderabad-based tours and travel company. From a weekend at Srisailam to a week in Kashmir, our job is to look after the details so you can look out of the window."
        />
        <Reveal className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-white/10">
          <Image data-parallax src="/images/golconda.jpg" alt="Golconda Fort overlooking Hyderabad" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </Reveal>
      </div>

      <dl className="glass mt-16 grid grid-cols-2 gap-y-8 rounded-3xl py-10 text-center md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse px-3">
            <dt className="mt-2 text-xs uppercase tracking-[0.2em] text-white/60">{s.label}</dt>
            <dd className="font-display text-6xl font-semibold text-sand"><Counter value={s.value} /></dd>
          </div>
        ))}
      </dl>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            <Reveal className="group h-full">
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-300 hover:border-sun/50 hover:bg-lagoon/25">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-aqua to-lagoon transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-6 text-sand" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold leading-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
