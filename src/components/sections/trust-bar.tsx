/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import { cn } from "../../lib/utils";

export default function TrustBar() {
  const brandLogos = [
    { name: "PwC", isSerif: false },
    { name: "KPMG", isSerif: false },
    { name: "Deloitte.", isSerif: false },
    { name: "ISB", isSerif: false },
    { name: "IIM Bangalore", isSerif: true }
  ];

  return (
    <div id="institutes" className="relative bg-surface border-y border-white/10 z-20 py-8 lg:py-0 lg:h-28 flex items-center">
      <Container className="flex flex-col lg:flex-row items-center w-full justify-between gap-6 lg:gap-12">
        {/* Curated Identifier on Left */}
        <div className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-bold whitespace-nowrap lg:border-r lg:border-white/10 lg:pr-12 lg:h-28 flex items-center">
          Curated By The Economic Times
        </div>

        {/* Outer content container sharing logos and rating */}
        <div className="flex-grow w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          
          {/* Logo brand list */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-11 grayscale opacity-40 select-none">
            {brandLogos.map((b) => (
              <span
                key={b.name}
                className={cn(
                  "text-base md:text-lg font-bold tracking-tighter uppercase text-white",
                  b.isSerif ? "font-serif italic font-normal" : "font-sans font-extrabold"
                )}
              >
                {b.name}
              </span>
            ))}
          </div>

          {/* Average Rating Box with Glowing Green Dot */}
          <div className="flex items-center gap-3 bg-raised px-6 py-3 border border-white/5 select-none rounded-[1px] shadow-sm">
            <div className="w-2 h-2 rounded-full bg-green shadow-[0_0_8px_#22C55E]"></div>
            <p className="text-[10px] uppercase font-sans tracking-widest font-bold">
              <span className="text-white">4.9/5</span>
              <span className="text-white/40 ml-2">Average Master Rating</span>
            </p>
          </div>

        </div>
      </Container>
    </div>
  );
}
