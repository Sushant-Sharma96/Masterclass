/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";
import { Programme } from "../../types/content";
import Badge from "../ui/badge";
import { Calendar, User, ArrowUpRight, Zap } from "lucide-react";

interface ProgramCardProps {
  program: Programme;
  className?: string;
}

export default function ProgramCard({ program, className }: ProgramCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between bg-surface border border-white/5 p-4 md:p-5 rounded-[2px] transition-all duration-400 hover:border-gold/30 hover:bg-raised min-h-[300px]",
        className
      )}
    >
      {/* Top Meta Details */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-3">
          <Badge variant="gold">
            {program.category}
          </Badge>
          
          <Badge variant={program.format === "live" ? "live" : "muted"}>
            {program.format === "live" ? "Live Boardroom" : "On Demand"}
          </Badge>
        </div>

        {/* Title & Subtitle */}
        <div className="flex flex-col gap-1.5 pt-1.5">
          <h3 className="font-serif text-lg md:text-xl font-medium text-white group-hover:text-gold-2 transition-colors duration-200 leading-snug">
            {program.title}
          </h3>
          {program.subtitle && (
            <p className="text-xs font-sans text-muted leading-relaxed line-clamp-3">
              {program.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Meta & Pricing */}
      <div className="flex flex-col gap-4 mt-6 pt-4 border-t border-white/5">
        {/* Dynamic Schedule & Instructor */}
        <div className="flex flex-col gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 text-muted uppercase tracking-wider">
            <User size={13} className="text-gold" />
            <span>Master: <strong className="text-white hover:text-gold-2 transition-colors">{program.instructor}</strong></span>
          </div>

          <div className="flex items-center gap-2 text-muted uppercase tracking-wider">
            <Calendar size={13} className="text-gold" />
            <span>
              {program.format === "live" ? (
                <>Next: <strong className="text-gold-2">{program.nextDate}</strong></>
              ) : (
                <>Immediate Access</>
              )}
            </span>
          </div>
        </div>

        {/* Price Tag & CTA button bottom strip */}
        <div className="flex items-center justify-between gap-4 mt-1">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted">Tuition Fee</span>
            <span className="text-sm font-semibold tracking-wide text-white">{program.price}</span>
          </div>

          <a
            href="#enquire"
            className="h-9 w-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-navy hover:border-gold transition-all duration-300 self-end focus:outline-none cursor-pointer"
            aria-label={`Apply for ${program.title}`}
          >
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
