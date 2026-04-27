import Image from "next/image";
import Link from "next/link";

type FilmCardProps = {
  title: string;
  year?: number;
  badges?: string[];
  href?: string;
  image: string;
};

export function FilmCard({ title, year, badges = [], href, image }: FilmCardProps) {
  const content = (
    <article className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:scale-[1.02] hover:border-accent/60 hover:shadow-[0_0_0_1px_rgba(232,112,64,0.35),0_12px_36px_rgba(0,0,0,0.35)]">
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={image}
          alt={`${title} poster`}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        {href ? (
          <div className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
            <span className="rounded-full border border-accent bg-black/70 px-4 py-2 text-xs text-accent">
              View Project
            </span>
          </div>
        ) : null}
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-lg font-medium text-text-primary">{title}</p>
          {year ? <p className="text-xs text-text-muted">{year}</p> : null}
        </div>
      </div>
      {badges.length ? (
        <div className="flex flex-wrap gap-2 p-4">
          {badges.map((badge) => (
            <span key={badge} className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">
              {badge}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );

  if (!href) return content;

  return <Link href={href}>{content}</Link>;
}

export function FilmCardSkeleton() {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="skeleton aspect-[3/4]" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-4 w-2/3 rounded" />
        <div className="skeleton h-3 w-1/3 rounded" />
      </div>
    </article>
  );
}
