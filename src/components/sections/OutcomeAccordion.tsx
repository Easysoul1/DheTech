"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";
import { outcomes } from "@/lib/content";

export function OutcomeAccordion() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="mt-8 border-t border-line lg:mt-10">
      {outcomes.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `outcome-panel-${index}`;
        const buttonId = `outcome-button-${index}`;

        return (
          <div key={item.title} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-green lg:py-6"
              >
                <span className="text-[22px] font-medium leading-tight tracking-[-0.02em] text-ink sm:text-[26px] lg:text-[30px]">
                  {item.title}
                </span>
                <IconChevronDown
                  aria-hidden="true"
                  className={`size-6 shrink-0 text-green transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  stroke={2}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="content"
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[520px] pb-6 pr-8 text-[16px] leading-[1.65] text-body">
                    {item.body}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
