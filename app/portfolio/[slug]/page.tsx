import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { portfolioProjects } from "@/lib/site-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border">
        <Link href="/portfolio" className="mb-6 inline-flex items-center gap-2 text-sm text-text-muted transition hover:text-text-primary">
          <ArrowLeft size={16} /> Back to portfolio
        </Link>
        <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Case Study</p>
        <h1 className="heading-display mt-3 text-5xl md:text-6xl">{project.title}</h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.services.map((item) => (
            <span key={item} className="rounded-full border border-border px-3 py-1 text-xs text-text-muted">
              {item}
            </span>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6">
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-border">
              <Image src={project.image} alt={`${project.title} hero image`} fill className="object-cover" />
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="heading-display text-3xl">Project Overview</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{project.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                Spellbound collaborated closely with production and client-side supervisors to deliver shot-level support while preserving creative intent and schedule reliability.
              </p>
            </div>
            <div>
              <h3 className="heading-display text-3xl">Work Breakdown</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {project.breakdownImages.map((image, index) => (
                  <div key={`wb-${project.slug}-${index}`} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
                    <Image src={image} alt={`${project.title} work breakdown ${index + 1}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-xl font-semibold">Project Details</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-text-muted">Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Year</dt>
                <dd>{project.year}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Services Used</dt>
                <dd>{project.services.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Shot Count</dt>
                <dd>{project.shotCount}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Tools</dt>
                <dd>{project.tools.join(", ")}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </SectionWrapper>
    </div>
  );
}
