import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";

export function Testimonials() {
  return (
    <section
      id="testimonials-section"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-soft py-14 sm:py-16 lg:py-[120px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:url('/images/grid-testimonials.png')] [background-position:center] [background-size:cover]"
      />

      <div className="relative mx-auto grid w-full max-w-[1280px] gap-10 px-5 sm:px-[30px] lg:grid-cols-[minmax(0,490px)_minmax(0,1fr)] lg:gap-8 min-[1340px]:px-0">
        <Reveal className="flex flex-col">
          <h2 id="testimonials-heading" className="display-2 max-w-[460px] text-ink">
            Our Vision and Mission
          </h2>
          <p className="mt-5 max-w-[380px] text-[17px] leading-[1.65] text-body">
            The purpose driving everything we build at DHETech Nigeria
            Limited.
          </p>
          <div className="mt-8 lg:mt-auto lg:pt-20">
            <Button href="/#program-section">Explore Programmes</Button>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <TestimonialCarousel />
        </Reveal>
      </div>
    </section>
  );
}
