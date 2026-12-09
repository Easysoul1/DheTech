import { Reveal } from "@/components/ui/Reveal";
import { featureColumns } from "@/lib/content";

const cardBase =
  "flex min-h-[72px] items-center justify-center rounded-[12px] px-6 py-4 text-center text-[17px] font-medium leading-snug md:text-[16px] lg:text-[20px]";

export function Features() {
  return (
    <section
      id="feature-section"
      aria-labelledby="features-heading"
      className="bg-soft pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pb-[120px] lg:pt-[60px]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
        <Reveal className="mx-auto max-w-[720px] text-center">
          <h2 id="features-heading" className="display-2 text-ink">
            Business Technology Solutions and Digital Services
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-[1.65] text-body">
            Many businesses operate without websites, mobile applications, or
            proper digital platforms. We help businesses establish a strong
            digital presence, improve their operations, and compete effectively
            in the modern business environment.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-16">
          <div>
            <h3 className="mb-7 text-center text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-dark md:text-[28px] lg:text-[40px]">
              Digital Services
            </h3>
            <ul className="flex flex-col gap-4">
              {featureColumns[0].items.map((item, index) => (
                <Reveal as="li" key={item} delay={index * 0.035}>
                  <div className={`${cardBase} bg-mist text-ink`}>{item}</div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-7 text-center text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-dark md:text-[28px] lg:text-[40px]">
              Business IT Solutions
            </h3>
            <ul className="flex flex-col gap-4">
              {featureColumns[1].items.map((item, index) => (
                <Reveal as="li" key={item} delay={index * 0.035}>
                  <div className={`${cardBase} bg-green text-white`}>{item}</div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
