/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "../../lib/motion";
import { cn } from "../../lib/utils";
import type { VoiceTestimonial } from "../../types/voice-testimonial";

function formatAttribution(data: VoiceTestimonial): string {
  const roleLine = [data.role, data.company].filter(Boolean).join(" · ");
  if (data.name.trim()) {
    return roleLine ? `${data.name} — ${roleLine}` : data.name;
  }
  return roleLine;
}

function hasPortrait(data: VoiceTestimonial): boolean {
  return Boolean(data.image?.trim() && data.name.trim());
}

interface TestimonialPortraitProps {
  data: VoiceTestimonial;
  className?: string;
  onError?: () => void;
}

function TestimonialPortrait({ data, className, onError }: TestimonialPortraitProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!hasPortrait(data) || !data.image) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn("w-full max-w-[360px]", className)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-cream-line/40 shadow-[0_8px_32px_rgba(26,23,20,0.06)]">
        <img
          src={data.image}
          alt={data.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={onError}
          className="absolute inset-0 h-full w-full object-cover object-center brightness-[1.02] contrast-[1.02] saturate-[1.04] sepia-[0.06]"
        />
      </div>
    </motion.div>
  );
}

interface TestimonialQuoteProps {
  data: VoiceTestimonial;
  variant?: "featured" | "quiet";
  className?: string;
  delay?: number;
}

function TestimonialQuote({
  data,
  variant = "featured",
  className,
  delay = 0,
}: TestimonialQuoteProps) {
  const shouldReduceMotion = useReducedMotion();
  const isFeatured = variant === "featured";
  const attribution = formatAttribution(data);

  return (
    <motion.figure
      initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      className={cn("min-w-0", className)}
    >
      {isFeatured && (
        <span
          className="mb-4 block font-serif text-[3.5rem] leading-none text-gold/35 select-none md:text-[4rem]"
          aria-hidden
        >
          &ldquo;
        </span>
      )}

      <blockquote
        className={cn(
          "font-serif font-medium tracking-tight text-cream-ink",
          isFeatured
            ? "text-[clamp(1.75rem,2.8vw,2.375rem)] leading-[1.28]"
            : "text-lg leading-[1.35] md:text-xl",
        )}
      >
        {isFeatured ? data.quote : `\u201C${data.quote}\u201D`}
      </blockquote>

      <figcaption
        className={cn(
          "text-cream-mut",
          isFeatured
            ? "mt-6 md:mt-8"
            : "mt-3 font-sans text-sm leading-relaxed",
        )}
      >
        {data.name.trim() ? (
          <>
            <span
              className={cn(
                "block text-cream-ink",
                isFeatured && "font-serif text-lg md:text-[18px]",
              )}
            >
              {data.name}
            </span>
            <span className={cn("font-sans", isFeatured && "mt-1 block text-[15px]")}>
              {[data.role, data.company].filter(Boolean).join(" · ")}
            </span>
          </>
        ) : (
          <span className={cn("font-sans", isFeatured && "text-[15px] md:text-base")}>
            — {attribution}
          </span>
        )}
      </figcaption>
    </motion.figure>
  );
}

interface TestimonialProps {
  data: VoiceTestimonial;
  variant?: "featured" | "quiet";
  className?: string;
  quoteDelay?: number;
}

/** Editorial testimonial — portrait + quote when a real image exists; typographic otherwise. */
export default function Testimonial({
  data,
  variant = "featured",
  className,
  quoteDelay = 0,
}: TestimonialProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const showPortrait =
    variant === "featured" && hasPortrait(data) && !portraitFailed;

  if (variant === "quiet") {
    return (
      <div className={cn("min-w-0", className)}>
        <TestimonialQuote data={data} variant="quiet" delay={quoteDelay} />
      </div>
    );
  }

  if (!showPortrait) {
    return (
      <div className={cn("max-w-3xl", className)}>
        <TestimonialQuote data={data} variant="featured" delay={quoteDelay} />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16",
        className,
      )}
    >
      <TestimonialPortrait
        data={data}
        className="lg:col-span-5"
        onError={() => setPortraitFailed(true)}
      />
      <TestimonialQuote
        data={data}
        variant="featured"
        delay={quoteDelay + 0.08}
        className="lg:col-span-7"
      />
    </div>
  );
}

export { hasPortrait, formatAttribution };
