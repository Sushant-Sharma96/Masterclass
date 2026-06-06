/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  dot?: "live" | "gold" | "none";
}

export default function Eyebrow({ children, className, dot = "none" }: EyebrowProps) {
  return (
    <div className={cn("inline-flex items-center gap-2 text-xs font-mono font-medium tracking-[0.2em] uppercase text-gold", className)}>
      {dot === "live" && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green"></span>
        </span>
      )}
      {dot === "gold" && (
        <span className="flex h-2 w-2 shrink-0 items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        </span>
      )}
      <span>{children}</span>
    </div>
  );
}
