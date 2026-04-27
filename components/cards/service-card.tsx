import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ServiceCardProps = {
  title: string;
  description: string;
};

export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <article className="group rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:scale-[1.02] hover:border-accent/60 hover:shadow-[0_0_0_1px_rgba(232,112,64,0.35),0_12px_36px_rgba(0,0,0,0.35)]">
      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/60 text-accent">
        <span className="text-xs font-semibold">FX</span>
      </div>
      <h3 className="heading-display text-2xl">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-text-muted">{description}</p>
      <Link href="/services" className="mt-5 inline-flex items-center gap-2 text-sm text-accent">
        Learn More <ArrowUpRight size={16} />
      </Link>
    </article>
  );
}
