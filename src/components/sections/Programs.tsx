import {
  IconBrain,
  IconCloud,
  IconCode,
  IconDatabase,
  IconDeviceGamepad,
  IconDevices,
  IconNetwork,
  IconPalette,
  IconShieldLock,
  type TablerIcon,
} from "@tabler/icons-react";
import { Reveal } from "@/components/ui/Reveal";
import { programs } from "@/lib/content";

const programIcons: Record<string, TablerIcon> = {
  code: IconCode,
  brain: IconBrain,
  shield: IconShieldLock,
  database: IconDatabase,
  cloud: IconCloud,
  network: IconNetwork,
  devices: IconDevices,
  palette: IconPalette,
  gamepad: IconDeviceGamepad,
};

export function Programs() {
  return (
    <section
      id="program-section"
      aria-labelledby="program-heading"
      className="bg-soft py-14 sm:py-16 lg:py-[60px]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
          <Reveal>
            <h2 id="program-heading" className="display-2 max-w-[640px] text-ink">
              Our Training and Professional Development Programmes
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="md:max-w-[360px] md:pb-1">
            <p className="text-[17px] leading-[1.65] text-body">
              Structured programmes with hands-on experience, industry-relevant
              skills, practical projects, mentorship, and professional
              development — choose your technology field.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {programs.map((program, index) => {
            const Icon = programIcons[program.icon] ?? IconCode;
            return (
              <Reveal key={program.title} delay={(index % 3) * 0.08}>
                <article className="group flex h-full min-h-[240px] flex-col rounded-card border border-line bg-[#e6efea] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-green/40 hover:bg-mist hover:shadow-[0_30px_60px_-40px_rgba(0,59,45,0.5)] sm:p-8 lg:min-h-[280px]">
                  <span className="flex size-[62px] items-center justify-center rounded-full bg-green text-white transition-transform duration-500 group-hover:scale-105">
                    <Icon aria-hidden="true" className="size-7" stroke={1.8} />
                  </span>

                  <div className="mt-auto pt-10">
                    <h3 className="text-[24px] font-medium leading-tight tracking-[-0.02em] text-ink sm:text-[27px]">
                      {program.title}
                    </h3>
                    <p className="mt-3 max-w-[320px] text-[16px] leading-[1.6] text-body">
                      {program.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
