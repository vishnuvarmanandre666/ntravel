import Image from "next/image";
import SectionHeading from "../ui/SectionHeading";
import TestimonialSlider from "./TestimonialSlider";

export default function Testimonials() {
  return (
    <section aria-labelledby="stories-title" className="relative isolate overflow-hidden py-24 md:py-32">
      <Image data-parallax src="/images/kashmir.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night via-night/75 to-night" />
      <div className="shell">
        <SectionHeading id="stories-title" eyebrow="Traveller stories" title="Memories that travel home." center />
        <TestimonialSlider />
      </div>
    </section>
  );
}
