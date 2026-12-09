import Image from "next/image";
import { IconCheck, IconX } from "@tabler/icons-react";
import { Reveal } from "@/components/ui/Reveal";
import { pricingPlans } from "@/lib/content";

export function Pricing() {
  return (
    <section
      id="pricing-section"
      aria-labelledby="pricing-heading"
      className="bg-soft pb-14 pt-14 sm:pb-16 sm:pt-16 lg:pb-[60px] lg:pt-[120px]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
          <Reveal>
            <h2 id="pricing-heading" className="display-2 max-w-[640px] text-ink">
              Our Three Business Divisions
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="md:max-w-[360px] md:pb-3">
            <p className="text-[17px] leading-[1.65] text-body">
              Three divisions delivering technology training, digital
              solutions, and industrial experience.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {pricingPlans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.08}>
              <article
                className={`flex h-full flex-col rounded-[24px] p-2 ${
                  plan.featured
                    ? "border-2 border-green bg-green"
                    : "border border-line bg-mist"
                }`}
              >
                <div
                  className={`relative rounded-[18px] px-6 py-7 sm:px-7 ${
                    plan.featured ? "bg-green text-white" : "bg-mist text-ink"
                  }`}
                >
                  <h3
                    className={`text-[28px] font-medium leading-tight tracking-[-0.02em] ${
                      plan.featured ? "text-white" : "text-ink"
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <p className="mt-6 flex items-baseline gap-1.5">
                    <span
                      className={`text-[52px] font-medium leading-none tracking-[-0.04em] ${
                        plan.featured ? "text-white" : "text-ink"
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-[16px] ${
                        plan.featured ? "text-white/80" : "text-body"
                      }`}
                    >
                      {plan.cadence}
                    </span>
                  </p>

                  <p
                    className={`mt-6 max-w-[290px] text-[16px] leading-[1.55] ${
                      plan.featured ? "text-white/90" : "text-body"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <a
                    href="/contact"
                    aria-label={`Learn more about ${plan.name}`}
                    className={`absolute right-6 top-[72px] flex size-11 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-0.5 sm:right-7 ${
                      plan.featured
                        ? "bg-white text-green"
                        : "bg-soft text-ink hover:bg-green hover:text-white"
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="size-5"
                    >
                      <path
                        d="M7 17 17 7M9 7h8v8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>

                <div
                  className={`mt-2 flex-1 rounded-[18px] px-6 py-6 sm:px-7 ${
                    plan.featured
                      ? "bg-white"
                      : "border border-line bg-[#e6ece9]"
                  }`}
                >
                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature.label}
                        className={`flex items-center gap-3 text-[15px] leading-snug ${
                          feature.included ? "text-ink" : "text-body/70"
                        }`}
                      >
                        {feature.included ? (
                          <IconCheck
                            aria-hidden="true"
                            className="size-4 shrink-0 text-green"
                            stroke={2.2}
                          />
                        ) : (
                          <IconX
                            aria-hidden="true"
                            className="size-4 shrink-0 text-body/50"
                            stroke={2}
                          />
                        )}
                        <span
                          className={
                            feature.included ? "" : "line-through decoration-body/40"
                          }
                        >
                          {feature.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <p className="flex items-center gap-2 text-sm text-body">
            <Image
              src="/icons/check.svg"
              alt=""
              width={16}
              height={16}
              unoptimized
              className="size-4"
            />
            Launching first: Web Development, Python Programming, UI/UX Design
            and Mobile App Development.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
