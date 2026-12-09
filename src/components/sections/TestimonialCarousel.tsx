"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { testimonials } from "@/lib/content";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const active = testimonials[index];

  const goTo = (next: number, dir: number) => {
    setDirection(dir);
    setIndex((next + testimonials.length) % testimonials.length);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Vision and mission statements"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") goTo(index - 1, -1);
        if (event.key === "ArrowRight") goTo(index + 1, 1);
      }}
      className="w-full"
    >
      <p className="sr-only" aria-live="polite">
        Testimonial {index + 1} of {testimonials.length}: {active.name}
      </p>

      <div className="relative min-h-[430px] sm:min-h-[470px]">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.figure
            key={index}
            custom={direction}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: direction > 0 ? 48 : -48 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              reduceMotion
                ? undefined
                : { opacity: 0, x: direction > 0 ? -48 : 48 }
            }
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[430px] flex-col rounded-card bg-ink p-6 text-white sm:min-h-[470px] sm:p-8 lg:p-10"
          >
            <blockquote>
              <p className="max-w-[620px] text-[24px] font-medium leading-[1.25] tracking-[-0.02em] text-white sm:text-[28px] lg:text-[32px]">
                &ldquo;{active.eyebrow}&rdquo;
              </p>
              <p className="mt-5 max-w-[600px] text-[16px] leading-[1.6] text-white/75 sm:text-[17px]">
                &ldquo;{active.quote}&rdquo;
              </p>
            </blockquote>

            <div className="mt-8 border-t border-white/15 pt-7">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div className="flex items-end gap-5">
                  <div className="relative h-[116px] w-[96px] shrink-0 overflow-hidden rounded-[14px] bg-white/10 sm:h-[150px] sm:w-[124px]">
                    <Image
                      src={active.avatar}
                      alt={active.name}
                      fill
                      sizes="(min-width: 640px) 124px, 96px"
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <Image
                      src="/icons/quote.svg"
                      alt=""
                      width={24}
                      height={21}
                      unoptimized
                      className="mb-4 h-5 w-auto"
                    />
                    <figcaption>
                      <p className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-white sm:text-[24px]">
                        {active.name}
                      </p>
                      <p className="mt-1 text-[15px] text-white/65 sm:text-[16px]">
                        {active.role}
                      </p>
                    </figcaption>
                  </div>
                </div>

                <ul className="flex flex-wrap items-center gap-2">
                  {active.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-pill border border-white/30 px-3 py-1 text-[13px] text-white/85"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-center gap-2.5 pt-8">
              {testimonials.map((testimonial, dotIndex) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() =>
                    goTo(dotIndex, dotIndex > index ? 1 : -1)
                  }
                  aria-label={`Show testimonial from ${testimonial.name}`}
                  aria-current={dotIndex === index ? "true" : undefined}
                  className={`size-2.5 rounded-full transition-colors focus-visible:outline-white ${
                    dotIndex === index ? "bg-white" : "bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </motion.figure>
        </AnimatePresence>
      </div>
    </div>
  );
}
