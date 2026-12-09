import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { portfolio } from "@/lib/content";

function CardGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden ? "true" : undefined}
      className="flex shrink-0 items-stretch gap-5 pr-5 lg:gap-6 lg:pr-6"
    >
      {portfolio.map((item) => (
        <li
          key={`${item.title}-${hidden ? "clone" : "main"}`}
          className="w-[300px] shrink-0 sm:w-[380px] lg:w-[488px]"
        >
          <figure>
            <div className="relative aspect-[488/330] overflow-hidden rounded-card bg-soft">
              <Image
                src={item.image}
                alt={hidden ? "" : item.alt}
                fill
                sizes="(min-width: 1024px) 488px, (min-width: 640px) 380px, 300px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-4 rounded-card bg-[#e3eae7] p-5 sm:p-6">
              <p className="text-[14px] text-body">{item.caption}</p>
              <p className="mt-1 text-[24px] font-medium leading-tight tracking-[-0.02em] text-ink sm:text-[28px]">
                {item.title}
              </p>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function Portfolio() {
  return (
    <section
      id="course-section"
      aria-labelledby="portfolio-heading"
      className="bg-soft py-14 sm:py-16 lg:py-[60px]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
          <Reveal>
            <h2
              id="portfolio-heading"
              className="display-2 max-w-[640px] text-ink"
            >
              Industrial Training (SIWES/IT) Opportunities
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="md:max-w-[340px] md:pb-1">
            <p className="text-[17px] leading-[1.65] text-body">
              Structured industrial training where students gain practical
              skills, real-life project experience, and professional guidance.
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.12} className="mt-10 lg:mt-12">
        <div className="marquee relative overflow-hidden">
          <div
            className="marquee-track pl-5 sm:pl-6 lg:pl-[max(0px,calc((100vw-1280px)/2))]"
            style={{ "--marquee-duration": "64s" } as CSSProperties}
          >
            <CardGroup />
            <CardGroup hidden />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
