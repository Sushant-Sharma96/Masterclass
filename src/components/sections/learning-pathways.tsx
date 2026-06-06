/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import Container from "../layout/container";
import Section from "../layout/section";
import { cn } from "../../lib/utils";
import { pathways, Pathway } from "../../data/pathways";
import { EASE } from "../../lib/motion";

const signature = pathways.find((p) => p.featured)!;
const companions = pathways.filter((p) => !p.featured);

function PathwayCta({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-sans text-[13px] font-semibold tracking-[0.04em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1",
        className
      )}
    >
      {label}
    </span>
  );
}

function SignatureBlock({ pathway, variants }: { pathway: Pathway; variants: object; key?: string }) {
  const reduce = useReducedMotion();
  const hasImage = Boolean(pathway.image);

  return (
    <motion.article
      variants={variants}
      className="group relative md:col-span-2 lg:col-span-6 flex flex-col min-h-[360px] overflow-hidden border border-white/10 transition-colors duration-300 hover:border-white/20"
    >
      <a
        href={pathway.href}
        {...(pathway.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="relative flex flex-1 flex-col justify-between p-8 lg:p-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
      >
        {/* Atmosphere or tonal fallback */}
        <div className="absolute inset-0 z-0">
          {hasImage ? (
            <>
              <img
                src={pathway.image}
                alt=""
                referrerPolicy="no-referrer"
                className={cn(
                  "h-full w-full object-cover object-center brightness-[0.45] saturate-[0.6]",
                  !reduce && "transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                )}
              />
              <div className="absolute inset-0 bg-navy/80 transition-colors duration-300 group-hover:bg-navy/70" />
            </>
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-navy via-raised to-[#1a1714]" />
          )}
          {/* Faint gold corner accent */}
          <div className="absolute top-0 left-0 w-10 h-px bg-gold/50" aria-hidden="true" />
          <div className="absolute top-0 left-0 w-px h-10 bg-gold/50" aria-hidden="true" />
        </div>

        <div className="relative z-10 flex flex-col gap-4">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-gold-2">
            {pathway.tag}
          </span>
          <h3 className="font-serif text-3xl font-medium leading-[1.08] tracking-[-0.01em] text-cream">
            {pathway.name}
          </h3>
          <p className="font-sans text-[15px] font-normal leading-[1.6] text-body max-w-md">
            {pathway.descriptor}
          </p>
        </div>

        <div className="relative z-10 mt-8 flex flex-col gap-4 border-t border-white/10 pt-6">
          <p className="font-sans text-[12px] tracking-[0.06em] text-muted">{pathway.detail}</p>
          <span className="relative inline-flex w-fit text-gold-2 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold/60 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
            <PathwayCta label={pathway.cta} />
          </span>
        </div>
      </a>
    </motion.article>
  );
}

function CompanionBlock({ pathway, variants }: { pathway: Pathway; variants: object; key?: string }) {
  return (
    <motion.article
      variants={variants}
      className={cn(
        "group relative md:col-span-1 lg:col-span-3 flex flex-col border-t border-cream-line p-8 lg:p-10 transition-colors duration-300 hover:bg-cream/40",
        "md:border-t-0 lg:border-l lg:border-cream-line/80",
        pathway.id === "library" && "md:border-l md:border-cream-line/80"
      )}
    >
      <a
        href={pathway.href}
        {...(pathway.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="flex flex-1 flex-col justify-between gap-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm"
      >
        <div className="flex flex-col gap-4">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
            {pathway.tag}
          </span>
          <h3 className="font-serif text-2xl font-medium leading-[1.1] tracking-[-0.01em] text-cream-ink">
            {pathway.name}
          </h3>
          <p className="font-sans text-[15px] font-normal leading-[1.6] text-cream-mut">
            {pathway.descriptor}
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream-line pt-6">
          <p className="font-sans text-[12px] tracking-[0.06em] text-cream-mut">{pathway.detail}</p>
          <span className="relative inline-flex w-fit text-gold after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold/50 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
            <PathwayCta label={pathway.cta} />
          </span>
        </div>
      </a>
    </motion.article>
  );
}

export default function LearningPathways() {
  const reduce = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: reduce ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: reduce ? 0 : 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE },
    },
  };

  return (
    <Section
      id="learning-pathways"
      theme="cream"
      noPadding
      className="border-b border-cream-line py-24"
    >
      <Container>
        <motion.header
          initial={reduce ? undefined : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-12 lg:mb-16"
        >
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold mb-4">
            Where to begin
          </p>
          <h2 className="font-serif text-2xl md:text-3xl font-medium tracking-[-0.01em] text-cream-ink max-w-xl">
            Three pathways into executive learning.
          </h2>
        </motion.header>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-8 lg:gap-8"
        >
          <SignatureBlock pathway={signature} variants={itemVariants} />
          {companions.map((pathway) => (
            <CompanionBlock
              key={pathway.id}
              pathway={pathway}
              variants={itemVariants}
            />
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
