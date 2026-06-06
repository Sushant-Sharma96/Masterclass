/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "../layout/container";
import Section from "../layout/section";
import Eyebrow from "../ui/eyebrow";
import Reveal from "../motion/Reveal";
import RevealStagger, { RevealStaggerItem } from "../motion/RevealStagger";
import {
  GRAND_MASTER_AVATARS,
  GRAND_MASTER_PROGRAMS,
  GRAND_MASTERS_HUB,
  type GrandMasterAvatar,
  type GrandMasterProgram,
} from "../../data/grand-masters";
import { cn } from "../../lib/utils";

function GrandMasterAvatarItem({ avatar, index }: { avatar: GrandMasterAvatar; index: number }) {
  return (
    <div
      className="group relative shrink-0"
      style={{ zIndex: GRAND_MASTER_AVATARS.length - index }}
    >
      <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-oxblood-2 transition-transform duration-300 group-hover:z-20 group-hover:scale-105 sm:h-16 sm:w-16 lg:h-[4.25rem] lg:w-[4.25rem]">
        <img
          src={avatar.image}
          alt={avatar.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top grayscale-[0.15] contrast-[1.05] transition-all duration-300 group-hover:grayscale-0"
        />
      </div>

      <div
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 w-max max-w-[12rem] -translate-x-1/2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
        role="tooltip"
      >
        <div className="rounded-sm border border-gold/20 bg-navy/95 px-3 py-2 text-center shadow-lg backdrop-blur-sm">
          <p className="font-serif text-sm text-cream">{avatar.name}</p>
          <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.12em] text-muted">
            {avatar.role}
          </p>
        </div>
      </div>
    </div>
  );
}

function GrandMasterProgramCard({ program }: { program: GrandMasterProgram }) {
  return (
    <a
      href={program.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full min-h-[11.5rem] bg-oxblood/70 transition-colors duration-300 hover:bg-oxblood focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold/60 sm:min-h-[12rem]"
    >
      <div className="flex h-full w-full gap-4 p-5 sm:gap-5 sm:p-6 lg:p-7">
        <div className="shrink-0 self-start">
          <div className="h-16 w-16 overflow-hidden rounded-full ring-1 ring-white/10 sm:h-[4.5rem] sm:w-[4.5rem]">
            <img
              src={program.image}
              alt={program.speaker}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top grayscale-[0.1] transition-all duration-500 group-hover:grayscale-0"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
            {program.speaker}
          </p>
          <h3 className="min-h-[3.25rem] font-serif text-lg font-medium leading-snug text-white transition-colors duration-300 group-hover:text-gold-2 sm:min-h-[3.5rem] sm:text-xl">
            {program.title}
          </h3>
          <p className="font-sans text-sm text-white/65">{program.role}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-cream/80 transition-colors duration-300 group-hover:text-gold">
            View Program
            <ArrowUpRight
              size={14}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </a>
  );
}

export default function GrandMasters() {
  return (
    <Section
      id="grand-masters"
      theme="oxblood"
      className="relative overflow-hidden border-y border-gold/10 py-16 md:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute right-[-10%] top-[-20%] h-[28rem] w-[28rem] rounded-full bg-gold/8 blur-[120px]"
        aria-hidden
      />

      <Container className="relative max-w-[1365px]">
        <div className="flex flex-col gap-10 md:gap-12 lg:gap-14">
          <Reveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div className="max-w-3xl">
                <Eyebrow dot="gold">The Pinnacle of Learning</Eyebrow>
                <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-white md:text-4xl lg:text-5xl">
                  The Grand Masters
                </h2>
                <p className="mt-4 max-w-[62ch] font-sans text-base leading-relaxed text-white/70 md:text-lg">
                  Immerse yourself in the brilliance of absolute legends. The architects of modern
                  industries reveal their unprecedented journeys and actionable blueprints.
                </p>
              </div>

              <a
                href={GRAND_MASTERS_HUB}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 self-start bg-gold px-6 py-3.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-navy transition-all duration-300 hover:bg-gold-2 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 lg:self-end"
              >
                View All Grand Masters
                <ArrowRight size={14} aria-hidden />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="no-scrollbar flex items-center overflow-x-auto pb-2 pt-1">
              <div className="flex items-center pl-1">
                {GRAND_MASTER_AVATARS.map((avatar, index) => (
                  <div
                    key={avatar.name}
                    className={cn(index > 0 && "-ml-3 sm:-ml-3.5 lg:-ml-4")}
                  >
                    <GrandMasterAvatarItem avatar={avatar} index={index} />
                  </div>
                ))}

                <a
                  href={GRAND_MASTERS_HUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-ml-3 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full bg-gold text-center font-sans text-[9px] font-bold uppercase leading-tight tracking-[0.08em] text-navy ring-2 ring-oxblood-2 transition-all duration-300 hover:bg-gold-2 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 sm:-ml-3.5 sm:h-16 sm:w-16 sm:text-[10px] lg:-ml-4 lg:h-[4.25rem] lg:w-[4.25rem]"
                  aria-label="View all Grand Masters"
                >
                  <span>many</span>
                  <span>more</span>
                </a>
              </div>
            </div>
          </Reveal>

          <RevealStagger staggerDelay={0.08}>
            <div className="overflow-hidden rounded-sm border border-white/10">
              <div className="grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2 md:auto-rows-fr">
                {GRAND_MASTER_PROGRAMS.map((program) => (
                  <RevealStaggerItem key={program.href} className="h-full">
                    <GrandMasterProgramCard program={program} />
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
