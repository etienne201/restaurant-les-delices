import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Specialties } from "@/components/sections/Specialties";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { PracticalInfo } from "@/components/sections/PracticalInfo";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Specialties />
      <Gallery />
      <Testimonials />
      <PracticalInfo />
      <FAQ />
      <CTASection />
    </>
  );
}
