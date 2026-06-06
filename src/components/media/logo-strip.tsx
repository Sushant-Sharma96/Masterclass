/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";

interface LogoStripProps {
  className?: string;
}

export default function LogoStrip({ className }: LogoStripProps) {
  const partners = [
    { name: "PwC", desc: "Strategy Advisory Partner" },
    { name: "KPMG", desc: "Systems Audit Partner" },
    { name: "Deloitte.", desc: "Corporate Advisory" },
    { name: "IIM Bangalore", desc: "Academic Collaborative" },
    { name: "ISB", desc: "Executive Alliance" },
    { name: "SPJIMR", desc: "Business Faculty Partner" },
  ];

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:gap-x-16",
        className
      )}
    >
      {partners.map((p) => (
        <div key={p.name} className="flex flex-col items-center group select-none">
          <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-white/40 group-hover:text-gold-2/80 transition-colors duration-300">
            {p.name}
          </span>
          <span className="text-[7px] font-mono tracking-[0.2em] uppercase text-muted/50 group-hover:text-muted transition-colors mt-0.5">
            {p.desc}
          </span>
        </div>
      ))}
    </div>
  );
}
