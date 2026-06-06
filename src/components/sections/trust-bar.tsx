/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import SectionHeading from "../ui/section-heading";
import Reveal from "../motion/Reveal";
import StatRow from "../editorial/stat-row";
import { IMPACT_HEADLINE, IMPACT_STATS } from "../../data/impact-proof";

export default function TrustBar() {
  return (
    <section
      id="institutes"
      className="relative z-20 border-y border-hairline bg-surface py-14 md:py-16 lg:py-20"
    >
      <Container className="max-w-[1365px]">
        <div className="flex flex-col items-center gap-10 md:gap-12 lg:gap-14">
          <Reveal className="w-full">
            <SectionHeading
              eyebrow={IMPACT_HEADLINE.eyebrow}
              title={IMPACT_HEADLINE.title}
              titleItalicWord={IMPACT_HEADLINE.titleItalicWord}
              subtitle={IMPACT_HEADLINE.subtitle}
              align="center"
              theme="dark"
              className="max-w-4xl"
            />
          </Reveal>

          <Reveal delay={0.06} className="w-full max-w-5xl">
            <StatRow stats={IMPACT_STATS} variant="panel" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
