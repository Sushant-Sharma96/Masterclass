/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Volume2, VolumeX, AlertTriangle } from "lucide-react";
import { EASE } from "../../lib/motion";

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string;
  title?: string;
}

export default function TrailerModal({ isOpen, onClose, videoUrl, title }: TrailerModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Escape key closes modal
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Fallback trailer url in case mixkit has slow loading or is offline
  const activeVideoUrl = videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-businesswoman-talking-at-a-conference-40116-large.mp4";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur Mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative w-full max-w-4xl bg-navy border border-white/10 rounded-sm overflow-hidden shadow-2xl z-20 flex flex-col"
          >
            {/* Header controls bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-raised/50 border-b border-white/5">
              <div className="flex flex-col">
                <span className="text-[9px] font-mono tracking-widest text-gold uppercase font-bold">Ambient Video Preview</span>
                <h3 className="font-serif text-sm md:text-base font-semibold text-white truncate max-w-[400px] md:max-w-[600px]">
                  {title ? `Trailer: ${title}` : "Masterclass Preview Trailer"}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full w-8 h-8 flex items-center justify-center border border-white/10 text-white hover:bg-white/5 hover:text-gold cursor-pointer focus:outline-none transition-colors"
                aria-label="Close Preview"
              >
                <X size={16} />
              </button>
            </div>

            {/* Video Canvas Block */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                src={activeVideoUrl}
                autoPlay
                controls
                playsInline
                className="w-full h-full object-contain"
                preload="metadata"
              >
                Your browser does not support HTML5 video streaming. Refer to official channels.
              </video>
            </div>

            {/* Bottom Credits Overlay */}
            <div className="p-4 bg-raised text-[10px] font-mono tracking-widest uppercase text-muted text-center border-t border-white/5 bg-raised/70">
              MOCK PREVIEW ACTIVE • DIRECT HIGH-FIDELITY ASSETS DELIVERED IN PRODUCTION SECURELY
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
