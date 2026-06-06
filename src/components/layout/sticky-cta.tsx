/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Button from "../ui/button";
import { useLeadDialog } from "../ui/dialog-context";
import { CalendarClock, Sparkles } from "lucide-react";

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const { openLeadModal } = useLeadDialog();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 sm:p-5 bg-navy/90 backdrop-blur-md border-t border-white/5 md:border border-white/10 md:rounded-[4px] md:max-w-2xl md:mx-auto md:bottom-6 md:shadow-2xl flex flex-col xs:flex-row items-center justify-between gap-4 select-none"
        >
          <div className="hidden md:flex flex-col gap-0.5">
            <span className="text-[10px] font-mono tracking-widest text-gold uppercase flex items-center gap-1.5 font-bold">
              <Sparkles size={11} className="animate-pulse" /> Dual-Track Pathways
            </span>
            <span className="text-xs font-serif text-white font-medium">Reservations Active for Individual & Team Seats</span>
          </div>

          <div className="flex items-center gap-2.5 w-full xs:w-auto">
            <div className="hidden md:flex h-8 w-8 items-center justify-center rounded-full bg-gold/10 text-gold-2">
              <CalendarClock size={14} />
            </div>
            
            <div className="flex items-center gap-2 w-full xs:w-auto">
              <a href="/programmes" className="flex-1 xs:flex-none">
                <Button
                  size="sm"
                  variant="primary"
                  className="w-full text-[10px] font-mono tracking-widest uppercase px-4 py-2"
                >
                  Explore Masterclasses
                </Button>
              </a>
              
              <Button
                size="sm"
                variant="ghost"
                onClick={() => openLeadModal("corporate", "enterprise", "Strategic Corporate Request")}
                className="flex-1 xs:flex-none text-[10px] font-mono tracking-widest uppercase px-4 py-2 bg-white/5 border border-white/10 text-white hover:bg-gold hover:text-navy hover:border-gold transition-all"
              >
                For Teams
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
