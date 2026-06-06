/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Container from "../layout/container";
import Section from "../layout/section";
import Eyebrow from "../ui/eyebrow";
import CompactMasterTile from "../media/compact-master-tile";
import Reveal from "../motion/Reveal";
import { cn } from "../../lib/utils";
import {
  getMasterCategories,
  filterMasters,
  splitMastersIntoRows,
  type MasterFilterId,
} from "../../data/masters";
import { Master } from "../../types/content";

const underlineDraw =
  "relative inline-block after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold/50 after:transition-transform after:duration-[250ms] after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:after:scale-x-100";

const MIN_SCROLL_ITEMS = 4;

const WALL_ROW_COUNT = 2;

const ROW_CONFIG = [
  { direction: "left" as const, speed: "55" as const, height: 200 },
  { direction: "right" as const, speed: "75" as const, height: 210 },
];

function CompactScrollRow({
  items,
  direction,
  speed,
  height,
  animate,
}: {
  items: Master[];
  direction: "left" | "right";
  speed: "55" | "65" | "75";
  height: number;
  animate: boolean;
}) {
  const canScroll = animate && items.length >= MIN_SCROLL_ITEMS;
  const trackItems = canScroll ? [...items, ...items] : items;

  return (
    <div
      className={cn(
        "relative overflow-hidden py-0.5",
        !canScroll && "flex justify-center"
      )}
    >
      <div
        className={cn(
          "flex w-max items-end gap-3",
          canScroll && direction === "left" && "masters-compact-row--left",
          canScroll && direction === "right" && "masters-compact-row--right",
          canScroll && speed === "55" && "masters-compact-row--speed-55",
          canScroll && speed === "65" && "masters-compact-row--speed-65",
          canScroll && speed === "75" && "masters-compact-row--speed-75"
        )}
      >
        {trackItems.map((m, i) => (
          <div key={`${m.id}-${i}`}>
            <CompactMasterTile master={m} height={height} />
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryPills({
  active,
  onChange,
  categories,
}: {
  active: MasterFilterId;
  onChange: (id: MasterFilterId) => void;
  categories: ReturnType<typeof getMasterCategories>;
}) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2 pb-1 overflow-x-auto no-scrollbar"
      role="tablist"
      aria-label="Filter masters by category"
    >
      {categories.map((cat) => {
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat.id)}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 font-sans text-[12px] font-medium tracking-[0.02em] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
              isActive
                ? "border border-gold/35 bg-gold/10 text-gold-2"
                : "border border-white/10 text-muted hover:text-white/80 hover:border-white/20"
            )}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}

function CompactWall({
  filtered,
  rowCount,
  animate,
}: {
  filtered: Master[];
  rowCount: number;
  animate: boolean;
}) {
  const rows = splitMastersIntoRows(filtered, rowCount);

  return (
    <div className="masters-compact-wall relative flex w-full flex-col gap-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-navy to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-navy to-transparent" />

      {rows.map((rowItems, index) => {
        const config = ROW_CONFIG[index] ?? ROW_CONFIG[0];
        return (
          <div key={index}>
            <CompactScrollRow
              items={rowItems}
              direction={config.direction}
              speed={config.speed}
              height={config.height}
              animate={animate}
            />
          </div>
        );
      })}
    </div>
  );
}

export default function MastersRow() {
  const shouldReduceMotion = useReducedMotion();
  const animateWall = !shouldReduceMotion;
  const [activeCategory, setActiveCategory] = useState<MasterFilterId>("all");

  const categories = useMemo(() => getMasterCategories(), []);

  const filtered = useMemo(
    () => filterMasters(activeCategory),
    [activeCategory]
  );

  return (
    <Section
      id="masters"
      theme="dark"
      className="border-b border-white/5 bg-navy py-20 lg:py-28 overflow-hidden"
    >
      <Container>
        <Reveal className="flex flex-col items-center text-center gap-5 max-w-2xl mx-auto">
          <Eyebrow dot="gold">The Masters</Eyebrow>

          <h2 className="font-serif text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-tight text-cream">
            Learn from the{" "}
            <span className="font-serif italic font-normal text-gold-2">Masters</span>
          </h2>

          <p className="font-sans text-[16px] leading-[1.6] text-body max-w-xl">
            The practitioners who shaped industries — and the faculty your teams learn from.
          </p>
        </Reveal>
      </Container>

      <div className="mt-10 lg:mt-12 w-full">
        <Container className="mb-6">
          <Reveal delay={0.08}>
            <CategoryPills
              active={activeCategory}
              onChange={setActiveCategory}
              categories={categories}
            />
          </Reveal>
        </Container>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-screen max-w-[100vw] left-1/2 -translate-x-1/2"
          >
            <Reveal delay={0.12} className="hidden md:block">
              <CompactWall
                filtered={filtered}
                rowCount={WALL_ROW_COUNT}
                animate={animateWall}
              />
            </Reveal>

            <div className="md:hidden px-4">
              <div className="grid grid-cols-2 gap-3 max-h-[440px] overflow-y-auto no-scrollbar pb-2">
                {filtered.map((m) => (
                  <div key={m.id} className="flex justify-center">
                    <CompactMasterTile master={m} height={200} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <Container className="mt-10 flex justify-center">
          <Reveal delay={0.16}>
            <a
              href="/masters"
              className="group inline-flex items-center gap-2 font-sans text-[15px] font-medium text-gold-2 hover:text-gold transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm"
            >
              <span className={`${underlineDraw} group-hover:after:scale-x-100`}>
                Explore all masters
              </span>
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-1"
                aria-hidden
              />
            </a>
          </Reveal>
        </Container>
      </div>
    </Section>
  );
}
