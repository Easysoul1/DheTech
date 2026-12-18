import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { OutcomeAccordion } from "@/components/sections/OutcomeAccordion";

export function Outcomes() {
  return (
    <section
      id="outcomes-section"
      aria-labelledby="outcomes-heading"
      className="bg-soft py-14 sm:py-16 lg:py-[60px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-10 px-5 sm:px-[30px] lg:grid-cols-[minmax(0,612px)_minmax(0,1fr)] lg:gap-[60px] min-[1340px]:px-0">
        <Reveal>
          <div className="relative aspect-[612/548] overflow-hidden rounded-card bg-soft">
            <Image
              src="/images/outcomes-classroom.jpg"
              alt="A learner writing code on a laptop during a training session"
              fill
              sizes="(min-width: 1024px) 612px, 92vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 id="outcomes-heading" className="display-2 max-w-[560px] text-ink">
            Our Business Model and Revenue Generation
          </h2>
          <OutcomeAccordion />
        </Reveal>
      </div>
    </section>
  );
}
