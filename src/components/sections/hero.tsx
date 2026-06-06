/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import Container from "../layout/container";
import PortraitCard from "../media/portrait-card";
import Reveal from "../motion/Reveal";
import { masters } from "../../data/masters";
import { Master } from "../../types/content";

const STATS = [
  { value: "100K+", label: "Professionals reached" },
  { value: "500+", label: "Sessions conducted" },
  { value: "500+", label: "Speakers & experts" },
  { value: "4 Lakh+", label: "Learners engaged" },
];

// Final gold-italic headline word — calm faded cross-dissolve, looping.
const HEADLINE_WORDS = [
  "modern business.",
  "modern India.",
  "global enterprise.",
  "lasting institutions.",
];

function RotatingHeadlineWord() {
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HEADLINE_WORDS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [shouldReduceMotion]);

  // Reduced motion: render the first word statically, no animation.
  if (shouldReduceMotion) {
    return <span className="text-gold italic font-normal">{HEADLINE_WORDS[0]}</span>;
  }

  // Longest word reserves the line box so surrounding text never jumps.
  const longest = HEADLINE_WORDS.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className="relative block">
      <span className="invisible italic font-normal" aria-hidden="true">
        {longest}
      </span>
      <AnimatePresence>
        <motion.span
          key={index}
          initial={{ opacity: 0, filter: "blur(6px)", y: 6 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(6px)", y: -6 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-0 text-gold italic font-normal"
        >
          {HEADLINE_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

// Three equal columns; every card is the same width + 3:4 aspect (no random heights).
const COL_A: Master[] = [masters[0], masters[3]];
const COL_B: Master[] = [masters[1], masters[4]];
const COL_C: Master[] = [masters[2], masters[5]];

function WallColumn({
  items,
  trackClass,
}: {
  items: Master[];
  trackClass: string;
}) {
  // Render the set twice so translateY(-50%) loops seamlessly.
  return (
    <div className="flex-1 min-w-0 overflow-hidden">
      <div className={`flex flex-col gap-4 ${trackClass}`}>
        {[...items, ...items].map((m, i) => (
          <div key={`${m.id}-${i}`}>
            <PortraitCard master={m} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Very subtle parallax on the ambient background (≤24px).
  const bgY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 24]);

  return (
    <div
      ref={sectionRef}
      id="hero"
      className="relative bg-navy text-white overflow-hidden pt-[76px] lg:pt-[118px] pb-[48px] lg:pb-[64px]"
    >
      {/* Cinematic atmosphere — faint layered-audience photo behind everything */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1600&auto=format&fit=crop"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-[0.07] brightness-50 saturate-[0.7]"
        />
      </motion.div>

      {/* Volumetric warm light (not a lens-flare) */}
      <div className="absolute top-[18%] right-[-8%] w-[34rem] h-[34rem] rounded-full bg-gold-dim/15 blur-[150px] pointer-events-none z-0" />
      {/* Soft vignette */}
      <div className="absolute inset-0 z-0 pointer-events-none [background:radial-gradient(120%_90%_at_50%_30%,transparent_55%,rgba(8,11,26,0.85)_100%)]" />

      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-stretch">
        {/* Left copy block — 8px vertical rhythm */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <Reveal delay={0}>
            <div className="flex items-center gap-3 mt-2">
              <div className="h-px w-8 bg-gold/60"></div>
              <span className="font-sans text-gold uppercase tracking-[0.18em] text-[11px] font-semibold">
                Executive Education
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} yOffset={24} className="mt-6">
            <h1 className="font-serif font-medium text-[clamp(2.4rem,4.6vw,4.25rem)] leading-[1.04] tracking-[-0.01em] text-cream max-w-[16ch]">
              Learn from the leaders who built{" "}
              <RotatingHeadlineWord />
            </h1>
          </Reveal>

          <Reveal delay={0.16} className="mt-6">
            <p className="font-sans text-[16px] font-normal leading-[1.6] text-body max-w-[33rem]">
              Live masterclasses, executive workshops and signature experiences — led by the people
              shaping modern business and leadership.
            </p>
          </Reveal>

          {/* Understated stats — four equal columns, baseline-aligned, equal-height hairlines */}
          <Reveal delay={0.24} className="w-full mt-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10 pt-6 max-w-xl">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col gap-1.5 px-4 first:pl-0 border-white/10 even:border-l sm:border-l sm:first:border-l-0"
                >
                  <span className="font-serif text-[22px] leading-none text-white">{s.value}</span>
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-muted leading-tight">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* CTAs — always visible (no scroll-triggered reveal) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 w-full sm:w-auto mt-12">
            <a href="/programmes" className="w-full sm:w-auto">
              <button className="w-full inline-flex items-center justify-center rounded-full bg-cream px-8 py-3 font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-cream-ink transition-colors duration-300 hover:bg-cream-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 cursor-pointer">
                Explore Programs
              </button>
            </a>
            <a href="#paths" className="w-full sm:w-auto">
              <button className="group relative font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-white pb-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:rounded-[2px]">
                How It Works &rarr;
                <span className="pointer-events-none absolute -bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              </button>
            </a>
          </div>
        </div>

        {/* Right Masters Wall — matches the left column height (ends together) */}
        <div className="lg:col-span-6 relative w-full">
          {/* Desktop: slow auto-scrolling 3-col wall filling the matched column height (pause on hover) */}
          <div className="hero-wall hidden lg:block lg:absolute lg:inset-0 overflow-hidden rounded-xl">
            {/* Fade masks to navy, top & bottom */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-navy to-transparent z-20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy to-transparent z-20 pointer-events-none" />

            <div className="flex gap-3 h-full">
              <WallColumn items={COL_A} trackClass="hero-wall-track" />
              <WallColumn items={COL_B} trackClass="hero-wall-track--offset" />
              <WallColumn items={COL_C} trackClass="hero-wall-track--offset2" />
            </div>
          </div>

          {/* Mobile: horizontal swipe carousel (scroll-snap, drag) */}
          <div className="lg:hidden -mx-6 px-6">
            <div className="no-scrollbar snap-inline flex gap-4 overflow-x-auto pb-2">
              {masters.map((m) => (
                <div key={m.id} className="snap-start flex-none w-[240px]">
                  <PortraitCard master={m} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
