/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "../../lib/motion";
import { cn } from "../../lib/utils";
import type { VoiceTestimonial } from "../../types/voice-testimonial";

function getInitials(name: string): string {
  const parts = name.replace(/^(Dr\.|Prof\.)\s*/i, "").split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

interface TestimonialCardProps {
  data: VoiceTestimonial;
  className?: string;
  delay?: number;
}

/** Horizontal editorial card — portrait + quote + named attribution (ET Learn-style row). */
export function TestimonialCard({
  data,
  className,
  delay = 0,
}: TestimonialCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(data.image?.trim()) && !imageFailed;
  const roleLine = [data.role, data.company].filter(Boolean).join(" · ");

  return (
    <motion.article
      initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.55, ease: EASE, delay }}
      className={cn(
        "relative flex min-h-[168px] w-[min(100%,320px)] shrink-0 snap-start gap-4 border border-cream-line bg-cream/50 p-4 sm:w-[420px] sm:gap-5 sm:p-5 md:w-[480px]",
        className,
      )}
    >
      <span
        className="pointer-events-none absolute right-4 top-3 font-serif text-5xl leading-none text-gold/20 select-none"
        aria-hidden
      >
        &ldquo;
      </span>

      <div className="relative h-[88px] w-[72px] shrink-0 overflow-hidden rounded-sm bg-cream-line/60 sm:h-[100px] sm:w-[84px]">
        {showImage && data.image ? (
          <img
            src={data.image}
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-[center_20%] brightness-[1.02] contrast-[1.02] saturate-[1.05]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f0ebe3] via-cream to-[#e8dcc8]">
            <span className="font-serif text-xl text-gold/45">{getInitials(data.name)}</span>
          </div>
        )}
      </div>

      <div className="relative z-10 flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <blockquote className="line-clamp-4 font-sans text-[13px] leading-relaxed text-cream-ink sm:text-[14px]">
          {data.quote}
        </blockquote>

        <div className="mt-3 border-t border-cream-line pt-3">
          <p className="font-serif text-[15px] font-medium leading-tight text-cream-ink">
            {data.name}
          </p>
          <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-snug text-cream-mut sm:text-xs">
            {roleLine}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export { getInitials };
