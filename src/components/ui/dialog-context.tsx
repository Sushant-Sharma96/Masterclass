/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import LeadForm, { LeadVariant } from "./lead-form";

interface LeadDialogContextType {
  openLeadModal: (
    variant: LeadVariant,
    pipeline: "individual" | "enterprise",
    programName?: string
  ) => void;
  closeLeadModal: () => void;
}

const LeadDialogContext = createContext<LeadDialogContextType | undefined>(undefined);

export function useLeadDialog() {
  const context = useContext(LeadDialogContext);
  if (!context) {
    throw new Error("useLeadDialog must be used within a LeadDialogProvider");
  }
  return context;
}

export function LeadDialogProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [variant, setVariant] = useState<LeadVariant>("advisor");
  const [pipeline, setPipeline] = useState<"individual" | "enterprise">("individual");
  const [programName, setProgramName] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openLeadModal = (
    v: LeadVariant,
    pipe: "individual" | "enterprise",
    prog = ""
  ) => {
    triggerRef.current = document.activeElement as HTMLElement;
    setVariant(v);
    setPipeline(pipe);
    setProgramName(prog);
    setIsOpen(true);
  };

  const closeLeadModal = () => {
    setIsOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const isEnterpriseForm = variant === "corporate" && pipeline === "enterprise";

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLeadModal();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button, input, select, textarea, [href], [tabindex]:not([tabindex="-1"])'
    );
    focusable?.[0]?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <LeadDialogContext.Provider value={{ openLeadModal, closeLeadModal }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeLeadModal}
              className="absolute inset-0 bg-navy/80 backdrop-blur-sm cursor-pointer"
              aria-hidden
            />

            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={isEnterpriseForm ? "lead-dialog-title" : undefined}
              aria-label={isEnterpriseForm ? undefined : "Contact form"}
              initial={{ y: 4, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 4, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-surface border border-white/10 w-full max-w-lg shadow-[0_12px_40px_rgba(0,0,0,0.5)] rounded-none sm:rounded-[3px] overflow-hidden z-10 max-sm:max-h-[100dvh] max-sm:overflow-y-auto max-sm:h-full sm:p-1"
            >
              <button
                onClick={closeLeadModal}
                className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors h-7 w-7 rounded-full flex items-center justify-center p-0.5 hover:bg-white/5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 z-20"
                aria-label="Close form dialog"
                type="button"
              >
                <X size={16} />
              </button>

              {isEnterpriseForm && (
                <div className="px-6 pt-6 pb-2 sm:px-8 sm:pt-8">
                  <h2
                    id="lead-dialog-title"
                    className="font-serif text-xl font-medium text-cream pr-8"
                  >
                    Request a proposal
                  </h2>
                  <p className="mt-2 font-sans text-[15px] leading-[1.6] text-body">
                    Tell us a little about your team, and an advisor will be in touch to design the
                    right programme.
                  </p>
                </div>
              )}

              <LeadForm
                variant={variant}
                pipeline={pipeline}
                programName={programName}
                enterpriseInline={isEnterpriseForm}
                onSuccessCallback={() => {
                  setTimeout(() => {
                    closeLeadModal();
                  }, 2000);
                }}
                className={isEnterpriseForm ? "border-0 rounded-none sm:rounded-b-[3px]" : undefined}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </LeadDialogContext.Provider>
  );
}
