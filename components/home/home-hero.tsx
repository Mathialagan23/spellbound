"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Play, X } from "lucide-react";
import { useState } from "react";

const PLACEHOLDER_VIMEO_ID = "000000000";

export function HomeHero() {
  const [open, setOpen] = useState(false);
  const reelSrc = `https://player.vimeo.com/video/${PLACEHOLDER_VIMEO_ID}?autopause=0&player_id=0&app_id=58479`;

  return (
    <section className="grain-overlay relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <Image src="/assets/home/hero-bg.jpg" alt="Spellbound showreel frame" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="container-width relative z-10 py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-text-muted">Spellbound VFX, Chennai</p>
          <h1 className="heading-display mt-5 text-5xl leading-tight md:text-7xl">Enabling Artistic Excellence</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
            TPN-certified post-production specialists trusted by global studios for rotoscopy,
            paint/prep, compositing, match moving, rotomation, and stereo VFX workflows.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-accent px-6 py-3 text-sm font-medium text-accent transition hover:bg-accent hover:text-black"
            >
              <Play size={16} /> Watch Our Reel
            </button>
            <Link
              href="/contact"
              className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium transition hover:border-accent/70"
            >
              Start a Project
            </Link>
          </div>
        </motion.div>
      </div>

      <a
        href="#who-we-are"
        aria-label="Scroll to who we are"
        className="absolute bottom-6 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-border/70 bg-black/35 px-3 py-1 text-xs uppercase tracking-[0.14em] text-text-muted"
      >
        <span>Scroll</span>
        <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown size={14} />
        </motion.span>
      </a>

      {open ? (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/75 p-4">
          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-[#090910]">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="text-sm text-text-muted">Showreel Preview</p>
              <button
                type="button"
                aria-label="Close reel"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border"
              >
                <X size={16} />
              </button>
            </div>
            <div className="aspect-video w-full">
              <iframe
                title="Spellbound showreel"
                src={reelSrc}
                width="100%"
                height="100%"
                allow="autoplay; fullscreen; picture-in-picture"
                className="h-full w-full"
              />
              <p className="border-t border-border px-4 py-2 text-xs text-text-muted">
                Placeholder Vimeo reel ID is currently used. Replace with official Spellbound showreel ID.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
