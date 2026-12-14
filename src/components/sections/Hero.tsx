import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { bookingHref } from "@/lib/booking";
import HeroExperience from "./HeroExperience";

export default function Hero() {
  const chapters = [
    <div key="welcome">
      <p className="eyebrow">NTRAVELS · Hyderabad</p>
      <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
        Your Journey <span className="text-sunset">Begins Here.</span>
      </h1>
      <p className="mt-5 text-lg font-semibold tracking-wide md:text-xl">Discover India. Experience More.</p>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 md:text-base">
        Explore breathtaking destinations, divine pilgrimages, unforgettable holidays and comfortable journeys with NTRAVELS.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/#packages" className="btn btn-sun">Explore Tours <ArrowRight className="size-4" /></Link>
        <Link href="/#booking" className="btn btn-ghost">Book Your Journey</Link>
      </div>
    </div>,
    <div key="road">
      <p className="eyebrow">On the road</p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">Travel in comfort, all the way.</h2>
      <p className="mt-5 max-w-md leading-relaxed text-white/75">
        Luxury coaches, Tempo Travellers, SUVs and sedans, so the drive is part of the holiday.
      </p>
      <Link href="/#booking" className="btn btn-ghost mt-8">Enquire about vehicles <ArrowRight className="size-4" /></Link>
    </div>,
    <div key="sea">
      <p className="eyebrow">Beach escapes</p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">Out to the blue water.</h2>
      <p className="mt-5 max-w-md leading-relaxed text-white/80">
        Goa, Andaman, Kerala: soft sand, clear water and slow afternoons by the sea.
      </p>
      <Link href={bookingHref({ destination: "Goa" })} className="btn btn-sun mt-8">Plan a beach trip <ArrowRight className="size-4" /></Link>
    </div>,
  ];
  return <HeroExperience chapters={chapters} />;
}
