import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCalendarEvent,
  IconChevronRight,
  IconClock,
  IconMapPin,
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
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
  SITE_URL,
} from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

const organizationId = `${SITE_URL}/#organization`;

const programmeCtaByCategory: Record<string, { href: string; label: string }> = {
  "Web Development": {
    href: "/#program-section",
    label: "Explore Web Development",
  },
  "Industrial Training": {
    href: "/#program-section",
    label: "Explore Industrial Training",
  },
  Career: {
    href: "/#program-section",
    label: "Explore programmes",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Page not found" };

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | DHETech`,
      description: post.description,
      url: `/blog/${slug}`,
      siteName: SITE_NAME,
      locale: "en_NG",
      type: "article",
      publishedTime: post.date,
      images: [
        {
          url: post.coverImage,
          width: post.coverImageWidth,
          height: post.coverImageHeight,
          alt: post.coverImageAlt,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | DHETech`,
      description: post.description,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const programmeCta = programmeCtaByCategory[post.category] ?? {
    href: "/#program-section",
    label: "Explore programmes",
  };

  const sections = post.body
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => block.type === "heading");

  const related = [...blogPosts]
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${SITE_URL}/blog/${slug}#blogposting`,
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        articleSection: post.category,
        keywords: post.tags.join(", "),
        inLanguage: "en-NG",
        image: `${SITE_URL}${post.coverImage}`,
        author: { "@type": "Organization", "@id": organizationId },
        publisher: { "@id": organizationId },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${SITE_URL}/blog/${slug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/blog/${slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${SITE_URL}/blog/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#eaf0ef_100%)] pb-20 pt-[124px] sm:pb-24 sm:pt-[144px] lg:pb-28 lg:pt-[168px]">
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

        <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[14px] text-body"
            >
              <Link
                href="/"
                className="font-medium text-ink transition-colors hover:text-green"
              >
                Home
              </Link>
              <IconChevronRight
                aria-hidden="true"
                className="size-4 text-body/60"
                stroke={1.8}
              />
              <Link
                href="/blog"
                className="font-medium text-ink transition-colors hover:text-green"
              >
                Blog
              </Link>
              <IconChevronRight
                aria-hidden="true"
                className="size-4 text-body/60"
                stroke={1.8}
              />
              <span aria-current="page" className="text-body">
                {post.category}
              </span>
            </nav>

            <div className="mt-8 max-w-[920px]">
              <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-white/70 px-3.5 py-1.5 text-[13px] font-medium text-ink backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-green"
                />
                {post.category}
              </span>

              <h1
                id="post-heading"
                className="display-1 mt-6 text-balance text-ink"
              >
                {post.title}
              </h1>

              <p className="mt-6 max-w-[680px] text-[18px] leading-[1.65] text-body sm:text-[19px]">
                {post.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium text-body">
                <span>{SITE_NAME}</span>
                <span className="inline-flex items-center gap-1.5">
                  <IconCalendarEvent
                    aria-hidden="true"
                    className="size-4"
                    stroke={1.8}
                  />
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <IconClock
                    aria-hidden="true"
                    className="size-4"
                    stroke={1.8}
                  />
                  {post.readingTime}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
        <Reveal className="relative z-10 -mt-14 sm:-mt-16 lg:-mt-20">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-panel border border-line bg-soft sm:aspect-[16/7]">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      <div className="mx-auto w-full max-w-[1100px] px-5 pb-16 pt-10 sm:px-[30px] sm:pt-12 lg:grid lg:grid-cols-[minmax(0,720px)_300px] lg:gap-20 lg:pb-20 lg:pt-16 min-[1340px]:px-0">
        <div className="min-w-0">
          <Reveal>
            <div className="space-y-6">
              {post.body.map((block, index) => {
                if (block.type === "heading") {
                  const headingId = `post-section-${index}`;
                  const Tag = block.level === 3 ? "h3" : "h2";
                  return (
                    <Tag
                      key={index}
                      id={headingId}
                      className={`scroll-mt-28 font-medium leading-[1.22] tracking-[-0.02em] text-ink ${
                        block.level === 3
                          ? "pt-2 text-[21px] sm:text-[23px]"
                          : "pt-4 text-[26px] sm:text-[30px]"
                      }`}
                    >
                      {block.text}
                    </Tag>
                  );
                }

                if (block.type === "paragraph") {
                  return (
                    <p
                      key={index}
                      className="text-[17px] leading-[1.8] text-body sm:text-[18px]"
                    >
                      {block.text}
                    </p>
                  );
                }

                return null;
              })}
            </div>
          </Reveal>

          {post.body.map((block, index) =>
            block.type === "cta" ? (
              <Reveal key={index} className="mt-12">
                <div className="relative overflow-hidden rounded-panel bg-ink p-7 text-white sm:p-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 size-[280px] rounded-full bg-green/25 blur-[90px]"
                  />
                  <div className="relative">
                    <p className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.08em] text-white/70">
                      <span
                        aria-hidden="true"
                        className="size-2 rounded-full bg-green"
                      />
                      Next step
                    </p>
                    <p className="mt-4 max-w-[580px] text-[18px] leading-[1.7] sm:text-[19px]">
                      {block.text}
                    </p>
                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Button
                        href="/contact"
                        variant="light"
                        className="w-full whitespace-nowrap sm:w-auto"
                      >
                        Send us a message
                      </Button>
                      <Link
                        href={programmeCta.href}
                        className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-pill border border-white/25 px-5 py-3 text-[15px] font-medium leading-none text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink sm:text-base"
                      >
                        {programmeCta.label}
                        <IconArrowUpRight
                          aria-hidden="true"
                          className="size-5 shrink-0"
                          stroke={1.8}
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ) : null,
          )}
        </div>

        <aside className="mt-12 lg:mt-0">
          <div className="space-y-6 lg:sticky lg:top-28">
            {sections.length > 0 ? (
              <nav
                aria-label="On this page"
                className="hidden rounded-card border border-line bg-white p-6 lg:block"
              >
                <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-body">
                  On this page
                </p>
                <ul className="mt-4 space-y-3 border-l border-line">
                  {sections.map(({ block, index }) => (
                    <li key={index}>
                      <a
                        href={`#post-section-${index}`}
                        className={`-ml-px block border-l border-transparent leading-[1.45] text-body transition-colors hover:border-green hover:text-green ${
                          block.level === 3
                            ? "pl-7 text-[14px]"
                            : "pl-4 text-[15px]"
                        }`}
                      >
                        {block.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            <div className="relative overflow-hidden rounded-card bg-ink p-6 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-16 size-[180px] rounded-full bg-green/25 blur-[70px]"
              />
              <div className="relative">
                <p className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.1em] text-white/70">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-green"
                  />
                  Visit DHETech
                </p>
                <p className="mt-3 text-[18px] font-medium leading-[1.35]">
                  Learn with us in person in Ibadan.
                </p>
                <p className="mt-4 flex gap-2 text-[14px] leading-[1.6] text-white/80">
                  <IconMapPin
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                    stroke={1.8}
                  />
                  {SITE_ADDRESS_DISPLAY}
                </p>
                <a
                  href={`tel:${SITE_PHONE}`}
                  className="mt-3 flex items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-mist"
                >
                  <IconPhone
                    aria-hidden="true"
                    className="size-4 shrink-0"
                    stroke={1.8}
                  />
                  {SITE_PHONE_DISPLAY}
                </a>
                <div className="mt-5">
                  <Button
                    href="/contact"
                    variant="light"
                    className="w-full text-[14px] sm:text-[14px]"
                    icon={false}
                  >
                    Contact us
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <section
        aria-labelledby="related-heading"
        className="border-t border-line bg-soft py-14 sm:py-16 lg:py-[72px]"
      >
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[14px] font-medium text-green">
                  Keep exploring
                </p>
                <h2
                  id="related-heading"
                  className="display-3 mt-2 text-ink"
                >
                  More from the blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink underline-offset-4 transition-colors hover:text-green hover:underline"
              >
                View all articles
                <IconArrowRight
                  aria-hidden="true"
                  className="size-4"
                  stroke={1.8}
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-8">
            {related.map((relatedPost, index) => (
              <PostCard
                key={relatedPost.slug}
                post={relatedPost}
                delay={index * 0.08}
              />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
