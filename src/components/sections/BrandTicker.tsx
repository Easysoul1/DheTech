import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";

const logos = [
  { src: "/logos/logoipsum-1.svg", width: 164, height: 40 },
  { src: "/logos/logoipsum-2.svg", width: 155, height: 40 },
  { src: "/logos/logoipsum-3.svg", width: 135, height: 40 },
  { src: "/logos/logoipsum-4.svg", width: 187, height: 40 },
  { src: "/logos/logoipsum-5.svg", width: 192, height: 40 },
];

function LogoRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden ? "true" : undefined}
      className="flex shrink-0 items-center gap-16 pr-16 sm:gap-20 sm:pr-20 lg:gap-[100px] lg:pr-[100px]"
    >
      {logos.map((logo) => (
        <li key={logo.src} className="shrink-0">
          <Image
            src={logo.src}
            alt={hidden ? "" : "Logoipsum customer logo"}
            width={logo.width}
            height={logo.height}
            unoptimized
            className="h-8 w-auto opacity-75 sm:h-9 lg:h-10"
          />
        </li>
      ))}
    </ul>
  );
}

export function BrandTicker() {
  return (
    <section aria-labelledby="brand-heading" className="bg-white pb-10 pt-14 sm:pb-14 lg:pb-[60px] lg:pt-[120px]">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
        <Reveal>
          <p
            id="brand-heading"
            className="text-center text-[17px] leading-relaxed text-body"
          >
            DHETech Academy · DHETech Solutions · DHETech Industrial Training
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-6">
          <div
            className="marquee relative overflow-hidden rounded-[10px] bg-mist py-7"
            style={
              {
                maskImage:
                  "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
              } as CSSProperties
            }
          >
            <div className="marquee-track" style={{ "--marquee-duration": "48s" } as CSSProperties}>
              <LogoRow />
              <LogoRow hidden />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
