import Image from "next/image";
import { ExternalLink } from "lucide-react";

type TeamCardProps = {
  name: string;
  role: string;
  linkedIn: string;
  image: string;
};

export function TeamCard({ name, role, linkedIn, image }: TeamCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:scale-[1.02] hover:border-accent/60 hover:shadow-[0_0_0_1px_rgba(232,112,64,0.35),0_12px_36px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between">
        <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border bg-black">
          <Image src={image} alt={name} fill className="object-cover" />
        </div>
        <a href={linkedIn} target="_blank" rel="noreferrer" aria-label={`${name} LinkedIn`} className="text-text-muted transition hover:text-accent">
          <ExternalLink size={18} />
        </a>
      </div>
      <p className="mt-4 text-lg font-semibold">{name}</p>
      <p className="text-sm text-text-muted">{role}</p>
    </article>
  );
}
