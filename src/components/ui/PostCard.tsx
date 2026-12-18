import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogPost } from "@/lib/content";
import { formatPostDate } from "@/lib/format";

export function PostCard({
  post,
  delay = 0,
}: {
  post: BlogPost;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group h-full overflow-hidden rounded-card border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-green/40 hover:shadow-[0_30px_60px_-40px_rgba(0,59,45,0.5)]">
        <Link
          href={`/blog/${post.slug}`}
          className="flex h-full flex-col"
        >
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-soft">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt}
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-pill bg-white/95 px-3 py-1 text-[12px] font-medium text-ink backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-green"
              />
              {post.category}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-body">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </div>

            <h3 className="mt-3 text-[21px] font-medium leading-[1.25] tracking-[-0.02em] text-ink transition-colors group-hover:text-green sm:text-[23px]">
              {post.title}
            </h3>

            <p className="mt-3 line-clamp-3 text-[15px] leading-[1.65] text-body">
              {post.description}
            </p>

            <div className="mt-auto flex items-center justify-between pt-6">
              <span className="text-[14px] font-medium text-ink transition-colors group-hover:text-green">
                Read article
              </span>
              <span className="flex size-8 items-center justify-center rounded-full bg-mist text-ink transition-colors duration-300 group-hover:bg-green group-hover:text-white">
                <IconArrowUpRight
                  aria-hidden="true"
                  className="size-4"
                  stroke={1.8}
                />
              </span>
            </div>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}
