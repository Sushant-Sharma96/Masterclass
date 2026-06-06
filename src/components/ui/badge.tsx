/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "live" | "muted" | "oxblood";
  className?: string;
}

export default function Badge({ children, variant = "gold", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium tracking-wider uppercase",
        variant === "gold" && "bg-gold/10 text-gold-2 border border-gold/20",
        variant === "live" && "bg-et-red/10 text-et-red border border-et-red/20",
        variant === "oxblood" && "bg-oxblood text-gold-2 border border-gold-dim",
        variant === "muted" && "bg-white/5 text-muted border border-white/5",
        className
      )}
    >
      {variant === "live" && (
        <span className="mr-1.5 flex h-1.5 w-1.5 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-et-red opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-et-red"></span>
        </span>
      )}
      {children}
    </span>
  );
}
