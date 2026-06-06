/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight } from "lucide-react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Reveal from "../motion/Reveal";
import { useLeadDialog } from "../ui/dialog-context";

const underlineDraw =
  "relative inline-block after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:opacity-40 after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:after:scale-x-100";

interface EnterpriseStory {
  id: string;
  client: string;
  detail?: string;
  challenge: string;
  outcome: string;
}

/** Placeholder stories — replace with real, named, permissioned case studies. */
const ENTERPRISE_STORIES: EnterpriseStory[] = [
  {
    id: "hdfc",
    client: "HDFC Securities",
    detail: "120 leaders · 6 months",
    challenge: "Scaling leadership capability across senior teams.",
    outcome: "A private cohort built around strategic decision-making.",
  },
  {
    id: "infosys",
    client: "Infosys",
    detail: "Cross-business · executive cohort",
    challenge: "Embedding AI readiness across business units.",
    outcome: "A unified executive AI framework.",
  },
];

export default function Testimonials() {
  const { openLeadModal } = useLeadDialog();

  return (
    <Section
      id="testimonials"
      theme="cream"
      className="relative border-b border-cream-line bg-cream-2 py-20 selection:bg-gold/30 selection:text-ink lg:py-28"
    >
      <Container className="max-w-[1365px]">
        <div className="flex flex-col gap-12 md:gap-14 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="ENTERPRISE IMPACT"
              title="Enterprise impact stories"
              theme="cream"
            />
          </Reveal>

          <ul className="border-t border-cream-line">
            {ENTERPRISE_STORIES.map((story, index) => (
              <li key={story.id} className="border-b border-cream-line">
                <Reveal delay={index * 0.08}>
                  <div className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-end lg:gap-x-12 lg:py-12">
                    <div className="lg:col-span-3">
                      <h3 className="font-serif text-xl font-medium text-cream-ink md:text-2xl">
                        {story.client}
                      </h3>
                      {story.detail && (
                        <p className="mt-2 font-sans text-xs tracking-wide text-cream-mut">
                          {story.detail}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 lg:col-span-7">
                      <p className="font-sans text-[15px] leading-relaxed text-cream-mut">
                        <span className="text-cream-ink">Challenge</span>
                        {" — "}
                        {story.challenge}
                      </p>
                      <p className="font-sans text-[15px] leading-relaxed text-cream-mut">
                        <span className="text-cream-ink">Outcome</span>
                        {" — "}
                        {story.outcome}
                      </p>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <button
                        type="button"
                        onClick={() =>
                          openLeadModal(
                            "brochure",
                            "enterprise",
                            `${story.client} case study`,
                          )
                        }
                        className="group inline-flex items-center gap-2 font-sans text-sm text-gold-2 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm"
                      >
                        <span className={`${underlineDraw} group-hover:after:scale-x-100`}>
                          Read case study
                        </span>
                        <ArrowRight
                          size={14}
                          strokeWidth={1.5}
                          aria-hidden
                          className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-1"
                        />
                      </button>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
