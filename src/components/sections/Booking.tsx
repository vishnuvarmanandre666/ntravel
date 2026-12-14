import { Phone } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";
import { site } from "@/data/site";
import BookingForm from "./BookingForm";

export default function Booking() {
  return (
    <section id="booking" aria-labelledby="booking-title" className="relative isolate overflow-hidden py-24 md:py-36">
      <Image data-parallax src="/images/udaipur.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-night via-night/80 to-lagoon/60" />
      <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="eyebrow">Book your journey</p>
          <h2 id="booking-title" data-split className="mt-4 font-display text-4xl font-semibold leading-[1.05] md:text-5xl">Tell us where. We will do the rest.</h2>
          <p className="mt-5 max-w-md text-white/75">Share five details and we will come back with a plan.</p>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn btn-ghost mt-8">
            <Phone className="size-4" /> {site.phone}
          </a>
        </div>
        <Suspense fallback={<div className="glass h-[34rem] animate-pulse rounded-[2rem]" />}>
          <BookingForm />
        </Suspense>
      </div>
    </section>
  );
}
