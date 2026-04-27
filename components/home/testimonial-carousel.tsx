"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useMemo, useState } from "react";

type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

type TestimonialCarouselProps = {
  items: Testimonial[];
};

export function TestimonialCarousel({ items }: TestimonialCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const active = useMemo(() => items[activeIndex] ?? items[0], [activeIndex, items]);

  const next = () => setActiveIndex((prev) => (prev + 1) % items.length);
  const previous = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);

  if (!active) return null;

  return (
    <div className="rounded-2xl border border-border bg-surface p-8 md:p-10">
      <div className="flex items-start justify-between gap-4">
        <Quote className="text-accent" size={28} />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={previous}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-muted transition hover:text-text-primary"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={next}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-muted transition hover:text-text-primary"
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <motion.p
        key={active.quote}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="heading-display mt-4 text-3xl leading-snug md:text-4xl"
      >
        {active.quote}
      </motion.p>
      <p className="mt-4 text-sm text-text-muted">
        {active.author}, {active.role}
      </p>

      <div className="mt-5 flex items-center gap-2">
        {items.map((item, index) => (
          <button
            key={`${item.author}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={index === activeIndex ? "h-2 w-6 rounded-full bg-accent" : "h-2 w-2 rounded-full bg-border"}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
