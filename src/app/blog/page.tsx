import { Reveal } from "@/components/ui/Reveal";
import { blogPosts } from "@/lib/content";
import { PostCard } from "@/components/ui/PostCard";

export default function BlogListing() {
  const featured = blogPosts.filter((post) => post.featured);
  const rest = blogPosts
    .filter((post) => !post.featured)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <section id="blog" aria-labelledby="blog-heading" className="bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-[30px] min-[1340px]:px-0 pb-14 sm:pb-16 lg:pb-[60px]">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
            <div>
              <h2
                id="blog-heading"
                className="display-2 max-w-[640px] text-ink"
              >
                Our Blog
              </h2>
              <p className="mt-5 max-w-[520px] text-[17px] leading-[1.65] text-body">
                Practical guidance on technology training, industrial
                placement, and digital skills — written for students,
                graduates, and business owners in Ibadan and beyond.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {featured.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
