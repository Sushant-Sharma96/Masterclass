/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";
import { Master } from "../../types/content";
import Badge from "../ui/badge";
import { Play } from "lucide-react";

interface MasterCardProps {
  master: Master;
  onWatchTrailer: (master: Master) => void;
  className?: string;
}

export default function MasterCard({ master, onWatchTrailer, className }: MasterCardProps) {
  return (
    <div
      className={cn(
        "group relative grid grid-cols-1 md:grid-cols-12 bg-raised border border-white/10 rounded-[2px] transition-all duration-[600ms] ease-out hover:border-white/30 hover:shadow-2xl overflow-hidden min-w-[280px] md:min-w-[700px] snap-start p-0",
        className
      )}
    >
      {/* Background ambient lighting and grain */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/50 via-transparent to-black/30 z-0 opacity-60" />

      {/* Portrait Block (5 columns, Edge-bleeding fully) */}
      <div className="md:col-span-5 relative aspect-[1] md:aspect-auto md:min-h-[340px] overflow-hidden leading-none z-10 cursor-pointer" onClick={() => onWatchTrailer(master)}>
        <img
          src={master.image}
          alt={master.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale brightness-75 contrast-125 transition-all duration-[1000ms] ease-out group-hover:scale-105 group-hover:grayscale-[40%] group-hover:brightness-90"
        />
        
        {/* Soft elegant linear & radial shadows to create dramatic warm side-lighting */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 via-transparent to-transparent opacity-30 mix-blend-color-dodge" />
        
        {/* Play Trailer overlay icon (Video play affordance) */}
        {master.trailer && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
            <div className="h-14 w-14 rounded-full bg-gold text-navy flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-500">
              <Play size={24} className="fill-current ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* Content Block (7 columns, beautiful padding) */}
      <div className="md:col-span-7 flex flex-col justify-between p-6 md:p-8 z-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            {/* Demoted to muted white to restrain gold */}
            <Badge variant="muted" className="text-[10px] text-white/90 bg-white/10 border border-white/20">
              {master.tier}
            </Badge>
            <span className="text-[9px] font-mono text-[#7A86A8] tracking-widest uppercase font-bold">Verified Faculty Member</span>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="font-serif text-2xl md:text-3xl font-medium text-white transition-colors duration-300 tracking-tight">
              {master.name}
            </h3>
            <p className="text-xs font-mono text-white/80 uppercase tracking-widest leading-relaxed font-semibold">
              {master.role}
            </p>
            <p className="text-[11px] font-mono text-white/50 tracking-wide">
              {master.company}
            </p>
          </div>

          {master.credentials && (
            <p className="font-sans text-[13px] text-white/70 leading-relaxed border-l border-white/20 pl-4 py-0.5">
              {master.credentials}
            </p>
          )}
        </div>

        {/* Action Triggers */}
        <div className="flex items-center gap-4 pt-4 mt-8 border-t border-white/10">
          {master.trailer && (
            <button
              onClick={() => onWatchTrailer(master)}
              className="flex items-center gap-2 text-xs font-semibold font-sans tracking-[0.15em] uppercase text-gold hover:text-white cursor-pointer transition-colors focus:outline-none"
            >
              <Play size={12} className="fill-gold group-hover:fill-white" />
              <span>Watch Video Trailer</span>
            </button>
          )}
          <span className="text-[10px] font-mono text-[#7A86A8] tracking-wide ml-auto">
            12 SESSIONS • CERTIFIED
          </span>
        </div>
      </div>
    </div>
  );
}
