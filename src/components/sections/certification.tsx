/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Reveal from "../motion/Reveal";
import { ShieldCheck, Award, QrCode } from "lucide-react";

export default function Certification() {
  return (
    <Section id="certification" theme="dark" className="border-b border-white/5 bg-navy">
      <Container className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Detail column (5 columns on lg) */}
        <div className="lg:col-span-6 flex flex-col gap-6 md:gap-7">
          <Reveal>
            <SectionHeading
              eyebrow="Credentials & Authority"
              title="Official Verification & Executive Credentials"
              titleItalicWord="Executive"
              subtitle="Every completed roadmap is backed by formal accreditation verified by India's primary business Bureau. Elevate your portfolio authority."
              theme="dark"
            />
          </Reveal>

          {/* List of bullets */}
          <div className="flex flex-col gap-6 font-sans">
            <Reveal delay={0.1} className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-gold/10 flex items-center justify-center text-gold mt-0.5 border border-gold/15 flex-none">
                <ShieldCheck size={13} />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-serif text-sm font-semibold text-white">National Registrar Listings</h4>
                <p className="text-xs text-muted leading-relaxed">Your serial verification code registers you indefinitely in The Economic Times Executive Guild directories, verified easily by corporate compliance offices.</p>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-gold/10 flex items-center justify-center text-gold mt-0.5 border border-gold/15 flex-none">
                <Award size={13} />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-serif text-sm font-semibold text-white">Board-Level Joint Signatures</h4>
                <p className="text-xs text-muted leading-relaxed">Each physical document holds the actual physical signatures of our veteran masters alongside the ET Secretariat seals.</p>
              </div>
            </Reveal>

            <Reveal delay={0.3} className="flex gap-4">
              <div className="h-6 w-6 rounded-full bg-gold/10 flex items-center justify-center text-gold mt-0.5 border border-gold/15 flex-none">
                <QrCode size={13} />
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-serif text-sm font-semibold text-white">Cryptographic QR Verification</h4>
                <p className="text-xs text-muted leading-relaxed">Includes a secure LinkedIn-compatible URL with immutable cryptographic verification hashes detailing cohort modules and simulation achievements.</p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Right Side: Interactive Certificate Mockup Card (6 columns on lg, aligned center) */}
        <div className="lg:col-span-6 flex justify-center w-full">
          <Reveal className="w-full max-w-md bg-raised border-2 border-gold/40 p-6 md:p-8 rounded-[3px] shadow-[0_12px_40px_rgba(201,162,39,0.06)] relative text-center overflow-hidden flex flex-col items-center">
            
            {/* Elegant classic double borders for certificates layout */}
            <div className="absolute inset-2 border border-gold/15 pointer-events-none" />

            {/* Micro background seal watermark */}
            <div className="absolute inset-0 m-auto h-48 w-48 rounded-full border border-gold/5 bg-transparent opacity-20 pointer-events-none flex items-center justify-center font-serif text-gold-2/5 font-black text-6xl italic select-none">ET</div>

            {/* Certificate Header logo */}
            <div className="relative z-10 flex flex-col items-center gap-1.5 mb-6">
              <div className="bg-et-red text-white font-serif font-black px-1.5 py-0.5 text-[10px] leading-none rounded-[1px]">ET</div>
              <span className="font-serif text-[11px] font-bold text-white tracking-[0.15em] uppercase">The Economic Times</span>
              <span className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">EXECUTIVE EDUCATION GUILD</span>
            </div>

            {/* Certificate Title */}
            <div className="relative z-10 flex flex-col gap-2 mb-6">
              <span className="font-sans text-[9px] font-mono tracking-widest text-gold uppercase">This credential confirms that</span>
              <span className="font-serif text-xl md:text-2xl font-semibold italic text-white tracking-wide">Vikram Singhania</span>
              <p className="font-sans text-[10px] text-muted leading-normal max-w-xs mx-auto">
                has successfully resolved the rigorous boardroom simulations and completed 4 continuous modules of the professional executive cohort
              </p>
              <span className="font-serif text-xs font-medium text-gold-2 tracking-wide block mt-1.5 uppercase">Generative AI Policy & Corporate Governance</span>
            </div>

            {/* Signatures & Seal Layer */}
            <div className="relative z-10 grid grid-cols-3 gap-4 items-end w-full mt-6 pt-4 border-t border-white/5">
              {/* Faculty Sig */}
              <div className="flex flex-col items-center gap-1">
                <span className="font-serif text-[11px] italic text-slate-300 font-normal leading-tight">A. Sharma</span>
                <span className="h-[1px] w-full bg-white/10" />
                <span className="text-[7px] font-mono text-muted uppercase tracking-wider">Lead Master Faculty</span>
              </div>

              {/* Central Holographic Seal */}
              <div className="flex justify-center items-center">
                <div className="h-10 w-10 md:h-12 md:w-12 rounded-full border border-gold-2/40 bg-gold/5 hover:bg-gold/10 transition-colors flex items-center justify-center text-gold shadow-inner">
                  <ShieldCheck size={18} className="stroke-[1.5px]" />
                </div>
              </div>

              {/* Secretariat Sig */}
              <div className="flex flex-col items-center gap-1">
                <span className="font-serif text-[11px] italic text-slate-300 font-normal leading-tight">M. Sen</span>
                <span className="h-[1px] w-full bg-white/10" />
                <span className="text-[7px] font-mono text-muted uppercase tracking-wider">ET Registrar General</span>
              </div>
            </div>

            {/* Bottom unique license code */}
            <div className="relative z-10 text-[7px] font-mono tracking-[0.2em] text-muted uppercase mt-6 select-none">
              LICENSE ID: ET-EXECUTIVE-81992-AI-SECBC
            </div>

          </Reveal>
        </div>

      </Container>
    </Section>
  );
}
