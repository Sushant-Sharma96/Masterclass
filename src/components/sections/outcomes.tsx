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
import VoicesBlock from "../editorial/voices-block";
import {
  voiceTestimonials,
  VOICES_TRUST_LINE,
} from "../../data/voice-testimonials";
import { cn } from "../../lib/utils";

const PILLARS = [
  {
    title: "Strategic judgement",
    desc: "The confidence to make complex decisions under pressure.",
  },
  {
    title: "Boardroom frameworks",
    desc: "Practical frameworks you apply the week you return.",
  },
  {
    title: "Executive network",
    desc: "Relationships with senior leaders that outlast the programme.",
  },
  {
    title: "Continuous learning",
    desc: "Access to ideas and faculty long after the sessions end.",
  },
];

export default function Outcomes() {
  return (
    <Section
      id="outcomes"
      theme="cream"
      className="relative border-b border-cream-line py-20 selection:bg-gold/30 selection:text-ink lg:py-28"
    >
      <Container className="max-w-[1365px]">
        <div className="flex flex-col gap-14 md:gap-16 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="OUTCOMES"
              title="What participants take back"
              theme="cream"
            />
          </Reveal>

          <RevealStagger
            className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10 lg:gap-x-12"
            staggerDelay={0.08}
          >
            {PILLARS.map((pillar, index) => (
              <RevealStaggerItem
                key={pillar.title}
                className={cn(
                  "border-t border-cream-line py-8 sm:py-10 lg:py-12",
                  index % 2 === 1 && "sm:border-l sm:pl-10 lg:pl-12",
                )}
              >
                <h3 className="font-serif text-xl font-medium leading-snug text-cream-ink md:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-md font-sans text-[15px] leading-relaxed text-cream-mut">
                  {pillar.desc}
                </p>
              </RevealStaggerItem>
            ))}
          </RevealStagger>

          <VoicesBlock
            trustLine={VOICES_TRUST_LINE}
            testimonials={voiceTestimonials}
          />
        </div>
      </Container>
    </Section>
  );
}
