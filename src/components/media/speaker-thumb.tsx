/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";
import type { GuruExpert } from "../../data/gurus-section";

interface SpeakerThumbProps {
  expert: GuruExpert;
  className?: string;
}

export default function SpeakerThumb({ expert, className }: SpeakerThumbProps) {
  return (
    <a
      href={expert.href}
      className={cn(
        "group speaker-thumb block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-lg",
        className
      )}
    >
      <div className="speaker-thumb__card relative aspect-[5/6] overflow-hidden rounded-lg bg-surface">
        <img
          src={expert.image}
          alt={expert.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="speaker-thumb__img absolute inset-0 h-full w-full object-cover object-top grayscale-[0.35] brightness-[0.88] contrast-105 saturate-[0.85] sepia-[0.22] transition-[filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grayscale-0 group-hover:brightness-[0.97] group-hover:saturate-[1.08] group-hover:sepia-[0.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#caa15f]/15 via-transparent to-[#3a0f1a]/20 mix-blend-soft-light pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
        <div className="speaker-thumb__meta absolute inset-x-0 bottom-0 z-10 px-3 pb-3">
          <p className="font-serif text-[13px] font-medium leading-tight text-white line-clamp-2">
            {expert.name}
          </p>
          <p className="mt-0.5 font-sans text-[10px] leading-snug text-white/75 line-clamp-2">
            {expert.role}
          </p>
        </div>
      </div>
    </a>
  );
}
