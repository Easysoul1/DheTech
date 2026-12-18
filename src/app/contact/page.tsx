import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  IconBrandFacebook,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
  IconClock,
  IconMail,
  IconMapPin,
  IconMessageCircle,
  IconPhone,
} from "@tabler/icons-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { socialLinks } from "@/lib/content";
import {
  SITE_ADDRESS_DISPLAY,
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
} from "@/lib/site";

const contactDescription =
  "Contact DHETech Nigeria Limited about training programmes, SIWES industrial training, business digital solutions, or partnerships. We reply to every message within one business day.";

export const metadata: Metadata = {
  title: "Contact Us",
  description: contactDescription,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | DHETech",
    description: contactDescription,
    url: "/contact",
    siteName: "DHETech Nigeria Limited",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "DHETech Nigeria Limited logo — Building Skills. Engineering Solutions. Creating Opportunities",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | DHETech",
    description: contactDescription,
    images: ["/images/og-image.jpg"],
  },
};

const socialIcons = {
  facebook: IconBrandFacebook,
  x: IconBrandX,
  linkedin: IconBrandLinkedin,
  youtube: IconBrandYoutube,
} as const;

const supportPoints = [
  {
    icon: IconMail,
    title: "Email us",
    body: "info@dhetech.com.ng",
    href: "mailto:info@dhetech.com.ng",
  },
  {
    icon: IconPhone,
    title: "Call us",
    body: SITE_PHONE_DISPLAY,
    href: `tel:${SITE_PHONE}`,
  },
  {
    icon: IconMapPin,
    title: "Visit us",
    body: SITE_ADDRESS_DISPLAY,
  },
  {
    icon: IconClock,
    title: "Response time",
    body: "Within one business day, Monday to Friday.",
  },
  {
    icon: IconMessageCircle,
    title: "Training or SIWES enquiry?",
    body: "Tell us which programme or placement you are interested in so we can guide you faster.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section
        aria-labelledby="contact-heading"
        className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#eaf0ef_100%)] pb-16 pt-[136px] sm:pt-[152px] lg:pb-24 lg:pt-[180px]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/grid-hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.06]"
          />
          <div className="absolute -right-24 top-10 size-[420px] rounded-full bg-green/10 blur-[120px]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-[1280px] items-end gap-10 px-5 sm:px-[30px] lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16 min-[1340px]:px-0">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-pill border border-line bg-white/70 px-4 py-2 text-[14px] font-medium text-ink backdrop-blur-sm">
              <span className="size-2 rounded-full bg-green" aria-hidden="true" />
              Contact DHETech
            </p>
            <h1 id="contact-heading" className="display-1 mt-6 max-w-[640px] text-ink">
              Get in Touch with DHETech
            </h1>
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.65] text-body">
              Questions about a training programme, a SIWES placement, or taking
              your business digital? Send us a note and a real person on the
              DHETech team will get back to you.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="hidden lg:block">
            <div className="relative aspect-[420/300] overflow-hidden rounded-[20px] bg-ink">
              <Image
                src="/images/hero-classroom.jpg"
                alt="A mentor guiding a learner through code on a laptop in a DHETech training room"
                fill
                sizes="420px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="contact-form-heading" className="bg-soft pb-16 pt-8 sm:pb-20 lg:pb-24">
        <div className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 sm:px-[30px] lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-16 min-[1340px]:px-0">
          <Reveal>
            <h2
              id="contact-form-heading"
              className="display-3 max-w-[320px] text-ink"
            >
              We&apos;re here to help
            </h2>
            <p className="mt-4 max-w-[320px] text-[16px] leading-[1.65] text-body">
              Choose the topic that fits best so your message reaches the right
              team.
            </p>

            <ul className="mt-8 space-y-7">
              {supportPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <li key={point.title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink">
                      <Icon aria-hidden="true" className="size-5" stroke={1.7} />
                    </span>
                    <div>
                      <p className="text-[15px] font-medium text-ink">
                        {point.title}
                      </p>
                      {point.href ? (
                        <a
                          href={point.href}
                          className="mt-1 inline-block text-[15px] text-green underline-offset-4 hover:underline"
                        >
                          {point.body}
                        </a>
                      ) : (
                        <p className="mt-1 max-w-[240px] text-[15px] leading-[1.5] text-body">
                          {point.body}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 border-t border-line pt-8">
              <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-body">
                Follow DHETech
              </p>
              <ul className="mt-4 flex items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.icon];
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`DHETech on ${social.label}`}
                        className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-green hover:bg-green hover:text-white"
                      >
                        <Icon aria-hidden="true" className="size-[18px]" stroke={1.6} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="mt-8 text-[15px] leading-[1.6] text-body">
              Looking for quick answers?{" "}
              <Link
                href="/#faq-section"
                className="font-medium text-green underline underline-offset-4"
              >
                Read the FAQ
              </Link>
              .
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
