/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import Eyebrow from "../ui/eyebrow";
import Reveal from "../motion/Reveal";
import RevealStagger, { RevealStaggerItem } from "../motion/RevealStagger";
import StrategicDifferenceSlider from "./strategic-difference-slider";
import { cn } from "../../lib/utils";

const PILLARS = [
  {
    title: "Senior cohorts",
    desc: "Your peers are VPs, directors and senior leaders.",
  },
  {
    title: "Direct faculty access",
    desc: "Learn directly from industry chairs and senior practitioners.",
  },
  {
    title: "Real boardroom cases",
    desc: "Sessions built around decisions and live debate.",
  },
  {
    title: "Backed by The Economic Times",
    desc: "Mentoring and review from India's leading business publication.",
  },
];

/** Shared eyebrow spacing — both columns share one grid row for baseline alignment. */
const EYEBROW_CLASS = "mb-0";

function ProofHeading() {
  return (
    <div className="flex max-w-3xl flex-col gap-3 md:gap-4">
      <h2 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-balance text-white md:text-4xl lg:text-5xl">
        Built for{" "}
        <span className="font-serif font-normal italic tracking-normal text-gold-2">
          Senior
        </span>{" "}
        Directors
      </h2>
      <p className="max-w-[66ch] font-sans text-base leading-relaxed text-muted md:text-lg">
        Programmes built around practical executive judgement — not theory.
      </p>
    </div>
  );
}

export default function WhyEt() {
  return (
    <Section
      id="why-et"
      theme="dark"
      className="relative border-b border-hairline py-16 lg:py-24"
    >
      <Container className="max-w-[1365px]">
        {/*
          2-row grid on lg: row 1 = matched eyebrows, row 2 = portrait + proof
          (portrait top aligns with heading; CTA + proof grid bottom-aligned via mt-auto)
        */}
        <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-stretch lg:gap-x-16 lg:gap-y-4 xl:gap-x-20">
          <div className="lg:col-span-5 lg:row-start-1">
            <Eyebrow dot="gold" className={EYEBROW_CLASS}>
              Learn from the best
            </Eyebrow>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1">
            <Eyebrow dot="live" className={EYEBROW_CLASS}>
              Architected Quality
            </Eyebrow>
          </div>

          <div className="flex min-h-0 flex-col lg:col-span-5 lg:row-start-2">
            <StrategicDifferenceSlider className="h-full min-h-0" />
          </div>

          <div className="flex min-h-0 flex-col lg:col-span-6 lg:col-start-7 lg:row-start-2">
            <div className="flex h-full min-h-0 flex-col">
              <Reveal delay={0.05} className="shrink-0">
                <ProofHeading />
              </Reveal>

              <RevealStagger
                className="mt-auto grid shrink-0 grid-cols-1 sm:grid-cols-2 sm:gap-x-8"
                staggerDelay={0.08}
              >
                {PILLARS.map((point, index) => (
                  <RevealStaggerItem
                    key={point.title}
                    className={cn(
                      "border-t border-hairline py-5 sm:py-6",
                      index % 2 === 1 && "sm:border-l sm:pl-8",
                    )}
                  >
                    <h3 className="font-serif text-base font-medium text-cream md:text-lg">
                      {point.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-muted">
                      {point.desc}
                    </p>
                  </RevealStaggerItem>
                ))}
              </RevealStagger>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
