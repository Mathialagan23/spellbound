"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-border/90 bg-[#0A0A0F]/90 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container-width">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-wide">
            Spellbound VFX
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative text-sm text-text-muted transition hover:text-text-primary",
                    active ? "text-text-primary" : "",
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    <span>{item.label}</span>
                    {item.label === "Careers" ? (
                      <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
                    ) : null}
                  </span>
                  <span
                    className={cn(
                      "absolute -bottom-2 left-0 h-0.5 w-full origin-left scale-x-0 bg-accent transition-transform duration-300",
                      active ? "scale-x-100" : "group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="rounded-full border border-accent px-5 py-2 text-sm font-medium text-accent transition hover:bg-accent hover:text-black"
            >
              Get in Touch
            </Link>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-border p-2 md:hidden"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-t border-border bg-[#0A0A0F]/95 md:hidden"
          >
            <div className="container-width py-4">
              <nav className="flex flex-col gap-3">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-md px-2 py-2 text-text-muted transition hover:bg-surface hover:text-text-primary",
                      pathname === item.href ? "bg-surface text-text-primary" : "",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="mt-2 rounded-full border border-accent px-4 py-2 text-center text-sm font-medium text-accent"
                >
                  Get in Touch
                </Link>
              </nav>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
