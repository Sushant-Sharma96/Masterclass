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
import { useLeadDialog } from "../ui/dialog-context";
import { Compass, Sparkles, Sliders, ArrowRight } from "lucide-react";

export default function CustomExecEd() {
  const { openLeadModal } = useLeadDialog();

  const parameters = [
    {
      title: "Custom Curriculum Design",
      desc: "Build a custom learning outline focusing on your team's specific strategic goals, industry transitions, or internal leadership development initiatives."
    },
    {
      title: "Expert Mentorship",
      desc: "Our expert advisors help identify skills needs and map custom learning modules directly to your target operational markers."
    },
    {
      title: "Flexible Formats",
      desc: "Programs are scheduled globally, in-person, or in hybrid cohorts, fitting seamlessly into your organization's planning calendar."
    }
  ];

  return (
    <Section id="custom-education" theme="dark" className="border-b border-white/5 bg-[#141B35] relative select-none">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }} />
      
      <Container className="flex flex-col gap-10 md:gap-14">
        
        {/* Section Heading */}
        <Reveal>
          <SectionHeading
            eyebrow="BUILT FOR YOU"
            title="Custom & Executive Education"
            titleItalicWord="Custom"
            subtitle="Secure bespoke executive programs tailored exactly to your enterprise's complex operating structures, transaction horizons, and regulatory environments."
            theme="dark"
          />
        </Reveal>

        {/* Dynamic Parameter Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Block Grid (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {parameters.map((param, index) => (
              <Reveal key={param.title} delay={index * 0.05}>
                <div className="flex gap-4 p-5 bg-[#1C2545]/40 border border-white/5 rounded-[2px] hover:border-gold/30 hover:bg-[#1C2545]/70 transition-all duration-300">
                  <div className="flex-none h-10 w-10 bg-gold/5 border border-gold/15 rounded-full flex items-center justify-center text-gold-2">
                    <span className="font-serif text-sm font-bold">0{index + 1}</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">{param.title}</h4>
                    <p className="text-xs font-sans text-muted leading-relaxed">{param.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Right Block Call-to-Action Card (5 Cols) */}
          <div className="lg:col-span-5 bg-navy border border-white/10 p-8 rounded-[3px] flex flex-col justify-between min-h-[320px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 h-16 w-16 bg-gold/5 blur-2xl rounded-full" />
            
            <div className="flex flex-col gap-5 relative z-10">
              <div className="flex items-center justify-between">
                <Sliders className="text-gold-2" size={24} />
                <span className="text-[9px] font-mono tracking-widest text-[#7A86A8] uppercase font-black">
                  Advisor-Coordinated
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-2xl text-white font-medium leading-tight">
                  Design a Custom Initiative
                </h3>
                <p className="text-xs font-sans text-[#C8D0E6] leading-relaxed">
                  Connect immediately with our Executive design directors to configure tailored cohorts, direct curriculum overrides, or exclusive headquarters bootcamps.
                </p>
              </div>
            </div>

            <div className="mt-8 relative z-10">
              <Button
                variant="primary"
                size="md"
                onClick={() => openLeadModal("advisor", "enterprise", "Executive Design Program")}
                className="w-full flex items-center justify-center gap-1.5 bg-gold text-navy font-bold tracking-widest text-[11px]"
              >
                <span>Design a Program</span>
                <ArrowRight size={14} />
              </Button>
            </div>
          </div>

        </div>

      </Container>
    </Section>
  );
}
