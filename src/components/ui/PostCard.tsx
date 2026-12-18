"use client";

import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogPost } from "@/lib/content";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Reveal key={post.slug}>
      <article
        className="group flex overflow-hidden rounded-card border border-line bg-[#e6efea] transition-all duration-500 hover:-translate-y-1 hover:border-green/40 hover:bg-mist hover:shadow-[0_30px_60px_-40px_rgba(0,59,45,0.5)]"
      >
        <Link
          href={`/blog/${post.slug}`}
          aria-label={`Read: ${post.title}`}
          className="block"
        >
          <div className="relative h-[170px] shrink-0 overflow-hidden bg-soft">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-1 flex-col px-7 pb-7 sm:px-8 sm:pb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center rounded-full border border-line px-2.5 py-0.5 text-[12px] font-medium text-body">
                {post.category}
              </span>
              <span className="text-[12px] font-medium text-body">{post.readingTime}</span>
            </div>
            <h3 className="text-[20px] font-medium leading-tight tracking-[-0.02em] text-ink sm:text-[23px] mb-2 group-hover:text-green transition-colors">
              {post.title}
            </h3>
            <p className="text-[15px] leading-[1.6] text-body line-clamp-2">
              {post.description}
            </p>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}
