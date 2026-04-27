import type { Metadata } from "next";
import { ContactMultistepForm } from "@/components/contact/contact-multistep-form";
import { FadeUp } from "@/components/ui/motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { socialLinks } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start your VFX project with Spellbound. Share scope, services, budget, and timeline through our RFQ form.",
};

export default function ContactPage() {
  return (
    <div className="flex-1">
      <SectionWrapper className="border-b border-border">
        <FadeUp>
          <p className="text-xs uppercase tracking-[0.18em] text-text-muted">Contact</p>
          <h1 className="heading-display mt-3 text-5xl md:text-6xl">Start Your Project</h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted md:text-base">
            Tell us your project type, required services, timeline, and budget. Our team responds within 24 hours.
          </p>
        </FadeUp>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactMultistepForm />

          <aside className="space-y-5 rounded-2xl border border-border bg-surface p-6">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-text-muted">Studio Address</p>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                The Lords Building, Ramaniyam Siddarth, 100 Feet Rd, Ekkatuthangal,
                Chennai 600032.
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-text-muted">Direct Contact</p>
              <p className="mt-2 text-sm text-text-muted">+91 44 4358 4398</p>
              <p className="text-sm text-text-muted">contact@spellboundvfx.com</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-text-muted">Social</p>
              <div className="mt-2 flex gap-4 text-sm text-text-muted">
                {socialLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="transition hover:text-text-primary">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-black/20 p-4 text-sm text-text-muted">
              <p className="font-semibold text-text-primary">Response SLA</p>
              <p className="mt-1">We respond to all project inquiries within 24 hours.</p>
            </div>

            <div className="rounded-xl border border-border bg-black/20 p-3">
              <iframe
                title="Spellbound location"
                src="https://maps.google.com/maps?q=Ekkatuthangal%20Chennai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                className="h-52 w-full rounded-lg border border-border"
              />
            </div>
          </aside>
        </div>
      </SectionWrapper>
    </div>
  );
}
