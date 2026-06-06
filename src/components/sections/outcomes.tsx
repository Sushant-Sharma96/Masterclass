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
import { cn } from "../../lib/utils";

/** Hero-consistent figure — matches "4 Lakh+ / Learners engaged" in hero.tsx */
const TRUST_LINE = "Trusted by 4 Lakh+ learners";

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

const QUOTE = {
  text: "Every discussion was practical, candid and immediately applicable.",
  attribution: "VP Strategy, Tata Digital",
};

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

          {/* Voices + trust — one editorial block, not a floating card */}
          <Reveal delay={0.12}>
            <div className="border-t border-cream-line pt-12 lg:pt-16">
              <p className="font-serif text-lg font-medium text-cream-ink/75 md:text-xl">
                {TRUST_LINE}
              </p>
              <figure className="mt-8 max-w-3xl lg:mt-10">
                <blockquote className="font-serif text-2xl font-medium leading-[1.25] tracking-tight text-cream-ink md:text-3xl lg:text-[2rem]">
                  &ldquo;{QUOTE.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 font-sans text-sm text-cream-mut md:text-[15px]">
                  — {QUOTE.attribution}
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
