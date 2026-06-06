/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";
import { Master, MasterCardWidth } from "../../types/content";

interface CompactMasterTileProps {
  master: Master;
  className?: string;
  height?: number;
  href?: string;
}

const widthClass: Record<MasterCardWidth, string> = {
  sm: "w-[160px]",
  md: "w-[170px]",
  lg: "w-[180px]",
};

function getInitials(name: string): string {
  const parts = name.replace(/^(Dr\.|Prof\.)\s*/i, "").split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function WarmInitialsFallback({ name, className }: { name: string; className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2a2240] via-[#1c2545] to-[#3a0f1a]/40",
        className
      )}
      aria-hidden
    >
      <span className="font-serif text-[28px] font-medium text-gold/45 tracking-tight">
        {getInitials(name)}
      </span>
    </div>
  );
}

export default function CompactMasterTile({
  master,
  className,
  height = 200,
  href = "/experts",
}: CompactMasterTileProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);
  const w = master.cardWidth ?? "md";

  const card = (
    <div
      className={cn(
        "group relative flex-none overflow-hidden rounded-lg bg-[#1a2238]",
        widthClass[w],
        !shouldReduceMotion &&
          "transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] hover:shadow-[0_8px_28px_rgba(0,0,0,0.35),0_0_18px_rgba(201,162,39,0.12)]",
        !shouldReduceMotion && "shadow-[0_4px_16px_rgba(0,0,0,0.22)]",
        className
      )}
      style={{ height }}
    >
      {!imageFailed ? (
        <img
          src={master.image}
          alt={master.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-[center_top]",
            "grayscale-[0.4] brightness-[0.86] contrast-105 saturate-[0.8] sepia-[0.2]",
            "transition-[filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            !shouldReduceMotion &&
              "group-hover:grayscale-0 group-hover:brightness-[0.97] group-hover:saturate-[1.08] group-hover:sepia-[0.1]"
          )}
        />
      ) : (
        <WarmInitialsFallback name={master.name} />
      )}

      <div className="absolute inset-0 bg-gradient-to-br from-[#caa15f]/12 via-transparent to-[#3a0f1a]/18 mix-blend-soft-light pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

      <div className="absolute inset-x-0 bottom-0 z-10 px-3 pb-3 min-h-[2.75rem]">
        <p className="font-serif text-[14px] font-medium leading-[1.2] text-white line-clamp-1">
          {master.name}
        </p>
        <p className="font-sans text-[11px] leading-[1.25] text-white/65 line-clamp-1">
          {master.role}
        </p>
      </div>
    </div>
  );

  if (!href) return card;

  return (
    <a
      href={href}
      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-lg"
    >
      {card}
    </a>
  );
}
