"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="faq-section"
      aria-labelledby="faq-heading"
      className="bg-soft py-14 sm:py-16 lg:py-[60px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 sm:px-[30px] lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-10 min-[1340px]:px-0">
        <Reveal className="flex flex-col">
          <h2 id="faq-heading" className="display-2 max-w-[420px] text-ink">
            Frequently Asked Questions
          </h2>

          <div className="mt-auto pt-10 lg:pt-24">
            <p className="max-w-[240px] text-[16px] leading-[1.6] text-body">
              Answers about training, SIWES placements, and our digital
              services.
            </p>
            <div className="mt-6">
              <Button href="/contact">Contact Us</Button>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <Reveal key={faq.question} delay={index * 0.06}>
                <div
                  className={`flex h-full min-h-[250px] flex-col rounded-[24px] p-6 transition-colors duration-300 sm:min-h-[270px] sm:p-7 ${
                    isOpen
                      ? "border border-green/30 bg-[#f4f8f5]"
                      : "border border-transparent bg-[#e2e9e6]"
                  }`}
                >
                  <Image
                    src={faq.icon}
                    alt=""
                    width={32}
                    height={32}
                    unoptimized
                    className="size-8"
                  />

                  <div className={isOpen ? "mt-6" : "mt-auto pt-8"}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? -1 : index)}
                        className="text-left text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-ink transition-colors hover:text-green sm:text-[24px]"
                      >
                        {faq.question}
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="answer"
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            reduceMotion
                              ? undefined
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[340px] pt-4 text-[15px] leading-[1.6] text-body">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
