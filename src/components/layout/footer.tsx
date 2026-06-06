/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Container from "./container";
import Divider from "../ui/divider";
import { Send, ArrowUp } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSuccess(true);
      setEmail("");
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy border-t border-white/5 pt-16 pb-12 text-muted relative z-20">
      <Container>
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <div className="bg-et-red text-white font-serif font-black px-2 py-0.5 text-base rounded-[1px]">
                ET
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-sm font-semibold tracking-wider text-white uppercase leading-none">
                  Masterclass
                </span>
                <span className="text-[8px] font-mono uppercase tracking-[0.15em] text-muted leading-none mt-0.5">
                  EXECUTIVE EDUCATION
                </span>
              </div>
            </div>
            <p className="text-xs font-sans text-muted leading-relaxed max-w-sm">
              The premium executive leadership and board education platform of The Economic Times. Curated modules, immersive physical learning networks, and direct access to elite operational leaders.
            </p>
            {/* Newsletter Sign Up */}
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5 max-w-xs mt-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white">Subscribe to Executive briefings</span>
              {success ? (
                <div className="text-xs text-green font-sans bg-green/5 border border-green/10 p-2.5 rounded-sm">
                  ✓ Enrolled successfully. Weekly insights will arrive shortly.
                </div>
              ) : (
                <div className="relative flex items-center">
                  <input
                    type="email"
                    required
                    placeholder="name@corporation.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-raised border border-white/10 rounded-sm py-2 px-3 text-xs text-white focus:outline-none focus:border-gold/50 font-sans tracking-wide"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 text-muted hover:text-gold transition-colors duration-200 cursor-pointer"
                    aria-label="Submit Newsletter Form"
                  >
                    <Send size={14} />
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Col 2 - Pathways */}
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.15em] font-semibold text-white">Pathways</span>
            <ul className="flex flex-col gap-2.5 text-xs font-sans">
              <li><a href="#paths" className="hover:text-white transition-colors">C-Suite & Board Leaders</a></li>
              <li><a href="#paths" className="hover:text-white transition-colors">Founders & Scaling Teams</a></li>
              <li><a href="#paths" className="hover:text-white transition-colors">Growth & Strategy Managers</a></li>
              <li><a href="#paths" className="hover:text-white transition-colors">Young Management Pros</a></li>
            </ul>
          </div>

          {/* Col 3 - Active Formats */}
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.15em] font-semibold text-white font-serif">Learning Formats</span>
            <ul className="flex flex-col gap-2.5 text-xs font-sans">
              <li><a href="#formats" className="hover:text-white transition-colors">Grand Masterclasses</a></li>
              <li><a href="#formats" className="hover:text-white transition-colors">Curated Executive Cohorts</a></li>
              <li><a href="#formats" className="hover:text-white transition-colors">Live Boardroom Workshops</a></li>
              <li><a href="#formats" className="hover:text-white transition-colors">On-Demand Masterclasses</a></li>
            </ul>
          </div>

          {/* Col 4 - Enterprise */}
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.15em] font-semibold text-white">Advisory Portal</span>
            <ul className="flex flex-col gap-2.5 text-xs font-sans">
              <li><a href="#enquire" className="hover:text-white transition-colors">Corporate Enablement</a></li>
              <li><a href="#enquire" className="hover:text-white transition-colors">Bespoke Governance Audits</a></li>
              <li><a href="#why-et" className="hover:text-white transition-colors">Curated Research Boards</a></li>
              <li><a href="https://economictimes.indiatimes.com" target="_blank" rel="noreferrer" className="text-gold hover:text-gold-2 transition-colors">Learn & Grow Portal →</a></li>
            </ul>
          </div>
        </div>

        <Divider className="mb-8" />

        {/* Bottom Credits & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-wider">
          <div>
            © {new Date().getFullYear()} THE ECONOMIC TIMES / TIMES INTERACTIVE. SYSTEM-CERTIFIED CREDENTIALS.
          </div>
          <div className="flex items-center gap-6">
            <a href="#faq" className="hover:text-white transition-colors">Credentials Verification</a>
            <a href="#faq" className="hover:text-white transition-colors">Privacy Policy</a>
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-1.5 text-gold hover:text-gold-2 cursor-pointer transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
