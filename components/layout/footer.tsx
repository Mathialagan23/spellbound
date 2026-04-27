import Link from "next/link";
import { socialLinks } from "@/lib/site-data";

const services = [
  { label: "Rotoscopy", href: "/services#rotoscopy" },
  { label: "Paint/Prep", href: "/services#paint-prep" },
  { label: "Compositing", href: "/services#compositing" },
  { label: "Match Moving", href: "/services#match-moving" },
  { label: "Rotomation", href: "/services#rotomation" },
];
const company = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#08080c]">
      <div className="container-width py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-xl font-semibold">Spellbound VFX</p>
            <p className="mt-3 max-w-md text-sm text-text-muted">
              TPN-certified post-production studio from Chennai delivering world-class roto, prep,
              compositing, and tracking for global productions.
            </p>
            <div className="mt-6 inline-flex items-center rounded-full border border-border px-3 py-1 text-xs text-text-muted">
              TPN Certified Studio
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold">Services</p>
            <ul className="mt-3 space-y-2 text-sm text-text-muted">
              {services.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition hover:text-text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-text-muted">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-text-muted">
              <li>Privacy</li>
              <li>Terms</li>
            </ul>
            <p className="mt-5 text-sm font-semibold">Contact</p>
            <p className="mt-2 text-sm text-text-muted">contact@spellboundvfx.com</p>
            <p className="text-sm text-text-muted">+91 44 4358 4398</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm text-text-muted">
          <div className="flex gap-4">
            {socialLinks.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="transition hover:text-text-primary">
                {item.label}
              </a>
            ))}
          </div>
          <p>© 2025 Spellbound Visual Effects & Animation Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
