import About from "@/components/sections/About";
import Booking from "@/components/sections/Booking";
import Categories from "@/components/sections/Categories";
import Destinations from "@/components/sections/Destinations";
import Hero from "@/components/sections/Hero";
import Packages from "@/components/sections/Packages";
import Pilgrimage from "@/components/sections/Pilgrimage";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";

// refresh once a day so past departure dates drop off
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Destinations />
      <Packages />
      <Pilgrimage />
      <About />
      <Services />
      <Testimonials />
      <Booking />
    </>
  );
}
