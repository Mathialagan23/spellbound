import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/site-data";
import { formatDate } from "@/lib/utils";

type BlogCardProps = {
  post: BlogPost;
};

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:scale-[1.02] hover:border-accent/60 hover:shadow-[0_0_0_1px_rgba(232,112,64,0.35),0_12px_36px_rgba(0,0,0,0.35)]">
      <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl border border-border">
        <Image src={post.image} alt={post.title} fill className="object-cover" />
      </div>
      <span className="rounded-full border border-accent/60 px-3 py-1 text-xs text-accent">{post.category}</span>
      <h3 className="mt-4 text-2xl leading-tight">{post.title}</h3>
      <p className="mt-2 text-xs text-text-muted">{formatDate(post.date)}</p>
      <p className="mt-4 text-sm leading-relaxed text-text-muted">{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`} className="mt-5 inline-block text-sm text-accent">
        Read More
      </Link>
    </article>
  );
}
