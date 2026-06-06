/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";
import { Master, MasterWallSize } from "../../types/content";

interface PortraitCardProps {
  master: Master;
  className?: string;
  /** Hero uses uniform 3:4; wall uses mixed masonry sizes. */
  variant?: "hero" | "wall";
  wallSize?: MasterWallSize;
}

const wallAspect: Record<MasterWallSize, string> = {
  lg: "aspect-[11/16]",
  md: "aspect-[3/4]",
  sm: "aspect-[5/6]",
};

export default function PortraitCard({
  master,
  className,
  variant = "hero",
  wallSize,
}: PortraitCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const size = wallSize ?? master.wallSize ?? "md";
  const isWall = variant === "wall";

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden rounded-xl border border-white/10 bg-surface flex flex-col justify-end transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        isWall ? wallAspect[size] : "aspect-[3/4]",
        !shouldReduceMotion && "hover:scale-[1.03] hover:border-white/20",
        !isWall && "hover:shadow-2xl",
        className
      )}
    >
      <div className="absolute inset-0 z-0">
        <img
          src={master.image}
          alt={master.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          className={cn(
            "h-full w-full object-cover object-top brightness-90 contrast-105 saturate-[1.08] sepia-[0.28] transition-[filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            !shouldReduceMotion && "group-hover:brightness-[0.97]"
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#caa15f]/25 via-transparent to-[#3a0f1a]/30 mix-blend-soft-light" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/5 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
      </div>

      <div className="relative z-10 px-4 pb-4 md:px-5 md:pb-5">
        <h3 className="font-serif text-[15px] font-semibold text-white tracking-tight leading-tight">
          {master.name}
        </h3>

        <div
          className={cn(
            "overflow-hidden transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            isWall
              ? cn(
                  "max-h-0 opacity-0 translate-y-1 pt-0",
                  "max-lg:max-h-16 max-lg:opacity-100 max-lg:translate-y-0 max-lg:pt-1",
                  !shouldReduceMotion &&
                    "lg:group-hover:max-h-16 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:pt-1",
                  shouldReduceMotion && "max-h-16 opacity-100 translate-y-0 pt-1"
                )
              : cn(
                  "max-h-28 opacity-100 translate-y-0 pt-1",
                  "lg:max-h-0 lg:opacity-0 lg:translate-y-1 lg:pt-0",
                  "lg:group-hover:max-h-28 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:pt-1"
                )
          )}
        >
          <p className="font-sans text-[12px] text-white/85 leading-snug">{master.role}</p>
          {!isWall && (
            <p className="hidden lg:block font-sans text-[11px] text-white/55 leading-snug mt-0.5">
              {master.company}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
