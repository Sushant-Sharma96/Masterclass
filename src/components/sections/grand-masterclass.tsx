/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import Button from "../ui/button";
import SectionHeading from "../ui/section-heading";
import TrailerModal from "../media/trailer-modal";
import Reveal from "../motion/Reveal";
import { Play, Sparkles, MapPin, Calendar, Users } from "lucide-react";

export default function GrandMasterclass() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Section id="grand-masterclass" theme="oxblood" className="relative z-10 border-y border-gold/15 py-24 md:py-36 lg:py-48 bg-[#120206]">
      {/* Golden/Warm amber flare highlights in background */}
      <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[45rem] rounded-full bg-gold/5 filter blur-[150px] pointer-events-none z-0" />

      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
        
        {/* Left Column Text details (5 Columns on lg for larger right column layout) */}
        <div className="lg:col-span-5 flex flex-col gap-6 md:gap-8">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.25em] uppercase text-white bg-white/10 px-3 py-1 border border-white/20 rounded-none">
              <Sparkles size={11} className="text-gold" /> FLAGSHIP ANNUAL INITIATIVE
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.8rem] leading-[1.1] font-semibold text-white tracking-tight">
              The Annual Residency <br/>
              <span className="font-serif italic font-normal text-gold-2">M&A & Strategy</span> Summit.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="font-sans text-xs md:text-sm text-white/80 leading-relaxed max-w-lg">
              Our ultimate, closed-door physical gathering of policy and operational directors. Held across 3 immersive days at premium luxury conference settings, this private-invitation retreat combines intense boardroom simulation debates, peer-led roundtables, and custom M&A transaction clinics.
            </p>
          </Reveal>

          {/* Metadata chips (Reduced gold accents for restraint) */}
          <Reveal delay={0.3} className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 font-mono text-[9px] uppercase tracking-wider text-white/50">
            <div className="flex flex-col gap-1.5">
              <span className="text-white/70 flex items-center gap-1"><MapPin size={11} /> Venue</span>
              <strong className="text-white text-[11px] font-sans">Luxury Estates</strong>
            </div>
            <div className="flex flex-col gap-1.5 col-span-1">
              <span className="text-white/70 flex items-center gap-1"><Calendar size={11} /> Schedule</span>
              <strong className="text-white text-[11px] font-sans">Oct 16-18, 2026</strong>
            </div>
            <div className="flex flex-col gap-1.5 col-span-1">
              <span className="text-white/70 flex items-center gap-1"><Users size={11} /> Seating</span>
              <strong className="text-white text-[11px] font-sans">Capped at 40</strong>
            </div>
          </Reveal>

          <Reveal delay={0.4} className="pt-2">
            <a href="#enquire">
              <Button variant="primary" size="lg" className="w-full sm:w-auto px-8 tracking-widest text-[11px] font-bold">
                Request Invitation
              </Button>
            </a>
          </Reveal>
        </div>

        {/* Right Column Video Preview Deck (7 Columns on lg - LARGER IMAGERY) */}
        <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden border border-white/20 rounded-[2px] shadow-2xl group cursor-pointer" onClick={() => setIsPlaying(true)}>
          <Reveal className="h-full w-full">
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=810&auto=format&fit=crop"
              alt="Grand Masterclass Residential Hall Mockup"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover brightness-[40%] contrast-[1.15] group-hover:scale-103 group-hover:brightness-[75%] transition-all duration-[1000ms] ease-out filter grayscale group-hover:grayscale-0"
            />
            {/* Soft, custom cinematic gradients around the video poster */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-85 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 via-transparent to-transparent opacity-30 mix-blend-color-dodge pointer-events-none" />

            {/* Center Play overlay with elegant glass effect */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="h-20 w-20 rounded-full bg-gold hover:bg-gold-2 text-navy flex items-center justify-center shadow-3xl transform scale-95 group-hover:scale-100 transition-transform duration-500 pointer-events-auto">
                <Play size={28} className="fill-current ml-1" />
              </div>
            </div>

            <div className="absolute bottom-6 left-6 font-mono text-[9px] tracking-widest uppercase text-gold bg-black/60 px-3 py-1.5 border border-white/10 rounded-none z-10">
              WATCH RESIDENCY EXPERIENCE • 3:20 MIN REEL
            </div>
          </Reveal>
        </div>

      </Container>

      {/* Flagship trailer playback overlay */}
      <TrailerModal
        isOpen={isPlaying}
        onClose={() => setIsPlaying(false)}
        videoUrl="https://assets.mixkit.co/videos/preview/mixkit-business-people-meeting-in-office-42255-large.mp4"
        title="Annual Residency M&A Summit"
      />
    </Section>
  );
}
