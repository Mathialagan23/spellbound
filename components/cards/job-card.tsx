"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CareerRole } from "@/lib/site-data";

type JobCardProps = {
  role: CareerRole;
  open: boolean;
  onToggle: () => void;
  onApply: () => void;
  children?: React.ReactNode;
};

export function JobCard({ role, open, onToggle, onApply, children }: JobCardProps) {
  return (
    <article
      className={cn(
        "rounded-2xl border border-border bg-surface p-5 transition duration-300",
        open ? "border-accent/60" : "",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">{role.title}</h3>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-border px-3 py-1 text-text-muted">{role.level}</span>
            <span className="rounded-full border border-border px-3 py-1 text-text-muted">{role.location}</span>
          </div>
          <p className="mt-3 text-sm text-text-muted">Tools: {role.tools.join(", ")}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onApply}
            className="rounded-full border border-accent px-4 py-2 text-sm text-accent transition hover:bg-accent hover:text-black"
          >
            Apply Now
          </button>
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"
            aria-label="Toggle role details"
          >
            {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {open ? <div className="mt-5 border-t border-border pt-5">{children}</div> : null}
    </article>
  );
}
