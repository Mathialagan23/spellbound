import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { blogPosts } from "@/lib/site-data";
import { formatDate } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border">
        <Link href="/blog" className="mb-6 inline-flex items-center gap-2 text-sm text-text-muted transition hover:text-text-primary">
          <ArrowLeft size={16} /> Back to blog
        </Link>
        <span className="rounded-full border border-accent/60 px-3 py-1 text-xs text-accent">{post.category}</span>
        <h1 className="heading-display mt-4 max-w-4xl text-5xl md:text-6xl">{post.title}</h1>
        <p className="mt-3 text-sm text-text-muted">
          By {post.author} • {formatDate(post.date)}
        </p>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <article>
            <div className="relative mb-8 aspect-video overflow-hidden rounded-2xl border border-border">
              <Image src={post.image} alt={post.title} fill className="object-cover" />
            </div>

            <div className="max-w-3xl space-y-5 text-base leading-relaxed text-text-muted">
              {post.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-text-muted">Author</p>
              <p className="mt-2 text-lg font-semibold text-text-primary">{post.author}</p>
              <p className="mt-1 text-sm text-text-muted">Spellbound VFX Editorial</p>
            </div>
          </article>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-text-muted">Related Posts</p>
              <div className="mt-4 space-y-4">
                {related.map((item) => (
                  <Link key={item.slug} href={`/blog/${item.slug}`} className="block rounded-xl border border-border p-4 transition hover:border-accent/60">
                    <p className="text-xs text-accent">{item.category}</p>
                    <p className="mt-2 text-sm font-medium">{item.title}</p>
                    <p className="mt-2 text-xs text-text-muted">{formatDate(item.date)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </SectionWrapper>
    </div>
  );
}
