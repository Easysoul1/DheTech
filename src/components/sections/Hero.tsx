import Image from "next/image";
import { IconSparkles } from "@tabler/icons-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/Parallax";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#eaf0ef_100%)] pb-16 pt-[124px] sm:pt-[136px] lg:pb-[120px] lg:pt-[140px]"
    >
      {/* Grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,#003B2D_1px,transparent_1px)] [background-size:120px_120px] [background-position:-1px_-1px]"
      />
      {/* Mint radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[180px] bottom-[160px] size-[480px] rounded-full bg-[#d9f0e4]/60 blur-[120px]"
      />
      {/* Right side green radial blurred glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[120px] right-[50%] translate-x-[20%] size-[480px] rounded-full bg-green/10 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1280px] items-start gap-14 px-5 sm:px-[30px] lg:grid-cols-[minmax(0,1fr)_620px] lg:gap-12 min-[1340px]:px-0">
        <div className="flex flex-col">
          <Reveal>
            <h1 id="hero-heading" className="display-1 max-w-[600px] text-ink">
              Building Skills. Engineering Solutions. Creating Opportunities
            </h1>
          </Reveal>

          <Reveal delay={0.08} className="mt-7 max-w-[450px]">
            <p className="lede">
              Digital Hosting Engineering (DHETech Nigeria Limited) bridges the
              gap between theoretical computer science education and practical
              industry experience.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="mt-8">
            <Button href="/#program-section">Explore Programmes</Button>
          </Reveal>

          <Reveal
            delay={0.24}
            className="mt-14 w-full max-w-[360px] lg:mt-auto lg:pt-[120px]"
          >
            <div className="rounded-card border border-white/70 bg-white/75 p-5 shadow-[0_18px_60px_-30px_rgba(0,59,45,0.35)] backdrop-blur-sm">
              <span className="inline-flex items-center gap-2.5 rounded-pill border border-ink/25 px-3 py-1.5 text-[14px] font-medium text-ink">
                <span className="flex size-7 items-center justify-center rounded-full bg-green text-white">
                  <IconSparkles aria-hidden="true" className="size-3.5" stroke={1.8} />
                </span>
                DHETech Nigeria Limited
              </span>
              <p className="mt-7 max-w-[260px] text-[16px] leading-[1.55] text-body">
                Training, industrial experience, and digital solutions for the
                next generation of technology professionals.
              </p>
            </div>
          </Reveal>
        </div>

        <Parallax className="mx-auto w-full max-w-[620px] lg:mx-0" distance={54}>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
            <div className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
              <div className="relative aspect-[296/336] overflow-hidden rounded-card bg-soft">
                <Image
                  src="/images/hero-main.jpg"
                  alt="A Nigerian student working on a laptop outdoors"
                  fill
                  priority
                  sizes="(min-width: 1024px) 300px, 45vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex aspect-[296/176] flex-col justify-between rounded-card bg-green p-4 text-white sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center">
                    {["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg"].map(
                      (avatar, index) => (
                        <span
                          key={avatar}
                          className={`relative size-8 overflow-hidden rounded-full border-2 border-green ${
                            index > 0 ? "-ml-2.5" : ""
                          }`}
                        >
                          <Image
                            src={avatar}
                            alt=""
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </span>
                      ),
                    )}
                  </div>
                  <span className="rounded-pill bg-white px-3 py-1 text-[13px] font-medium text-ink">
                    Mission
                  </span>
                </div>
                <p className="max-w-[240px] text-[14px] leading-[1.45] text-white sm:text-[15px]">
                  &ldquo;Technology education and practical experience,
                  accessible to individuals and businesses.&rdquo;
                </p>
              </div>

              <div className="flex aspect-[296/180] flex-col justify-between rounded-card bg-ink p-4 text-white sm:p-5">
                <p className="text-[38px] font-medium leading-none tracking-[-0.04em] sm:text-[42px]">
                  9
                </p>
                <p className="max-w-[200px] text-[14px] leading-[1.45] text-white/80 sm:text-[15px]">
                  Technology fields to choose from.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:gap-5 lg:gap-6">
              <div className="relative aspect-[296/226] overflow-hidden rounded-card bg-ink">
                <Image
                  src="/images/hero-classroom.jpg"
                  alt="A mentor guiding a learner through code on a laptop in a training room"
                  fill
                  priority
                  sizes="(min-width: 1024px) 300px, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.68)_100%)]" />
                <p className="absolute inset-x-4 bottom-4 text-[15px] font-medium text-white sm:text-[17px]">
                  Practical, Hands-On Learning
                </p>
              </div>

              <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-card bg-soft">
                <Image
                  src="/images/hero-portrait.jpg"
                  alt="A young man learning on a laptop at a table by a window"
                  fill
                  priority
                  sizes="(min-width: 1024px) 300px, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Parallax>
      </div>
    </section>
  );
}
