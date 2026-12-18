import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { blogPosts } from "@/lib/content";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

const organizationId = `${SITE_URL}/#organization`;

const programmeAnchorByCategory: Record<string, string> = {
  "Web Development": "/#program-section",
  "Industrial Training": "/#program-section",
  Career: "/#program-section",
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
    title: `${post.title} | ${SITE_NAME}`,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.description,
      url: `/blog/${slug}`,
      siteName: SITE_NAME,
      locale: "en_NG",
      type: "website",
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: `${post.title} — ${SITE_NAME}`,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | ${SITE_NAME}`,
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

  const programmeAnchor = programmeAnchorByCategory[post.category];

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
        author: { "@type": "Organization", "@id": organizationId },
        publisher: { "@id": organizationId },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${SITE_URL}/blog/${slug}`,
        },
        image: `${SITE_URL}${post.coverImage}`,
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
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0 pb-14 sm:pb-16 lg:pb-[60px]">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
            <div className="max-w-[640px]">
              <span className="inline-flex items-center gap-2 rounded-pill border border-line px-3 py-1 text-[13px] font-medium text-body">
                {post.category}
              </span>
              <h1
                id="post-heading"
                className="mt-4 display-1 max-w-[640px] text-ink"
              >
                {post.title}
              </h1>
              <p className="mt-6 max-w-[520px] text-[17px] leading-[1.65] text-body">
                {post.description}
              </p>
              <p className="mt-4 text-[14px] font-medium text-body">
                {post.readingTime} · {new Date(post.date).toLocaleDateString(
                  "en-NG",
                  { day: "numeric", month: "long", year: "numeric" },
                )}
              </p>
            </div>
          </div>
        </Reveal>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="mt-12 lg:mt-16 grid gap-10 lg:grid-cols-[minmax(0,680px)_minmax(0,1fr)]">
          <div className="col-start-1 lg:col-start-1">
            <div className="space-y-10">
              <div className="relative h-[320px] shrink-0 overflow-hidden rounded-panel bg-soft">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  width={1200}
                  height={630}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="space-y-6" id="post-body">
                {post.body.map((block, index) => {
                  if (block.type === "heading") {
                    const headingId = `${slug}-section-${index}`;
                    const Tag = block.level === 3 ? "h3" : "h2";
                    return (
                      <Tag
                        key={index}
                        id={headingId}
                        aria-labelledby={headingId}
                        className="text-ink font-medium"
                      >
                        {block.text}
                      </Tag>
                    );
                  }
                  if (block.type === "paragraph") {
                    return (
                      <p
                        key={index}
                        className="text-[16px] leading-[1.7] text-body"
                      >
                        {block.text}
                      </p>
                    );
                  }
                  if (block.type === "cta") {
                    return (
                      <div
                        key={index}
                        className="rounded-panel bg-green p-6 sm:p-8 text-white"
                      >
                        <p className="text-[16px] leading-[1.7]">{block.text}</p>
                      </div>
                    );
                  }
                  return null;
                })}
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <h2
                  id="next-steps-heading"
                  className="text-[20px] font-medium text-ink"
                >
                  Next steps
                </h2>
                <p className="mt-4 max-w-[480px] text-[16px] leading-[1.65] text-body">
                  Want to learn this in person? We train web development,
                  software engineering, and more at our centre in Agbowo UI,
                  Ibadan — close to the University of Ibadan.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    href="/contact"
                    className="w-full sm:w-auto"
                  >
                    Send us a message
                  </Button>
                  {programmeAnchor && (
                    <Link
                      href={programmeAnchor}
                      className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-mist hover:border-green hover:text-green"
                      aria-label={`Explore ${post.category} programmes`}
                    >
                      Explore {post.category} programmes
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
