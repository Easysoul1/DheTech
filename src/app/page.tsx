import { Hero } from "@/components/sections/Hero";
import { BrandTicker } from "@/components/sections/BrandTicker";
import { About } from "@/components/sections/About";
import { Programs } from "@/components/sections/Programs";
import { Portfolio } from "@/components/sections/Portfolio";
import { Outcomes } from "@/components/sections/Outcomes";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { CallToAction } from "@/components/sections/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandTicker />
      <About />
      <Programs />
      <Portfolio />
      <Outcomes />
      <Features />
      <Testimonials />
      <Pricing />
      <Faq />
      <CallToAction />
    </>
  );
}
