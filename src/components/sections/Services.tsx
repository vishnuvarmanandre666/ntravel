import { BedDouble, Briefcase, Bus, CarTaxiFront, PlaneTakeoff, Route } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const services = [
  { icon: Route, title: "Tailor-made itineraries", text: "Tell us your dates and wishes; we draft the route." },
  { icon: Bus, title: "Coach and vehicle hire", text: "For weddings, pilgrimages, schools and offsites." },
  { icon: CarTaxiFront, title: "Airport and outstation cabs", text: "Sedans and SUVs with drivers." },
  { icon: BedDouble, title: "Hotel arrangements", text: "Stays chosen for location, cleanliness and value." },
  { icon: PlaneTakeoff, title: "Flight and rail assistance", text: "Help lining up tickets with your tour plan." },
  { icon: Briefcase, title: "Corporate and group travel", text: "One coordinator for the whole team." },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-deep/45 py-24 md:py-32">
      <div className="shell">
        <SectionHeading id="services-title" eyebrow="Our services" title="One call, the whole trip." center />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="group bg-night p-8 transition-colors hover:bg-deep">
              <Reveal>
                <Icon className="size-8 text-sun transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} />
                <h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-white/65">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
