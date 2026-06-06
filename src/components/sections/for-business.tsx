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

const outcomes = [
  {
    title: "Aligned leadership",
    desc: "A shared language and approach across your senior team.",
  },
  {
    title: "Retention",
    desc: "Programmes that keep your best people growing — and staying.",
  },
  {
    title: "Real-world application",
    desc: "Frameworks your teams use the week they learn them.",
  },
  {
    title: "Measurable results",
    desc: "Clear reporting on participation, progress and outcomes.",
  },
];

const shapes = [
  {
    title: "Private cohorts",
    desc: "Programmes designed and delivered exclusively for your teams.",
  },
  {
    title: "Bulk seats",
    desc: "Seats managed centrally across programmes.",
  },
  {
    title: "Custom curricula",
    desc: "Curriculum designed around your organisation's goals.",
  },
  {
    title: "Annual partnerships",
    desc: "Multi-year learning relationships with reporting and advisory support.",
  },
];

const trustedNames = [
  "Tata Group",
  "Infosys",
  "HDFC Bank",
  "Wipro",
  "Reliance Industries",
  "Mahindra",
];

export default function ForBusiness() {
  const { openLeadModal } = useLeadDialog();

  return (
    <Section id="enquire" theme="dark" className="border-b border-white/5 bg-navy py-24 lg:py-[120px]">
      <Container className="flex flex-col gap-16 lg:gap-24">
        {/* A — Header */}
        <Reveal>
          <SectionHeading
            eyebrow="FOR ENTERPRISE"
            title="Upskill Your Leadership Team"
            titleItalicWord="Leadership"
            subtitle="We work with CHROs, L&D leaders and executives to design programmes for your teams — from a single cohort to a multi-year learning partnership."
            theme="dark"
          />
        </Reveal>

        {/* B — Balanced two-column band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left ~52% — 2×2 editorial grid */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <h3 className="font-serif text-xl font-medium text-white">
              What your organisation gains
            </h3>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12 lg:gap-x-12 lg:gap-y-14">
              {outcomes.map((item) => (
                <div key={item.title} className="flex flex-col gap-2">
                  <h4 className="font-serif text-[20px] font-medium leading-snug text-cream">
                    {item.title}
                  </h4>
                  <p className="font-sans text-[15px] leading-[1.6] text-body">{item.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right ~40% — calm editorial CTA block */}
          <Reveal delay={0.16} className="lg:col-span-5 lg:col-start-8 lg:self-center">
            <div className="flex flex-col gap-8 lg:gap-10 max-w-md">
              <div className="flex flex-col gap-4">
                <h3 className="font-serif text-[24px] font-medium leading-[1.3] text-cream">
                  Speak with our team about a programme for your organisation.
                </h3>
                <p className="font-sans text-[15px] leading-[1.6] text-body">
                  Discuss leadership development, private cohorts, annual partnerships and bulk
                  enrolment options with an advisor.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-start gap-x-8 gap-y-4">
                <button
                  type="button"
                  onClick={() => openLeadModal("corporate", "enterprise", "Enterprise programme")}
                  className="group inline-flex items-center gap-2 font-sans text-[15px] font-medium text-gold-2 hover:text-gold transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm"
                >
                  <span className={`${underlineDraw} group-hover:after:scale-x-100`}>
                    Talk to an advisor
                  </span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-1"
                    aria-hidden
                  />
                </button>
                <button
                  type="button"
                  onClick={() => openLeadModal("corporate", "enterprise", "Team pricing")}
                  className="group inline-flex items-center gap-1.5 font-sans text-[13px] text-white/45 hover:text-white/70 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm"
                >
                  <span className={`${underlineDraw} group-hover:after:scale-x-100`}>
                    Get team pricing
                  </span>
                  <span className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-1">
                    &rarr;
                  </span>
                </button>
              </div>

              <div className="pt-8 border-t border-white/10">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted mb-3">
                  Trusted by learning teams at
                </p>
                <p className="font-sans text-[14px] leading-relaxed text-muted">
                  {trustedNames.map((name, index) => (
                    <React.Fragment key={name}>
                      {index > 0 && <span className="text-white/20 mx-1.5">·</span>}
                      {name}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* C — Full-width magazine rows */}
        <div>
          <Reveal delay={0.24}>
            <h3 className="font-serif text-xl font-medium text-white">Ways to work with us</h3>
          </Reveal>
          <ul className="mt-2 border-t border-white/10">
            {shapes.map((item, index) => (
              <li key={item.title} className="group border-b border-white/10 py-7 lg:py-8">
                <Reveal
                  delay={0.24 + index * 0.08}
                  className="grid grid-cols-1 md:grid-cols-12 md:items-center gap-3 md:gap-6"
                >
                  <div className="md:col-span-3 lg:col-span-4">
                    <h4 className="font-serif text-[19px] font-medium text-cream">
                      <span className={`${underlineDraw} group-hover:after:scale-x-100`}>
                        {item.title}
                      </span>
                    </h4>
                  </div>
                  <p className="md:col-span-6 font-sans text-[15px] leading-[1.6] text-body">
                    {item.desc}
                  </p>
                  <div className="md:col-span-3 lg:col-span-2 md:text-right">
                    <button
                      type="button"
                      onClick={() => openLeadModal("corporate", "enterprise", item.title)}
                      className="group/link inline-flex items-center gap-1 font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-white/50 hover:text-white/80 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm"
                    >
                      <span className={`${underlineDraw} group-hover/link:after:scale-x-100`}>
                        Learn more
                      </span>
                      <span className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover/link:translate-x-1">
                        &rarr;
                      </span>
                    </button>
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
