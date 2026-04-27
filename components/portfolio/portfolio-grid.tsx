"use client";

import { useMemo, useState } from "react";
import { FilmCard, FilmCardSkeleton } from "@/components/cards/film-card";
import type { PortfolioProject } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const filters = ["All", "Compositing", "Rotoscopy", "Match Moving", "Paint/Prep"] as const;

type PortfolioGridProps = {
  projects: PortfolioProject[];
};

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((project) => project.category === active);
  }, [active, projects]);

  const isFiltering = filtered.length === 0;

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setActive(item)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              active === item
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-text-muted hover:text-text-primary",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-5 space-y-5 md:columns-2 xl:columns-3">
        {isFiltering
          ? [0, 1, 2].map((item) => (
              <div key={`skeleton-${item}`} className="break-inside-avoid">
                <FilmCardSkeleton />
              </div>
            ))
          : filtered.map((project) => (
              <div key={project.slug} className="break-inside-avoid">
                <FilmCard
                  title={project.title}
                  year={project.year}
                  badges={project.services}
                  href={`/portfolio/${project.slug}`}
                  image={project.image}
                />
              </div>
            ))}
      </div>
    </div>
  );
}
