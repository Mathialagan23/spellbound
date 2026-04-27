import type { Metadata } from "next";
import Link from "next/link";
import { OpenRolesSection } from "@/components/careers/open-roles-section";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/ui/motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { careerRoles } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Spellbound VFX and work on global film and television productions from our Chennai studio.",
};

export default function CareersPage() {
  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border bg-[linear-gradient(180deg,rgba(232,112,64,0.16),rgba(10,10,15,0.85))]">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Careers</p>
          <h1 className="heading-display mt-3 text-5xl md:text-6xl">Work on the World&apos;s Biggest Films</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted md:text-base">
            Build your craft alongside high-performing teams delivering work for globally recognized productions.
          </p>
          <Link
            href="#roles"
            className="mt-6 inline-flex rounded-full border border-accent px-6 py-3 text-sm text-accent"
          >
            View Open Roles
          </Link>
        </FadeUp>
      </SectionWrapper>

      <SectionWrapper>
        <StaggerGrid className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            "Film credits on MCU productions",
            "TPN-secured pipeline",
            "Chennai-based with remote options",
            "Growth and training tracks",
          ].map((perk) => (
            <StaggerItem key={perk}>
              <div className="rounded-2xl border border-border bg-surface p-5 text-sm text-text-muted">{perk}</div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </SectionWrapper>

      <SectionWrapper id="roles">
        <FadeUp>
          <h2 className="heading-display text-4xl md:text-5xl">Open Roles</h2>
        </FadeUp>
        <div className="mt-8">
          <OpenRolesSection roles={careerRoles} />
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
          <h3 className="heading-display text-3xl">Breaking into VFX?</h3>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            Our fresher and internship track is designed for motivated artists building their first
            production portfolio. Applicants complete a guided test-shot process and receive role-based feedback.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-text-muted">
            <li className="flex gap-2"><span className="text-accent">•</span><span>Submit portfolio or sample exercises.</span></li>
            <li className="flex gap-2"><span className="text-accent">•</span><span>Complete test shot with review iteration.</span></li>
            <li className="flex gap-2"><span className="text-accent">•</span><span>Join structured training and mentorship path.</span></li>
          </ul>
        </div>
      </SectionWrapper>
    </div>
  );
}
