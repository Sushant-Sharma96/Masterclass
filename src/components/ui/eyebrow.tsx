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
    <div
      className={cn(
        "inline-flex h-5 items-center gap-2 text-xs font-mono font-medium tracking-[0.2em] uppercase text-gold",
        className,
      )}
    >
      {dot === "live" && (
        <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
        </span>
      )}
      {dot === "gold" && (
        <span className="flex h-2 w-2 shrink-0 items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        </span>
      )}
      <span className="leading-none">{children}</span>
    </div>
  );
}
