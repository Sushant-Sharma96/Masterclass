/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";
import { MegaMenu, NavLink } from "../../data/nav";

interface NavDropdownProps {
  label: string;
  menu: MegaMenu;
  align?: "left" | "right";
  key?: string;
}

const OPEN_DELAY = 120;

function extProps(link: { external?: boolean }) {
  return link.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export default function NavDropdown({ label, menu, align = "left" }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const openTimer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();
  const panelId = useId();

  const clearTimers = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
  };
  const scheduleOpen = () => {
    clearTimers();
    openTimer.current = window.setTimeout(() => setOpen(true), OPEN_DELAY);
  };
  const scheduleClose = () => {
    clearTimers();
    closeTimer.current = window.setTimeout(() => setOpen(false), OPEN_DELAY);
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative shrink-0"
      onMouseEnter={scheduleOpen}
      onMouseLeave={scheduleClose}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        onFocus={scheduleOpen}
        className={cn(
          "group relative inline-flex items-center gap-1 whitespace-nowrap font-sans text-[13px] tracking-[0.04em] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:rounded-[2px] cursor-pointer",
          open ? "text-gold" : "text-white/55 hover:text-white"
        )}
      >
        {label}
        <ChevronDown
          size={13}
          className={cn("transition-transform duration-300", open && "rotate-180")}
        />
        <span
          className={cn(
            "pointer-events-none absolute -bottom-1.5 left-0 h-[1.5px] w-full origin-left bg-gold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`${label} menu`}
            initial={{ opacity: 0, y: reduce ? 0 : 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute top-full mt-3 w-max max-w-[min(760px,calc(100vw-3rem))] rounded-xl border border-white/10 bg-surface/95 backdrop-blur-xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] p-5",
              align === "right" ? "right-0" : "left-0"
            )}
          >
            <div className="flex flex-col gap-5 md:flex-row">
              {/* Promo tile */}
              <a
                href={menu.promo.href}
                {...extProps(menu.promo)}
                className="group/promo relative flex w-full md:w-[220px] shrink-0 flex-col justify-between gap-6 overflow-hidden rounded-lg border border-gold/20 bg-gradient-to-br from-raised to-[#241d12] p-5 transition-colors duration-300 hover:border-gold/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                <div>
                  <h4 className="font-serif text-lg font-semibold text-white leading-tight">
                    {menu.promo.title}
                  </h4>
                  <p className="mt-2 font-sans text-[12px] leading-relaxed text-body">
                    {menu.promo.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-2">
                  View all
                  <ArrowUpRight size={13} className="transition-transform duration-300 group-hover/promo:translate-x-0.5 group-hover/promo:-translate-y-0.5" />
                </span>
              </a>

              {/* Link columns — flex-wrap keeps small menus compact */}
              <div className="flex flex-1 flex-wrap gap-x-8 gap-y-5">
                {menu.columns.map((col) => (
                  <div key={col.title} className="flex min-w-[180px] flex-1 flex-col gap-2">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
                      {col.title}
                    </p>
                    <ul className="flex flex-col gap-0.5">
                      {col.links.map((link: NavLink) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            {...extProps(link)}
                            className="group/link flex items-start gap-1.5 rounded-md px-2 py-1.5 -mx-2 font-sans text-[13px] leading-snug text-white/60 transition-colors duration-200 hover:bg-gold/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                          >
                            <span>{link.label}</span>
                            {link.external && (
                              <ArrowUpRight
                                size={12}
                                className="mt-0.5 shrink-0 text-white/25 transition-colors duration-200 group-hover/link:text-gold-2"
                              />
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
