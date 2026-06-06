/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import Button from "../ui/button";
import Reveal from "../motion/Reveal";
import { useLeadDialog } from "../ui/dialog-context";

export default function FinalCta() {
  const { openLeadModal } = useLeadDialog();

  return (
    <Section id="final-cta" theme="dark" className="relative py-24 md:py-36 overflow-hidden select-none">
      
      {/* Intense Radial Golden Spotlight Glow to create the "Crescendo" effect */}
      <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-gold-dim/15 filter blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-t from-gold/30 to-transparent pointer-events-none z-0" />

      <Container className="relative z-10 flex flex-col items-center text-center max-w-4xl gap-6 md:gap-8">
        
        {/* Eyebrow eyebrow */}
        <Reveal>
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-white/50 font-bold">
            REGISTRATION OPEN
          </span>
        </Reveal>

        {/* Big Newsreader crescendo sentence */}
        <Reveal delay={0.1}>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-medium tracking-tight text-white leading-[1.1] max-w-4xl text-balance">
            Lead the transformation. <br className="hidden md:inline"/>
            Claim your <span className="font-serif italic font-normal text-gold-2">seat in the room</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="font-sans text-xs md:text-sm text-body max-w-lg leading-relaxed">
            Seating is limited for highly interactive cohort masterclasses. Complete your application to verify placement and view scheduling directories.
          </p>
        </Reveal>

        {/* Main interactive buttons in Dual CTA format */}
        <Reveal delay={0.3} className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full justify-center">
          <a href="/programmes" className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:px-10 py-4 font-bold"
            >
              Explore Masterclasses
            </Button>
          </a>
          <div className="w-full sm:w-auto">
            <Button
              variant="ghost"
              size="lg"
              onClick={() => openLeadModal("advisor", "enterprise", "Strategic Executive Growth Overview")}
              className="w-full sm:px-10 py-4 font-bold bg-transparent border border-white/20 hover:bg-white/5"
            >
              Talk to an Advisor
            </Button>
          </div>
        </Reveal>

        {/* Micro advisory caption */}
        <Reveal delay={0.4} className="text-[10px] font-mono text-white/40 uppercase tracking-widest mt-4">
          COHORT REGISTRAR • THE ECONOMIC TIMES COHORTS
        </Reveal>

      </Container>
    </Section>
  );
}
