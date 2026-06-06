/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Divider from "../ui/divider";
import Reveal from "../motion/Reveal";
import RevealStagger, { RevealStaggerItem } from "../motion/RevealStagger";
import { formats } from "../../data/formats";
import { Sparkles } from "lucide-react";

export default function Formats() {
  return (
    <Section id="formats" theme="dark" className="border-b border-white/5">
      <Container className="flex flex-col gap-12 md:gap-16">
        
        {/* Section Heading */}
        <Reveal>
          <SectionHeading
            eyebrow="Taxonomy of Modules"
            title="Formats Engineered for Operating Calendars"
            titleItalicWord="Operating"
            subtitle="From single-day simulation deep dives to private residential grand masterclasses, select the format aligning with your learning velocity."
            theme="dark"
          />
        </Reveal>

        {/* Editorial list with hairline dividers */}
        <RevealStagger className="flex flex-col">
          {formats.map((f, idx) => (
            <RevealStaggerItem key={f.id}>
              {/* If not the first, show horizontal card boundary */}
              {idx > 0 && <Divider />}
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-8 items-center group hover:bg-white/[0.01] px-4 rounded-sm transition-colors">
                
                {/* Name / Category Left (4 Columns) */}
                <div className="lg:col-span-4 flex items-center gap-4">
                  <span className="font-mono text-xs text-gold font-bold">
                    [0{idx + 1}]
                  </span>
                  <h3 className="font-serif text-lg md:text-xl font-medium text-white group-hover:text-gold-2 transition-colors duration-300">
                    {f.name}
                  </h3>
                </div>

                {/* Description Center (5 Columns) */}
                <p className="lg:col-span-5 text-xs text-body leading-relaxed md:pr-4">
                  {f.desc}
                </p>

                {/* Meta details column Right (3 Columns) */}
                <div className="lg:col-span-3 flex lg:justify-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase text-muted font-medium bg-raised border border-white/5 py-1 px-3.5 rounded-sm">
                    <Sparkles size={11} className="text-gold" />
                    <span>{f.meta}</span>
                  </span>
                </div>

              </div>
            </RevealStaggerItem>
          ))}
        </RevealStagger>

      </Container>
    </Section>
  );
}
