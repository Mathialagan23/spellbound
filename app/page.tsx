import Link from "next/link";
import type { Metadata } from "next";
import { ShieldCheck, Trophy, Zap } from "lucide-react";
import { ServiceCard } from "@/components/cards/service-card";
import { FilmStrip } from "@/components/home/film-strip";
import { HomeHero } from "@/components/home/home-hero";
import { TestimonialCarousel } from "@/components/home/testimonial-carousel";
import { StatsCounter } from "@/components/stats-counter";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/ui/motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { featuredFilms, services, stats, testimonials } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Spellbound VFX enables artistic excellence with TPN-certified post-production services for film and television.",
};

export default function Home() {
  return (
    <div className="flex-1">
      <HomeHero />

      <section className="border-y border-border bg-black/20">
        <div className="container-width grid gap-4 py-4 text-center text-xs uppercase tracking-[0.18em] text-text-muted sm:grid-cols-2 lg:grid-cols-4">
          <span>TPN Certified Studio</span>
          <span>Emmy-winning Productions</span>
          <span>Est. 2015</span>
          <span>Global Delivery Team</span>
        </div>
      </section>

      <SectionWrapper id="who-we-are">
        <div className="grid gap-6 rounded-2xl border border-border bg-surface p-6 md:grid-cols-[0.8fr_1.2fr] md:p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-text-muted">Who We Are</p>
            <h2 className="heading-display mt-3 text-3xl md:text-4xl">Empowering Creativity with Technology</h2>
          </div>
          <p className="text-sm leading-relaxed text-text-muted md:text-base">
            Spellbound VFX is a Chennai-based post-production studio supporting global film and series pipelines with TPN-certified infrastructure, structured delivery, and artist-led execution.
          </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <StaggerGrid className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <StaggerItem key={item.label}>
              <StatsCounter label={item.label} value={item.value} suffix={item.suffix} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </SectionWrapper>

      <SectionWrapper>
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.2em] text-text-muted">What We Do</p>
          <h2 className="heading-display mt-3 text-4xl md:text-5xl">Bringing Alive Vivid Visions</h2>
        </FadeUp>
        <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <ServiceCard title={service.title} description={service.description} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </SectionWrapper>

      <SectionWrapper>
        <FadeUp>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-text-muted">Featured Credits</p>
              <h2 className="heading-display mt-3 text-4xl md:text-5xl">Bringing Alive Visual Whims Since 2015</h2>
            </div>
            <Link href="/portfolio" className="text-sm text-accent">
              View All Projects
            </Link>
          </div>
        </FadeUp>

        <FilmStrip films={featuredFilms} />
      </SectionWrapper>

      <SectionWrapper>
        <FadeUp>
          <h2 className="heading-display text-4xl md:text-5xl">Why Spellbound</h2>
        </FadeUp>
        <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "TPN Certified Security",
              body: "Strict controls, secured access, and content-protection practices built into every delivery.",
              icon: ShieldCheck,
            },
            {
              title: "Structured Pipeline",
              body: "Defined workflow architecture ensures consistency, velocity, and transparency from shot ingest to final handoff.",
              icon: Zap,
            },
            {
              title: "Award-Winning Quality",
              body: "Frame-level precision trusted by international productions across theatrical and streaming releases.",
              icon: Trophy,
            },
          ].map((item, index) => (
            <StaggerItem key={item.title}>
              <article className="rounded-2xl border border-border bg-surface p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/60 text-accent">
                  <item.icon size={16} />
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.body}</p>
                <p className="mt-3 text-xs tracking-[0.14em] text-text-muted">{String(index + 1).padStart(2, "0")}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </SectionWrapper>

      <SectionWrapper>
        <FadeUp>
          <TestimonialCarousel items={testimonials} />
        </FadeUp>
      </SectionWrapper>

      <SectionWrapper>
        <div className="rounded-2xl border border-accent/30 bg-[linear-gradient(120deg,rgba(232,112,64,0.24),rgba(232,112,64,0.08))] p-8 md:p-12">
          <h2 className="heading-display text-4xl md:text-5xl">Visual Effects Are Just a Call Away</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted">
            Tell us your project scope, timeline, and creative goals. We will help structure the right post-production plan.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex rounded-full border border-black/40 bg-black px-6 py-3 text-sm font-medium text-text-primary transition hover:border-text-primary"
          >
            Start Your Project
          </Link>
        </div>
      </SectionWrapper>
    </div>
  );
}
