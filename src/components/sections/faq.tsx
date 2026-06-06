/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Reveal from "../motion/Reveal";
import { ChevronDown, Smile, ShieldAlert } from "lucide-react";
import { cn } from "../../lib/utils";

interface FaqItem {
  id: string;
  q: string;
  a: string;
  category: "individual" | "enterprise";
}

const FAQ_DATA: FaqItem[] = [
  // Individual FAQs
  {
    id: "f1",
    category: "individual",
    q: "Who is eligible for ET Masterclass executive programs?",
    a: "Our masterclasses are tailored specifically for high-achieving leaders, including VPs, Senior Directors, Board Members, active founders, and experienced strategy managers. Prior professional leadership experience (typically 5+ years) ensures you derive optimal practical benefits from the intense boardroom case debates."
  },
  {
    id: "f2",
    category: "individual",
    q: "How are live classroom recordings managed?",
    a: "All synchronous live sessions are captured in high definition. Enrolled candidates secure private portal access to recordings within 12 hours of broadcast, along with master-signed frameworks, checklists, and regulatory reference copies."
  },
  {
    id: "f3",
    category: "individual",
    q: "What is your refund / deferral guarantee policy?",
    a: "If your executive responsibilities change prep-session, you can defer your seat coordinates to any future calendar cohort within 12 months with no penalty up to 5 days before starting. Written withdrawal requests receive a 100% refund."
  },
  {
    id: "f4",
    category: "individual",
    q: "Are the graduation certificates accredited by The Economic Times?",
    a: "Yes. Upon successful completion of any workshop, cohort, or flagship masterclass, you are issued an official cryptographic Executive Credentials certificate signed by the Lead Instructor containing verified Economic Times credentials for sharing on professional indices."
  },

  // Enterprise FAQs
  {
    id: "f5",
    category: "enterprise",
    q: "How do you coordinate bulk seat gifting and partnerships?",
    a: "We structure custom L&D accounts delivering prepaid enrollment credits across your corporate branches. Department heads can self-issue masterclass seat codes, reducing custom administration bottlenecks."
  },
  {
    id: "f6",
    category: "enterprise",
    q: "Are custom billing, POs, and GST invoicing supported?",
    a: "Yes. All corporate procurement bookings are issued full GST invoicing with corporate compliance codes matching institutional requirements. We integrate with leading procurement platforms directly."
  },
  {
    id: "f7",
    category: "enterprise",
    q: "Can you compile private enterprise custom modules for headquarters?",
    a: "Absolutely. Our design directors build dedicated cohorts or single-day on-site board retreats led by our verified masters, focusing on your proprietary transition challenge spreadsheets."
  },
  {
    id: "f8",
    category: "enterprise",
    q: "Do you integrate with internal SSO networks, security systems, and LMS platforms?",
    a: "Yes, for corporate packages containing &gt;50 candidates, we support SAML 2.0 / SSO credentials, SCIM provisioning, and automated progress reporting syncs straight to HubSpot, Salesforce, or your internal LMS systems."
  }
];

export default function Faq() {
  const [activeTab, setActiveTab] = useState<"individual" | "enterprise">("individual");
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = FAQ_DATA.filter((item) => item.category === activeTab);

  return (
    <Section id="faq" theme="cream" className="border-b border-cream-line bg-cream relative select-none selection:bg-gold/30 selection:text-ink">
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }} />
      
      <Container className="flex flex-col gap-10 md:gap-14 max-w-4xl">
        
        {/* Section Heading */}
        <Reveal>
          <SectionHeading
            eyebrow="DUAL FREQUENT QUESTIONS"
            title="Syllabus & Procurement Inquiries"
            titleItalicWord="Procurement"
            subtitle="Review common curriculum answers categorized clearly for individual candidates and enterprise procurement officers."
            theme="cream"
          />
        </Reveal>

        {/* Tab Selection Filter */}
        <Reveal>
          <div className="flex border-b border-[#EBE6DC] pb-4 justify-center items-center gap-4 text-xs font-mono uppercase tracking-widest">
            <button
              onClick={() => {
                setActiveTab("individual");
                setOpenId(null);
              }}
              className={cn(
                "px-5 py-2 hover:text-[#0D1228] transition-all flex items-center gap-1.5 cursor-pointer relative",
                activeTab === "individual" ? "text-gold font-bold bg-[#F7F3EC] border border-[#EBE6DC]" : "text-[#7A86A8]"
              )}
            >
              <Smile size={14} />
              <span>For Individuals</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("enterprise");
                setOpenId(null);
              }}
              className={cn(
                "px-5 py-2 hover:text-[#0D1228] transition-all flex items-center gap-1.5 cursor-pointer relative",
                activeTab === "enterprise" ? "text-gold font-bold bg-[#F7F3EC] border border-[#EBE6DC]" : "text-[#7A86A8]"
              )}
            >
              <ShieldAlert size={14} />
              <span>For procurement & L&D</span>
            </button>
          </div>
        </Reveal>

        {/* Custom Animated Accordion List */}
        <div className="flex flex-col gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-3"
            >
              {filteredFaqs.map((f) => {
                const isOpen = openId === f.id;
                return (
                  <div
                    key={f.id}
                    className="group flex flex-col bg-white border border-[#EBE6DC] hover:border-gold/30 rounded-[2px] transition-all duration-300"
                  >
                    {/* Accordion Trigger button */}
                    <button
                      onClick={() => toggleFaq(f.id)}
                      aria-expanded={isOpen}
                      className="flex items-center justify-between text-left p-5 md:p-6 cursor-pointer select-none focus:outline-none"
                    >
                      <span className="font-serif text-base md:text-lg font-semibold text-[#1A1714] group-hover:text-gold-2 transition-colors pr-4">
                        {f.q}
                      </span>
                      
                      {/* Rotating Gold Chevron Icon */}
                      <ChevronDown
                        size={15}
                        className={cn(
                          "text-gold shrink-0 transition-transform duration-300",
                          isOpen ? "transform rotate-180" : ""
                        )}
                      />
                    </button>

                    {/* Animated Collapsible Answer Block */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 md:px-6 md:pb-6 text-xs md:text-sm font-sans text-[#5A637A] leading-relaxed border-t border-[#EBE6DC] pt-4">
                            {f.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

      </Container>
    </Section>
  );
}
