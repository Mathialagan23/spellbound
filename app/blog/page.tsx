import type { Metadata } from "next";
import { BlogCard } from "@/components/cards/blog-card";
import { FadeUp } from "@/components/ui/motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { blogPosts } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read VFX breakdowns, studio updates, and technical insights from the Spellbound VFX team.",
};

export default function BlogPage() {
  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Blog & News</p>
          <h1 className="heading-display mt-3 text-5xl md:text-6xl">Insights from the Studio</h1>
        </FadeUp>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
