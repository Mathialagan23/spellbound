import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { FadeUp } from "@/components/ui/motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { portfolioProjects } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse Spellbound VFX project credits and case studies across film and television productions.",
};

export default function PortfolioPage() {
  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Portfolio</p>
          <h1 className="heading-display mt-3 text-5xl md:text-6xl">Selected Works</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted md:text-base">
            Film and series collaborations featuring compositing, rotoscopy, paint/prep, and matchmove support.
          </p>
        </FadeUp>
      </SectionWrapper>

      <SectionWrapper>
        <PortfolioGrid projects={portfolioProjects} />
      </SectionWrapper>
    </div>
  );
}
