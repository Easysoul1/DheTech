import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { aboutCounters } from "@/lib/content";

const pills = [
  { label: "DHETech Academy", tilt: "rotate-0", motion: "" },
  { label: "DHETech Solutions", tilt: "-rotate-2", motion: "float-slower" },
  { label: "DHETech Industrial Training", tilt: "-rotate-1", motion: "" },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-soft py-12 sm:py-16 lg:py-[60px]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_530px] lg:gap-24">
          <Reveal className="max-w-[500px]">
            <h2 id="about-heading" className="display-2 text-ink">
              Bridging Theory and Industry Experience
            </h2>
            <p className="mt-6 max-w-[440px] text-[17px] leading-[1.65] text-body">
              Digital Hosting Engineering (DHETech Nigeria Limited) is a
              technology-driven company established to bridge the gap between
              theoretical computer science education and practical industry
              experience — serving students, graduates, IT trainees, business
              owners, and aspiring technology professionals.
            </p>
            <div className="mt-8">
              <Button href="/#program-section">Explore Programmes</Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="relative aspect-[530/490] overflow-hidden rounded-card bg-ink">
              <Image
                src="/images/about-main.png"
                alt="A smiling DHETech learner against a deep green background"
                fill
                sizes="(min-width: 1024px) 530px, 92vw"
                className="object-cover"
              />

              <div className="absolute bottom-[7%] right-[33%] flex flex-col items-start gap-1.5">
                {pills.map((pill) => (
                  <div
                    key={pill.label}
                    className={`${pill.tilt} ${pill.motion} rounded-pill`}
                  >
                    <span className="inline-flex rounded-pill bg-white px-5 py-3 text-[15px] font-medium text-ink shadow-[0_10px_30px_-18px_rgba(0,59,45,0.7)] sm:px-6 sm:py-3.5 sm:text-[17px]">
                      {pill.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -top-6 left-4 w-[192px] rounded-card bg-white p-4 shadow-[0_24px_60px_-30px_rgba(0,59,45,0.45)] sm:left-6 lg:-left-[104px] lg:top-[167px]">
              <div className="flex items-center gap-0.5" aria-label="9 technology fields">
                {[0, 1, 2, 3].map((star) => (
                  <Image
                    key={star}
                    src="/icons/star.svg"
                    alt=""
                    width={30}
                    height={30}
                    unoptimized
                    className="size-5"
                  />
                ))}
                <Image
                  src="/icons/star-half.svg"
                  alt=""
                  width={30}
                  height={30}
                  unoptimized
                  className="size-5"
                />
              </div>

              <Image
                src="/images/avatars-four-plus.png"
                alt="Three learner avatars and a plus icon"
                width={1447}
                height={512}
                className="mt-4 h-9 w-auto"
              />

              <p className="mt-3 flex items-center gap-2 text-[14px] text-body">
                <Image
                  src="/icons/star.svg"
                  alt=""
                  width={30}
                  height={30}
                  unoptimized
                  className="size-4"
                />
                <span className="text-[15px] font-medium text-ink">9</span>
                Technology Fields
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 border-t border-line pt-10 lg:mt-16">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-0">
            {aboutCounters.map((counter, index) => (
              <div
                key={counter.label}
                className={`flex flex-col ${
                  index === 0
                    ? "md:pr-8"
                    : "md:border-l md:border-line md:pl-8 md:pr-8"
                }`}
              >
                <dd className="order-1 text-[42px] font-medium leading-none tracking-[-0.03em] text-ink sm:text-[52px]">
                  <AnimatedNumber value={counter.value} suffix={counter.suffix} />
                </dd>
                <dt className="order-2 mt-3 text-[15px] text-body sm:text-base">
                  {counter.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
