/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

interface ProgrammeCtaProps {
  href: string;
  label: string;
  className?: string;
  size?: "sm" | "md";
}

export default function ProgrammeCta({
  href,
  label,
  className,
  size = "md",
}: ProgrammeCtaProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 font-sans font-medium text-gold-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
        size === "sm" ? "text-xs" : "text-sm",
        className,
      )}
    >
      <span
        className={cn(
          "relative pb-0.5",
          "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-current after:origin-left",
          "after:scale-x-0 after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:after:scale-x-100",
          "motion-reduce:after:scale-x-100",
        )}
      >
        {label}
      </span>
      <ArrowRight
        size={size === "sm" ? 14 : 16}
        aria-hidden
        className={cn(
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:translate-x-1 motion-reduce:translate-x-0",
        )}
      />
    </a>
  );
}
