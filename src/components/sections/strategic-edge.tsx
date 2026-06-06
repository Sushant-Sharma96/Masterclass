/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  Brain,
  Globe2,
  LayoutGrid,
  ShieldCheck,
  Star,
  Users,
  type LucideIcon,
} from "lucide-react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Reveal from "../motion/Reveal";
import RevealStagger, { RevealStaggerItem } from "../motion/RevealStagger";
import {
  STRATEGIC_EDGE_HEADLINE,
  STRATEGIC_PILLARS,
  STRATEGIC_PROOF_STATS,
  type StrategicIconId,
} from "../../data/strategic-edge";
import { cn } from "../../lib/utils";

const ICONS: Record<StrategicIconId, LucideIcon> = {
  users: Users,
  star: Star,
  brain: Brain,
  network: Globe2,
  frameworks: LayoutGrid,
  credibility: ShieldCheck,
};

function IconBadge({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-cream-line bg-cream-2",
        className,
      )}
    >
      <Icon className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden />
    </div>
  );
}

function ProofStatBlock({
  value,
  label,
  detail,
  iconId,
}: {
  value: string;
  label: string;
  detail: string;
  iconId: StrategicIconId;
}) {
  const Icon = ICONS[iconId];

  return (
    <div className="flex h-full min-h-[15.5rem] flex-col bg-white px-7 py-8 sm:min-h-[16.5rem] sm:px-9 sm:py-10 lg:px-10 lg:py-11">
      <div className="flex items-start gap-5">
        <IconBadge icon={Icon} />
        <div className="min-w-0 flex-1 pt-0.5">
          <p className="font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium leading-[0.95] tracking-tight text-cream-ink">
            {value}
          </p>
          <p className="mt-4 max-w-[20ch] font-sans text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-cream-ink/75 sm:text-xs">
            {label}
          </p>
        </div>
      </div>
      <p className="mt-auto pt-8 font-sans text-[15px] leading-[1.65] text-cream-mut">{detail}</p>
    </div>
  );
}

function PillarBlock({
  title,
  desc,
  iconId,
}: {
  title: string;
  desc: string;
  iconId: StrategicIconId;
}) {
  const Icon = ICONS[iconId];

  return (
    <div className="flex h-full flex-col bg-white px-7 py-8 sm:px-8 sm:py-9 lg:px-9 lg:py-10">
      <IconBadge icon={Icon} className="mb-6" />
      <h3 className="font-serif text-xl font-medium leading-snug text-cream-ink md:text-[1.375rem]">
        {title}
      </h3>
      <p className="mt-3 max-w-md font-sans text-[15px] leading-[1.65] text-cream-mut">{desc}</p>
    </div>
  );
}

export default function StrategicEdge() {
  return (
    <Section
      id="strategic-edge"
      theme="cream"
      noPadding
      className="relative border-y border-cream-line bg-cream-2 py-16 md:py-20 lg:py-24"
    >
      <Container className="max-w-[1365px]">
        <div className="flex flex-col gap-14 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow={STRATEGIC_EDGE_HEADLINE.eyebrow}
              title={STRATEGIC_EDGE_HEADLINE.title}
              titleItalicWord={STRATEGIC_EDGE_HEADLINE.titleItalicWord}
              subtitle={STRATEGIC_EDGE_HEADLINE.subtitle}
              theme="cream"
              className="max-w-3xl"
            />
          </Reveal>

          <RevealStagger staggerDelay={0.06}>
            <div className="overflow-hidden rounded-sm border border-cream-line bg-cream-line">
              <div className="grid grid-cols-1 gap-px bg-cream-line sm:grid-cols-2 sm:auto-rows-fr">
                {STRATEGIC_PILLARS.map((pillar) => (
                  <RevealStaggerItem key={pillar.title} className="h-full">
                    <PillarBlock title={pillar.title} desc={pillar.desc} iconId={pillar.icon} />
                  </RevealStaggerItem>
                ))}
              </div>
            </div>
          </RevealStagger>
        </div>
      </Container>
    </Section>
  );
}
