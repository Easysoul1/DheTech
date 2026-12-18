import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconPhone,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/Button";
import { PostCard } from "@/components/ui/PostCard";
import { Reveal } from "@/components/ui/Reveal";
import { blogPosts } from "@/lib/content";
import { formatPostDate } from "@/lib/format";
import {
  SITE_ADDRESS_DISPLAY,
  SITE_NAME,
  SITE_OG_ALT,
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
} from "@/lib/site";

const blogDescription =
  "Practical guides on technology training, web development, SIWES industrial training, and digital skills in Ibadan, Nigeria — from DHETech Nigeria Limited.";

export const metadata: Metadata = {
  title: "Technology Training Insights from Ibadan",
  description: blogDescription,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Technology Training Insights from Ibadan | DHETech`,
    description: blogDescription,
    url: "/blog",
    siteName: SITE_NAME,
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: SITE_OG_ALT,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Technology Training Insights from Ibadan | DHETech`,
    description: blogDescription,
    images: ["/images/og-image.jpg"],
  },
};

export default function BlogListing() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const lead = sorted.find((post) => post.featured) ?? sorted[0];
  const remaining = sorted.filter((post) => post.slug !== lead.slug);

  return (
    <>
      <section
        aria-labelledby="blog-heading"
        className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#eaf0ef_100%)] pb-14 pt-[132px] sm:pb-16 sm:pt-[152px] lg:pb-20 lg:pt-[180px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src="/images/grid-hero.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.06]"
          />
          <div className="absolute -right-24 top-10 size-[420px] rounded-full bg-green/10 blur-[120px]" />
          <div className="absolute -left-32 bottom-0 size-[360px] rounded-full bg-[#d9f0e4]/70 blur-[110px]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-12 px-5 sm:px-[30px] lg:grid-cols-[minmax(0,1fr)_460px] lg:gap-16 min-[1340px]:px-0">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-pill border border-line bg-white/70 px-4 py-2 text-[14px] font-medium text-ink backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-green"
              />
              DHETech Blog
            </p>
            <h1
              id="blog-heading"
              className="display-1 mt-6 max-w-[720px] text-balance text-ink"
            >
              Technology training insights from Ibadan
            </h1>
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.65] text-body">
              Practical guidance on technology training, industrial placement,
              and digital skills — written for students, graduates, and
              business owners in Ibadan and beyond.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/#program-section">Explore Programmes</Button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink underline-offset-4 transition-colors hover:text-green hover:underline sm:text-base"
              >
                Talk to our team
                <IconArrowRight
                  aria-hidden="true"
                  className="size-4"
                  stroke={1.8}
                />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href={`/blog/${lead.slug}`}
              className="group block overflow-hidden rounded-panel border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-green/40 hover:shadow-[0_30px_60px_-40px_rgba(0,59,45,0.5)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-soft">
                <Image
                  src={lead.coverImage}
                  alt={lead.coverImageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-pill bg-white/95 px-3.5 py-1.5 text-[13px] font-medium text-ink backdrop-blur-sm">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-green"
                  />
                  Featured guide
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-body">
                  <span>{lead.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={lead.date}>
                    {formatPostDate(lead.date)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{lead.readingTime}</span>
                </div>
                <h2 className="mt-3 text-[24px] font-medium leading-[1.2] tracking-[-0.02em] text-ink transition-colors group-hover:text-green sm:text-[27px]">
                  {lead.title}
                </h2>
                <p className="mt-3 line-clamp-2 text-[15px] leading-[1.65] text-body">
                  {lead.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium text-green">
                  Read the guide
                  <IconArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    stroke={1.8}
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="latest-heading"
        className="bg-white py-14 sm:py-16 lg:py-[80px]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
          <Reveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
              <div>
                <p className="text-[14px] font-medium text-green">
                  Fresh from the blog
                </p>
                <h2
                  id="latest-heading"
                  className="display-2 mt-3 max-w-[560px] text-ink"
                >
                  Latest articles
                </h2>
              </div>
              <p className="max-w-[380px] text-[16px] leading-[1.65] text-body md:pb-1">
                Short, practical reads for anyone planning a career in
                technology, looking for industrial training, or exploring
                digital skills in Nigeria.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
            {remaining.map((post, index) => (
              <PostCard
                key={post.slug}
                post={post}
                delay={(index % 3) * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="blog-cta-heading" className="bg-white pb-16 pt-2 sm:pb-20 lg:pb-24">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
          <Reveal>
            <div className="relative overflow-hidden rounded-panel bg-ink px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-[320px] rounded-full bg-green/25 blur-[90px]"
              />
              <div className="relative">
                <p className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.08em] text-white/70">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-green"
                  />
                  Not sure where to start?
                </p>
                <h2
                  id="blog-cta-heading"
                  className="display-3 mt-4 max-w-[560px] text-balance text-white"
                >
                  Talk to us about training, SIWES, or digital skills.
                </h2>
                <p className="mt-4 max-w-[520px] text-[15px] leading-[1.65] text-white/80">
                  Visit our centre at {SITE_ADDRESS_DISPLAY}, or reach out and
                  a member of the DHETech team will guide you.
                </p>
              </div>
              <div className="relative mt-7 flex flex-wrap items-center gap-4 lg:mt-0 lg:shrink-0">
                <Button href="/contact" variant="light">
                  Contact us
                </Button>
                <a
                  href={`tel:${SITE_PHONE}`}
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-white underline-offset-4 transition-colors hover:text-mist hover:underline sm:text-base"
                >
                  <IconPhone
                    aria-hidden="true"
                    className="size-4"
                    stroke={1.8}
                  />
                  {SITE_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
