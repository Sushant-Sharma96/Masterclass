/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Button from "../ui/button";
import Reveal from "../motion/Reveal";
import { Sparkles, Calendar, MessageSquare, Network } from "lucide-react";

export default function Community() {
  return (
    <Section id="community" theme="dark" className="border-b border-white/5 relative py-20 md:py-28 lg:py-32">
      {/* Delicate golden gradient backdrop spot */}
      <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-gold-dim/5 filter blur-[100px] pointer-events-none z-0" />

      <Container className="relative z-10 flex flex-col items-center text-center max-w-4xl gap-8">
        
        {/* Eyebrow Label */}
        <Reveal>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.25em] uppercase text-white/50 bg-white/5 px-3 py-1 border border-white/10">
            <Network size={12} className="text-white/60" /> THE ALUMNI NETWORK
          </span>
        </Reveal>

        {/* Section Heading composed with center alignments */}
        <Reveal delay={0.1}>
          <SectionHeading
            eyebrow="Lifetime Network"
            title="A Peer Network of Senior Leaders"
            titleItalicWord="Leaders"
            subtitle="An active alumnus registry of over 18,000 directors, vice presidents, and sector founders across major commercial hubs. Access to private forums and coordination channels continues indefinitely upon graduation."
            align="center"
            theme="dark"
          />
        </Reveal>

        {/* 3 Grid Pillars for Alliance benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full py-4 max-w-3xl font-sans mt-4">
          <Reveal delay={0.2} className="flex flex-col items-center gap-2.5 p-5 bg-surface border border-white/10 hover:border-white/30 transition-all duration-300 rounded-[2px]">
            <div className="h-9 w-9 bg-white/5 rounded-full flex items-center justify-center text-white/80 border border-white/10 mb-1">
              <Calendar size={15} />
            </div>
            <h4 className="font-serif text-base font-semibold text-white">Alumni Roundtables</h4>
            <p className="text-[11px] text-white/70 leading-relaxed">Regular physical dinners and informal director briefings hosted across metropolitan centers.</p>
          </Reveal>

          <Reveal delay={0.3} className="flex flex-col items-center gap-2.5 p-5 bg-surface border border-white/10 hover:border-white/30 transition-all duration-300 rounded-[2px]">
            <div className="h-9 w-9 bg-white/5 rounded-full flex items-center justify-center text-white/80 border border-white/10 mb-1">
              <MessageSquare size={15} />
            </div>
            <h4 className="font-serif text-base font-semibold text-white">Discussion Spaces</h4>
            <p className="text-[11px] text-white/70 leading-relaxed">Direct networking channels with verified peer cohorts and regional network leaders.</p>
          </Reveal>

          <Reveal delay={0.4} className="flex flex-col items-center gap-2.5 p-5 bg-surface border border-white/10 hover:border-white/30 transition-all duration-300 rounded-[2px]">
            <div className="h-9 w-9 bg-white/5 rounded-full flex items-center justify-center text-white/80 border border-white/10 mb-1">
              <Sparkles size={15} />
            </div>
            <h4 className="font-serif text-base font-semibold text-white">Peer Insights</h4>
            <p className="text-[11px] text-white/70 leading-relaxed">A shared forum for exchanging sector insights, advisory roles, and case study briefs securely.</p>
          </Reveal>
        </div>

        {/* Dual Actions */}
        <Reveal delay={0.5} className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full justify-center">
          <a href="#enquire" className="w-full sm:w-auto">
            <Button variant="primary" size="md" className="w-full sm:px-8">
              Register Your Interest
            </Button>
          </a>
          <a href="/programmes" className="w-full sm:w-auto">
            <Button variant="ghost" size="md" className="w-full sm:px-8">
              View Calendar
            </Button>
          </a>
        </Reveal>

      </Container>
    </Section>
  );
}
