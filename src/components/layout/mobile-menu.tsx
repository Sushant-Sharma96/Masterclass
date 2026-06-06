/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Award, Calendar, Briefcase, ChevronDown, ArrowUpRight } from "lucide-react";
import { EASE } from "../../lib/motion";
import { primaryCategories, moreCategories, primaryLinks } from "../../data/nav";

const ET_LOGO_SRC = "https://img.etb2bimg.com/files/cp/36ff4fb426c6716d3433.png";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRIMARY_LINKS = [
  { name: "All Programmes", href: primaryLinks.allProgrammes, icon: Calendar, external: false },
  { name: "Workshops", href: primaryLinks.workshops, icon: Briefcase, external: true },
  { name: "The Masters", href: primaryLinks.masters, icon: Award, external: false },
];

const UTILITY_LINKS = [
  { name: "For Organisations", href: "#enquire" },
  { name: "Why ET", href: "#why-et" },
  { name: "Contact", href: "#final-cta" },
];

const ALL_CATEGORIES = [...primaryCategories, ...moreCategories];

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  // Keep one category accordion open at a time.
  const [openCat, setOpenCat] = useState<string | null>(null);

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[360px] bg-raised border-l border-white/5 flex flex-col"
          >
            {/* Top Drawer Controls */}
            <div className="flex items-center justify-between p-6 pb-5 border-b border-white/5">
              <a href="#hero" onClick={onClose} className="shrink-0">
                <img
                  src={ET_LOGO_SRC}
                  alt="ET Masterclass — From The Economic Times"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto"
                />
              </a>
              <button
                onClick={onClose}
                className="rounded-full w-8 h-8 flex items-center justify-center border border-white/15 text-white hover:bg-white/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                aria-label="Close navigation menu"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-5">
              {/* Discovery links */}
              <nav className="flex flex-col gap-1" aria-label="Discovery">
                {PRIMARY_LINKS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      onClick={onClose}
                      className="flex items-center gap-4 px-3 py-3 rounded-sm text-base text-body hover:bg-white/5 hover:text-white transition-all group font-serif font-medium"
                    >
                      <Icon size={18} className="text-gold group-hover:scale-110 transition-transform" />
                      <span className="flex-1">{link.name}</span>
                      {link.external && <ArrowUpRight size={14} className="text-muted" />}
                    </a>
                  );
                })}
              </nav>

              {/* Category accordions */}
              <p className="mt-6 mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                Categories
              </p>
              <div className="flex flex-col">
                {ALL_CATEGORIES.map((cat) => {
                  const expanded = openCat === cat.label;
                  return (
                    <div key={cat.label} className="border-b border-white/5">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setOpenCat(expanded ? null : cat.label)}
                        className="w-full flex items-center gap-3 px-3 py-3.5 text-left font-sans text-[15px] text-body hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-sm"
                      >
                        <span className="flex-1">{cat.label}</span>
                        <ChevronDown
                          size={16}
                          className={`text-muted transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-0.5 pb-3 pl-3">
                              <a
                                href={cat.menu.promo.href}
                                onClick={onClose}
                                className="px-2 py-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-gold-2 hover:text-gold"
                              >
                                {cat.menu.promo.title}
                              </a>
                              {cat.menu.columns[0].links.map((sub) => (
                                <a
                                  key={sub.href}
                                  href={sub.href}
                                  {...(sub.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                  onClick={onClose}
                                  className="flex items-start gap-1.5 px-2 py-1.5 font-sans text-[13px] leading-snug text-body hover:text-white transition-colors"
                                >
                                  <span>{sub.label}</span>
                                  {sub.external && <ArrowUpRight size={12} className="mt-0.5 shrink-0 text-muted" />}
                                </a>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Utility links */}
              <nav className="flex flex-col gap-1 mt-6" aria-label="Utility">
                {UTILITY_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="px-3 py-2.5 font-sans text-sm text-muted hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 pt-4 border-t border-white/5 flex flex-col gap-4">
              <a
                href="#enquire"
                onClick={onClose}
                className="w-full text-center bg-gold text-navy py-3 px-4 font-semibold text-xs uppercase tracking-widest hover:bg-gold-2 transition-all rounded-full"
              >
                Talk to an Advisor
              </a>
              <div className="text-center text-[10px] font-mono uppercase tracking-wider text-muted">
                The Economic Times • Executive Portal
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
