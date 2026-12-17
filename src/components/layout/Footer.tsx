import Image from "next/image";
import Link from "next/link";
import {
  IconArrowUp,
  IconBrandFacebook,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
} from "@tabler/icons-react";
import { footerColumns, socialLinks } from "@/lib/content";
import { SITE_ADDRESS, SITE_PHONE, SITE_PHONE_DISPLAY } from "@/lib/site";

const socialIcons = {
  facebook: IconBrandFacebook,
  x: IconBrandX,
  linkedin: IconBrandLinkedin,
  youtube: IconBrandYoutube,
} as const;

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-10 pt-16 sm:px-[30px] min-[1340px]:px-0 lg:pb-10 lg:pt-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <div className="max-w-[430px]">
            <Link
              href="/"
              aria-label="DHETech Nigeria Limited home"
              className="inline-block rounded-sm"
            >
              <Image
                src="/logos/dhetech-logo-light.png"
                alt="DHETech"
                width={743}
                height={220}
                className="h-[30px] w-auto sm:h-[34px]"
              />
            </Link>
            <p className="mt-6 max-w-[400px] text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.025em] text-white">
              Building Skills. Engineering Solutions. Creating Opportunities
            </p>
            <address className="mt-6 space-y-1 text-[15px] not-italic leading-[1.6] text-white/75">
              <p>
                {SITE_ADDRESS.streetAddress}
                <br />
                {SITE_ADDRESS.addressLocality}, {SITE_ADDRESS.addressRegion}
              </p>
              <p>
                <a
                  href={`tel:${SITE_PHONE}`}
                  aria-label={`Call DHETech on ${SITE_PHONE_DISPLAY}`}
                  className="underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {SITE_PHONE_DISPLAY}
                </a>
              </p>
            </address>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-14 gap-y-3 sm:gap-x-20"
          >
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-white/50">
                  {column.title}
                </h2>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] text-white/75 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="flex flex-col gap-8 lg:items-end">
            <ul className="flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`DHETech on ${social.label}`}
                      className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
                    >
                      <Icon aria-hidden="true" className="size-[18px]" stroke={1.6} />
                    </a>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/#top"
              className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              Back To Top
              <span className="flex size-9 items-center justify-center rounded-full border border-white/20">
                <IconArrowUp aria-hidden="true" className="size-4" stroke={1.8} />
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 lg:mt-16">
          <div className="flex flex-col gap-2 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © 2026 Digital Hosting Engineering (DHETech Nigeria Limited). All
              rights reserved.
            </p>
            <p>
              Building Skills, Engineering Solutions, and Empowering the
              Digital Future.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
