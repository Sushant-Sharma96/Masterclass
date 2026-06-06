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

/** Matched eyebrow row — both columns share identical height + spacing. */
const EYEBROW_ROW = "mb-5 flex h-5 shrink-0 items-center";

function ProofHeading() {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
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
        <div className="grid grid-cols-1 items-stretch gap-y-12 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0 xl:gap-x-14">
          <div className="flex flex-col lg:col-span-5">
            <div className={EYEBROW_ROW}>
              <Eyebrow dot="gold">Learn from the best</Eyebrow>
            </div>
            <StrategicDifferenceSlider className="min-h-0 flex-1" />
          </div>

          <div className="flex flex-col lg:col-span-6 lg:col-start-7">
            <div className={EYEBROW_ROW}>
              <Eyebrow dot="live">Architected Quality</Eyebrow>
            </div>

            <div className="flex min-h-0 flex-1 flex-col">
              <Reveal delay={0.05} className="shrink-0">
                <ProofHeading />
              </Reveal>

              <RevealStagger
                className="mt-8 grid shrink-0 grid-cols-1 border-t border-hairline sm:grid-cols-2 lg:mt-auto lg:pt-2"
                staggerDelay={0.08}
              >
                {PILLARS.map((point, index) => (
                  <RevealStaggerItem
                    key={point.title}
                    className={cn(
                      "py-6 sm:py-7",
                      index < 2 && "border-b border-hairline",
                      index % 2 === 0 && "sm:border-r sm:pr-8",
                      index % 2 === 1 && "sm:pl-8",
                      index < PILLARS.length - 1 && "max-sm:border-b max-sm:border-hairline",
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
