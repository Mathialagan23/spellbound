import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FadeUp } from "@/components/ui/motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Spellbound VFX services including rotoscopy, paint/prep, compositing, match moving, and rotomation.",
};

const detailedServices = [
  {
    id: "rotoscopy",
    title: "Rotoscopy",
    copy: "Our roto artists produce production-ready mattes for challenging motion, fine edge detail, and continuity across long sequences.",
    deliverables: [
      "Garbage mattes and holdout mattes",
      "Fine-edge mattes for hair and motion blur",
      "Articulated rotos for body and prop interactions",
      "Spline refinement and QC-ready deliveries",
    ],
    tools: "Tools: SilhouetteFX, Mocha Pro",
    image: services.find((service) => service.title === "Rotoscopy")?.image ?? "/assets/services/rotoscopy.jpg",
  },
  {
    id: "paint-prep",
    title: "Paint / Prep",
    copy: "We handle marker removal, rig cleanup, wire removal, and plate restoration with frame-level consistency.",
    deliverables: [
      "Marker and tracking dot removal",
      "Wire, rig, and seam cleanups",
      "Beauty prep and plate restoration",
      "Prep passes for clean CG integration",
    ],
    tools: "Tools: Nuke, SilhouetteFX",
    image: services.find((service) => service.title === "Paint/Prep")?.image ?? "/assets/services/paint-prep.jpg",
  },
  {
    id: "compositing",
    title: "Compositing",
    copy: "Our compositing team merges practical footage with CG, FX passes, and matte paintings into final-pixel shots.",
    deliverables: [
      "CG and live-action integration",
      "Relighting and look development passes",
      "AOV compositing and deep compositing support",
      "Stereo compositing and convergence checks",
    ],
    tools: "Tools: Nuke",
    image: services.find((service) => service.title === "Compositing")?.image ?? "/assets/services/compositing.jpg",
  },
  {
    id: "match-moving",
    title: "Match Moving",
    copy: "From camera solves to object tracking, we deliver stable, accurate tracking data for complex shot assemblies.",
    deliverables: [
      "3D camera track and lens calibration",
      "Object and body tracks",
      "Geo proxy setup for integration teams",
      "Distortion and undistortion workflows",
    ],
    tools: "Tools: 3DEqualizer, SynthEyes",
    image: services.find((service) => service.title === "Match Moving")?.image ?? "/assets/services/matchmove.jpg",
  },
  {
    id: "rotomation",
    title: "Rotomation",
    copy: "We provide animated roto and character motion support for shots requiring detailed foreground interaction.",
    deliverables: [
      "Body and limb animation traces",
      "Character overlap support for comp",
      "Interaction mattes for layered FX",
      "Hand-offs aligned to downstream shot context",
    ],
    tools: "Tools: Maya, SilhouetteFX",
    image: services.find((service) => service.title === "Rotomation")?.image ?? "/assets/services/rotomation.jpg",
  },
];

const pipelineSteps = [
  { title: "Ingest & Breakdown", body: "Shot intake, task definition, and bid-aligned planning." },
  { title: "Asset Preparation", body: "Plate prep, references, templates, and task-level handoffs." },
  { title: "Production", body: "Execution across roto, prep, track, and comp departments." },
  { title: "Internal QC", body: "Frame-level checks for edge quality, continuity, and artifacts." },
  { title: "Client Review", body: "Notes cycles with supervisors and sequence-level refinements." },
  { title: "Final Delivery", body: "Versioned handoff with packaging and compliance sign-off." },
];

export default function ServicesPage() {
  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Services</p>
          <h1 className="heading-display mt-3 text-5xl md:text-6xl">Our Services</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted md:text-base">
            Specialized post-production support across rotoscopy, compositing, paint/prep,
            match moving, rotomation, and 2D/Native Stereo workflows for global productions.
          </p>
        </FadeUp>
      </SectionWrapper>

      <SectionWrapper>
        <div className="space-y-10">
          {detailedServices.map((item, index) => (
            <article
              id={item.id}
              key={item.title}
              className="grid items-center gap-6 rounded-2xl border border-border bg-surface p-6 md:grid-cols-2 md:p-8"
            >
              <div className={index % 2 === 0 ? "order-1" : "order-1 md:order-2"}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
                  <Image src={item.image} alt={`${item.title} service image`} fill className="object-cover" />
                </div>
              </div>

              <div className={index % 2 === 0 ? "order-2" : "order-2 md:order-1"}>
                <p className="heading-display text-3xl md:text-4xl">{item.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">{item.copy}</p>
                <ul className="mt-4 space-y-2 text-sm text-text-muted">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex gap-2">
                      <span className="text-accent">•</span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-accent">{item.tools}</p>
              </div>
            </article>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Pipeline Structure</p>
          <h2 className="heading-display mt-3 text-4xl md:text-5xl">A Clear 6-Step Delivery Flow</h2>
        </FadeUp>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pipelineSteps.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs tracking-[0.14em] text-accent">Step {String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-text-muted">{step.body}</p>
            </article>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Data & Security</p>
            <h3 className="heading-display mt-3 text-3xl md:text-4xl">Security Built Into Every Delivery</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-muted">
              <li className="flex gap-2"><span className="text-accent">•</span><span>Role-based access and controlled review workflows</span></li>
              <li className="flex gap-2"><span className="text-accent">•</span><span>Endpoint policy enforcement across production floors</span></li>
              <li className="flex gap-2"><span className="text-accent">•</span><span>Audit-ready operational processes and handoff trails</span></li>
            </ul>
          </article>

          <article className="rounded-2xl border border-accent/40 bg-accent/10 p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.18em] text-text-muted">TPN Certified</p>
            <h3 className="heading-display mt-3 text-3xl md:text-4xl">Trusted for Premium Content Handling</h3>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              Our TPN-certified studio maintains a secure, production-ready environment for pre-release feature and series workflows.
            </p>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="rounded-2xl border border-accent/30 bg-accent/10 p-8 text-center">
          <p className="heading-display text-3xl md:text-4xl">Need any of these services? Let&apos;s talk.</p>
          <Link href="/contact" className="mt-5 inline-flex rounded-full border border-accent px-6 py-3 text-sm text-accent">
            Contact Team
          </Link>
        </div>
      </SectionWrapper>
    </div>
  );
}
