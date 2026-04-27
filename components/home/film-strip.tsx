"use client";

import { useRef, useState } from "react";
import { FilmCard } from "@/components/cards/film-card";

type FeaturedFilm = {
  title: string;
  image: string;
};

type FilmStripProps = {
  films: FeaturedFilm[];
};

export function FilmStrip({ films }: FilmStripProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ active: boolean; startX: number; startScrollLeft: number }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const scrollByAmount = (amount: number) => {
    if (!containerRef.current) return;
    containerRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div
      ref={containerRef}
      className="hide-scrollbar mt-10 flex snap-x gap-5 overflow-x-auto pb-2"
      tabIndex={0}
      role="region"
      aria-label="Featured film credits"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollByAmount(280);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollByAmount(-280);
        }
      }}
      onPointerDown={(event) => {
        if (!containerRef.current) return;
        setIsDragging(true);
        dragRef.current = {
          active: true,
          startX: event.clientX,
          startScrollLeft: containerRef.current.scrollLeft,
        };
        containerRef.current.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!containerRef.current || !dragRef.current.active) return;
        const delta = event.clientX - dragRef.current.startX;
        containerRef.current.scrollLeft = dragRef.current.startScrollLeft - delta;
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
        setIsDragging(false);
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
        setIsDragging(false);
      }}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
    >
      {films.map((film) => (
        <div key={film.title} className="w-[240px] min-w-[240px] snap-start">
          <FilmCard title={film.title} image={film.image} badges={["VFX Services"]} />
        </div>
      ))}
    </div>
  );
}
