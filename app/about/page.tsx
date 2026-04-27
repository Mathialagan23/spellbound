import type { Metadata } from "next";
import Image from "next/image";
import { TeamCard } from "@/components/cards/team-card";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/ui/motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { cultureGallery, teamMembers } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Spellbound VFX, our journey from Chennai, and the team behind high-end VFX delivery.",
};

const culturePillars = [
  {
    title: "Diverse Team",
    body: "We build multi-disciplinary teams across creative, technical, and production roles to strengthen delivery outcomes.",
  },
  {
    title: "Integrity First",
    body: "Transparent communication, secure practices, and accountable ownership shape how we execute every show.",
  },
  {
    title: "Staff Contentment",
    body: "Healthy pacing, mentorship, and career growth frameworks help our artists produce their best work.",
  },
];

const awards = [
  "Trusted partner on Emmy-winning productions",
  "150+ international film credits delivered",
  "Recognized for secure post-production operations",
];

export default function AboutPage() {
  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">About Spellbound</p>
          <h1 className="heading-display mt-3 text-5xl md:text-6xl">Garnering life to Illimitable Ideas</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted md:text-base">
            Founded in 2015 in Chennai, Spellbound VFX has grown into a trusted global post-production partner with a TPN-certified pipeline and artist-first culture.
          </p>
        </FadeUp>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="heading-display text-3xl">Studio Story</h2>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              Our journey started as a compact roto-focused team and evolved into a full-service studio supporting international productions across film, streaming, and commercials.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Through structured growth and strong process ownership, we built a delivery model centered on precision, security, and scale.
            </p>
          </article>
          <article className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="heading-display text-3xl">Mission & Values</h2>
            <ul className="mt-4 space-y-2 text-sm text-text-muted">
              <li className="flex gap-2"><span className="text-accent">•</span><span>Precision: frame-accurate work without compromise.</span></li>
              <li className="flex gap-2"><span className="text-accent">•</span><span>Innovation: modern workflows for complex VFX problems.</span></li>
              <li className="flex gap-2"><span className="text-accent">•</span><span>Security: client trust through strict data discipline.</span></li>
            </ul>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <FadeUp>
          <h2 className="heading-display text-4xl md:text-5xl">Value-Driven Work Culture</h2>
        </FadeUp>
        <StaggerGrid className="mt-8 grid gap-5 md:grid-cols-3">
          {culturePillars.map((pillar) => (
            <StaggerItem key={pillar.title}>
              <article className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="text-xl font-semibold">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{pillar.body}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </SectionWrapper>

      <SectionWrapper>
        <FadeUp>
          <h2 className="heading-display text-4xl md:text-5xl">Team</h2>
        </FadeUp>
        <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <StaggerItem key={member.name}>
              <TeamCard name={member.name} role={member.role} linkedIn={member.linkedIn} image={member.image} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-4 md:grid-cols-3">
          {cultureGallery.map((item) => (
            <figure key={item.label} className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="relative aspect-[4/3]">
                <Image src={item.image} alt={item.label} fill className="object-cover" />
              </div>
              <figcaption className="p-3 text-sm text-text-muted">{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="heading-display text-3xl">TPN Certification</h3>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              TPN certification validates our studio-wide security standards and infrastructure controls to protect premium content workflows.
            </p>
          </article>
          <article className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="heading-display text-3xl">Pipeline & Security</h3>
            <ul className="mt-3 space-y-2 text-sm text-text-muted">
              <li className="flex gap-2"><span className="text-accent">•</span><span>Controlled content access and workstation policy enforcement.</span></li>
              <li className="flex gap-2"><span className="text-accent">•</span><span>Role-based permissions across production systems.</span></li>
              <li className="flex gap-2"><span className="text-accent">•</span><span>Structured review and delivery checkpoints for quality assurance.</span></li>
            </ul>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="rounded-2xl border border-accent/30 bg-accent/10 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Awards & Achievements</p>
          <h3 className="heading-display mt-3 text-3xl md:text-4xl">A Growing Track Record of Trusted Delivery</h3>
          <ul className="mt-4 space-y-2 text-sm text-text-muted">
            {awards.map((award) => (
              <li key={award} className="flex gap-2">
                <span className="text-accent">•</span>
                <span>{award}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>
    </div>
  );
}
