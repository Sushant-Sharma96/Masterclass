/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from "react";
import Reveal from "../motion/Reveal";
import { TestimonialCard } from "./testimonial-card";
import { cn } from "../../lib/utils";
import type { VoiceTestimonial } from "../../types/voice-testimonial";
import {
  VOICE_TESTIMONIAL_FILTERS,
  type VoiceTestimonialFilter,
} from "../../types/voice-testimonial";

interface VoicesBlockProps {
  trustLine: string;
  testimonials: VoiceTestimonial[];
  className?: string;
}

export default function VoicesBlock({
  trustLine,
  testimonials,
  className,
}: VoicesBlockProps) {
  const [activeFilter, setActiveFilter] = useState<VoiceTestimonialFilter>("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return testimonials;
    return testimonials.filter((item) => item.category === activeFilter);
  }, [activeFilter, testimonials]);

  if (testimonials.length === 0) return null;

  return (
    <div className={cn("border-t border-cream-line pt-12 lg:pt-16", className)}>
      <Reveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h3 className="font-serif text-xl font-medium text-cream-ink md:text-2xl">
            {trustLine}
          </h3>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter testimonials"
          >
            {VOICE_TESTIMONIAL_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 font-sans text-[12px] font-medium tracking-wide transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                    isActive
                      ? "border-cream-ink bg-cream-ink text-cream"
                      : "border-cream-line bg-transparent text-cream-mut hover:border-cream-ink/30 hover:text-cream-ink",
                  )}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <div className="relative mt-8 lg:mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-cream-2 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-cream-2 to-transparent" />

        <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:gap-5">
          {filtered.map((item, index) => (
            <div key={item.id}>
              <TestimonialCard data={item} delay={index * 0.06} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="px-6 font-sans text-sm text-cream-mut">
            No testimonials in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}
