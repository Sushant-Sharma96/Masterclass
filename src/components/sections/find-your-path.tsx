/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Reveal from "../motion/Reveal";
import Button from "../ui/button";
import { useLeadDialog } from "../ui/dialog-context";
import { ArrowRight, Sparkles, Building2, User } from "lucide-react";

export default function FindYourPath() {
  const { openLeadModal } = useLeadDialog();

  const chips = [
    "CXO / Director", 
    "Vice President", 
    "General Manager", 
    "Founder", 
    "Executive Leader"
  ];

  return (
    <Section id="paths" theme="dark" className="border-b border-white/5 relative">
      <Container className="flex flex-col gap-10 md:gap-14">
        
        {/* Section Heading info */}
        <Reveal>
          <SectionHeading
            eyebrow="Where to begin"
            title="Learn for yourself — or for your organisation."
            titleItalicWord="organisation."
            subtitle="Explore specialized individual curricula self-serve, or coordinate structured group development programs for your teams."
            theme="dark"
          />
        </Reveal>

        {/* Dual Fork Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch select-none">
          
          {/* Card A: For Yourself (Individual Navigation Track) */}
          <Reveal delay={0.1}>
            <div className="group h-full bg-[#0E1530] border border-white/10 hover:border-white/40 transition-all duration-300 p-8 rounded-[2px] flex flex-col justify-between min-h-[340px]">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center border border-white/15 text-white/95">
                    <User size={18} />
                  </div>
                  <span className="text-[10px] font-mono tracking-[0.2em] text-white/60 uppercase font-bold">
                    Individual
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-2xl font-medium text-white transition-colors">
                    For Yourself
                  </h3>
                  <p className="text-sm font-sans text-[#C8D0E6] leading-relaxed">
                    Live, practitioner-led masterclasses on your own schedule — learning directly from the people who built modern business.
                  </p>
                </div>
              </div>

              {/* Action and Chips */}
              <div className="flex flex-col gap-6 mt-8">
                {/* CTA System compliant button */}
                <a href="/programmes" className="w-full">
                  <Button
                    variant="secondary"
                    size="md"
                    className="w-full flex items-center justify-center gap-1.5 bg-white text-navy font-bold hover:bg-cream"
                  >
                    <span>Explore Masterclasses</span>
                    <ArrowRight size={14} />
                  </Button>
                </a>

                {/* Audience chips */}
                <div className="flex flex-col gap-2">
                  <div className="h-[1px] w-full bg-white/10" />
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-[9px] font-mono tracking-widest text-[#7A86A8] uppercase">
                      Audience:
                    </span>
                    {chips.map((chip) => (
                      <span
                        key={chip}
                        className="text-[10px] font-sans text-white/80 bg-white/5 px-2.5 py-1 border border-white/10 whitespace-nowrap hover:border-white/30 hover:text-white transition-colors"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card B: For Organisation (Enterprise CRM Lead-Capture Track) - High Contrast / More presence */}
          <Reveal delay={0.2}>
            <div className="group h-full bg-[#131C43] border border-gold/15 hover:border-gold/45 transition-all duration-300 p-8 rounded-[4px] flex flex-col justify-between shadow-lg min-h-[340px]">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-full bg-gold/10 flex items-center justify-center border border-gold/20 text-gold-2">
                    <Building2 size={18} />
                  </div>
                  <span className="text-[10px] font-mono tracking-[0.2em] text-gold uppercase font-bold flex items-center gap-1">
                    <Sparkles size={11} className="text-gold animate-pulse" /> Organisation
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-2xl font-medium text-white group-hover:text-gold transition-colors">
                    For Your Organisation
                  </h3>
                  <p className="text-sm font-sans text-[#E1E7F5] leading-relaxed">
                    Programmes for your teams and leaders — private cohorts, custom curricula and annual partnerships, designed with an advisor.
                  </p>
                </div>
              </div>

              {/* Action to trigger LeadForm Modal */}
              <div className="flex flex-col gap-6 mt-8">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => openLeadModal("advisor", "enterprise", "Strategic Executive Growth Overview")}
                  className="w-full flex items-center justify-center gap-1.5 focus:ring-1 focus:ring-gold bg-gold text-navy font-bold hover:bg-gold-2"
                >
                  <span>Talk to an Advisor</span>
                  <ArrowRight size={14} />
                </Button>

                {/* Info badges */}
                <div className="flex flex-col gap-2">
                  <div className="h-[1px] w-full bg-white/10" />
                  <div className="flex items-center gap-4 text-[10px] text-white/70">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>Dedicated advisors</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>GST invoicing</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </Container>
    </Section>
  );
}
