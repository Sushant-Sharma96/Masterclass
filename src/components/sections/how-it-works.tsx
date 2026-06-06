/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Reveal from "../motion/Reveal";
import RevealStagger, { RevealStaggerItem } from "../motion/RevealStagger";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Submit Profile Enquiry",
      desc: "Specify your operating scope, department parameters, and learning goals via our secure corporate advisory channels."
    },
    {
      num: "02",
      title: "Access Closed Boardrooms",
      numColor: "text-gold",
      desc: "Participate in intense debate simulation sessions designed and synchronized around actual enterprise corporate developments."
    },
    {
      num: "03",
      title: "Join the Alumni Circle",
      desc: "Connect directly with fellow vice presidents and board members in physically private, hosted executive dinners."
    },
    {
      num: "04",
      title: "Secure Verification Credentials",
      desc: "Receive official, cryptographic Executive Education signatures issued directly by The Economic Times Secretariat."
    }
  ];

  return (
    <Section id="how-it-works" theme="cream" className="border-b border-cream-line">
      <Container className="flex flex-col gap-16">
        
        {/* Section Header with Cream styling */}
        <Reveal>
          <SectionHeading
            eyebrow="Structure & Format"
            title="How the Premium Curriculum Operates"
            titleItalicWord="Curriculum"
            subtitle="Engineered from the ground up for active directors and builders. Minimal theoretical overhead; maximum high-yield strategic alignment."
            theme="cream"
          />
        </Reveal>

        {/* 4 Steps Grid with Dashed Connector */}
        <div className="relative">
          {/* Dashed Connecting Line (Only visible on wide screens, centered vertically relative to circles) */}
          <div className="hidden lg:block absolute left-12 right-12 top-11 h-[1px] border-t-2 border-dashed border-gold/30 z-0" />

          <RevealStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((s, index) => (
              <RevealStaggerItem key={s.num} className="flex flex-col gap-5">
                
                {/* Visual Circle Indicator holding Step index */}
                <div className="flex items-center justify-between">
                  <div className="h-14 w-14 rounded-full bg-cream border border-cream-line flex items-center justify-center font-serif text-lg font-semibold text-cream-ink shadow-sm group-hover:border-gold/50 transition-colors z-10">
                    <span className="text-gold tracking-tight">{s.num}</span>
                  </div>
                  {/* Small link for mobile sequence */}
                  <span className="text-[10px] font-mono tracking-widest text-cream-mut uppercase md:hidden">Step 0{index + 1}</span>
                </div>

                {/* Text Block */}
                <div className="flex flex-col gap-2 pl-1">
                  <h3 className="font-serif text-lg font-medium text-cream-ink">
                    {s.title}
                  </h3>
                  <p className="text-xs font-sans text-cream-mut leading-relaxed">
                    {s.desc}
                  </p>
                </div>

              </RevealStaggerItem>
            ))}
          </RevealStagger>
        </div>

      </Container>
    </Section>
  );
}
