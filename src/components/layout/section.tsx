/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";

interface SectionProps {
  children: React.ReactNode;
  theme?: "dark" | "cream" | "oxblood";
  id?: string;
  className?: string;
  noPadding?: boolean;
}

export default function Section({
  children,
  theme = "dark",
  id,
  className,
  noPadding = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden w-full transition-colors duration-500",
        
        // Premium MasterClass Themes
        theme === "dark" && "bg-navy text-body",
        theme === "cream" && "bg-cream-2 text-cream-ink",
        theme === "oxblood" && "bg-oxblood-2 text-white border-y border-gold/10",
        
        // Dynamic Padding Clamps matching the 8pt scale
        !noPadding && "py-16 md:py-24 lg:py-32",
        
        className
      )}
    >
      {/* Subtle Ambient Vignettes on Dark/Oxblood options */}
      {theme === "dark" && (
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(20,27,53,0.4)_0%,transparent_100%)]" />
      )}
      
      {theme === "oxblood" && (
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(58,15,26,0.3)_0%,transparent_100%)]" />
      )}

      {/* Actual Content Layer */}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}
