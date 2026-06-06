/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "../../lib/motion";
import { masters } from "../../data/masters";
import { cn } from "../../lib/utils";

const SLIDE_INTERVAL_MS = 7000;

/** Marquee masters for the Strategic Difference portrait slider. */
const SLIDER_MASTERS = masters.filter((master) =>
  ["m1", "m2", "m3", "m5", "m6"].includes(master.id),
);

function getInitials(name: string): string {
  const parts = name.replace(/^(Dr\.|Prof\.)\s*/i, "").split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function formatRole(role: string, company: string): string {
  if (role && company) return `${role}, ${company}`;
  return role || company || "";
}

interface StrategicDifferenceSliderProps {
  className?: string;
}

export default function StrategicDifferenceSlider({
  className,
}: StrategicDifferenceSliderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Set<string>>(() => new Set());
  const [paused, setPaused] = useState(false);

  const active = SLIDER_MASTERS[activeIndex];
  const count = SLIDER_MASTERS.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + count) % count);
    },
    [count],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (shouldReduceMotion || paused) return;

    const timer = window.setInterval(goNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, paused, goNext]);

  return (
    <div
      className={cn("flex h-full min-h-0 flex-col", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex shrink-0 flex-col">
        {/* Fixed 4:5 frame — height capped so left column balances the proof grid */}
        <motion.div
          className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#141b35] lg:aspect-auto lg:h-[22.5rem] lg:shrink-0"
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            scale: shouldReduceMotion ? 1 : 0.98,
          }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.6, ease: EASE }}
          aria-roledescription="carousel"
          aria-label="Featured ET masters"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              className="absolute inset-0"
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: shouldReduceMotion ? 1 : 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              {!failedImages.has(active.id) ? (
                <img
                  src={active.image}
                  alt=""
                  loading={activeIndex === 0 ? "eager" : "lazy"}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => new Set(prev).add(active.id))
                  }
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover object-[center_top]",
                    "grayscale contrast-[1.05] sepia-[0.32] brightness-[0.9] saturate-[0.82]",
                    !shouldReduceMotion && "strategic-portrait-ken-burns",
                  )}
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#2a2240] via-[#1c2545] to-[#3a0f1a]/35 px-6 text-center">
                  <span className="font-serif text-4xl font-medium text-gold/40">
                    {getInitials(active.name)}
                  </span>
                  <p className="mt-3 font-serif text-lg text-cream/85">
                    {active.name}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[42%] bg-gradient-to-t from-navy via-navy/90 to-transparent"
            aria-hidden
          />

          <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-5 pt-12 md:px-6 md:pb-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{
                  opacity: shouldReduceMotion ? 1 : 0,
                  y: shouldReduceMotion ? 0 : 6,
                }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: shouldReduceMotion ? 1 : 0,
                  y: shouldReduceMotion ? 0 : -4,
                }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="font-serif text-lg text-cream md:text-[18px]">
                  {active.name}
                </p>
                <p className="mt-1 font-sans text-xs text-body/75">
                  {formatRole(active.role, active.company)}
                </p>
                <p className="mt-2 font-sans text-[11px] text-gold/70">
                  One of 60+ ET masters
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous master"
            className="absolute left-4 top-1/2 z-30 -translate-y-1/2 p-1 text-cream/35 transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next master"
            className="absolute right-4 top-1/2 z-30 -translate-y-1/2 p-1 text-cream/35 transition-colors duration-300 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </motion.div>

        <div
          className="mt-3 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Choose master"
        >
          {SLIDER_MASTERS.map((master, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={master.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${master.name}`}
                onClick={() => goTo(index)}
                className={cn(
                  "h-px w-8 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                  isActive ? "bg-gold" : "bg-hairline hover:bg-white/25",
                )}
              />
            );
          })}
        </div>
      </div>

      <a
        href="#masters"
        className="group mt-auto inline-flex shrink-0 items-center gap-2 self-start pt-4 font-sans text-sm text-gold-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
      >
        <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:after:scale-x-100 motion-reduce:after:scale-x-100">
          Explore the Masters
        </span>
        <ArrowRight
          size={14}
          aria-hidden
          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:translate-x-0"
        />
      </a>
    </div>
  );
}
