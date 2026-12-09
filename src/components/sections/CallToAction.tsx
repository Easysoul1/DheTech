import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-14 pt-10 sm:px-[30px] sm:pb-16 min-[1340px]:px-0 lg:pb-[60px] lg:pt-[60px]">
        <Reveal>
          <div className="grid overflow-hidden rounded-[24px] bg-mist lg:grid-cols-[minmax(0,438px)_minmax(0,1fr)]">
            <div className="relative min-h-[300px] overflow-hidden bg-green sm:min-h-[380px] lg:min-h-[490px]">
              <Image
                src="/images/cta-student.png"
                alt="A student holding colorful folders and gesturing toward the sign-up options"
                width={1002}
                height={890}
                sizes="(min-width: 1024px) 438px, 100vw"
                className="absolute inset-x-0 bottom-0 h-[92%] w-full object-contain object-bottom"
              />
            </div>

            <div className="flex flex-col justify-center bg-mist p-7 sm:p-10 lg:p-14">
              <h2
                id="cta-heading"
                className="display-2 max-w-[560px] text-ink"
              >
                Building Skills, Engineering Solutions, and Empowering the
                Digital Future
              </h2>
              <p className="mt-5 max-w-[440px] text-[17px] leading-[1.65] text-body">
                More than a training centre — a platform connecting aspiring
                technology professionals with practical learning, while
                helping businesses embrace digital transformation.
              </p>
              <div className="mt-8">
                <Button href="/#program-section">Explore Programmes</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
