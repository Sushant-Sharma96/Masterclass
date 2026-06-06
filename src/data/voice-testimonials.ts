/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { VoiceTestimonial } from "../types/voice-testimonial";

/**
 * Dummy learner testimonials — replace names, quotes and images with permissioned ET content.
 * Images use ET CDN placeholders until real learner headshots are approved.
 */
export const voiceTestimonials: VoiceTestimonial[] = [
  {
    id: "v1",
    quote:
      "Every discussion was practical, candid and immediately applicable. I returned with frameworks my team used the following week.",
    name: "Rajit Talar",
    role: "Retired Petroleum Consultant",
    company: "IIT alumnus",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert__picture_1684745493_94556.jpg",
    category: "Leadership",
  },
  {
    id: "v2",
    quote:
      "The AI masterclass was a transformative experience — it gave our leadership team the confidence to move from pilots to production.",
    name: "Dr. Girish Mahajan",
    role: "Senior VP",
    company: "HiMedia Laboratories",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert_4594_picture_1684842982_82105.jpg",
    category: "AI & Tech",
  },
  {
    id: "v3",
    quote:
      "Investing for growth requires clarity under pressure. ET Masterclass gave me the confidence to make sharper capital allocation calls.",
    name: "Prerna Kapoor",
    role: "Associate Director",
    company: "Leading financial services firm",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert__picture_1758197090_55709.jpg",
    category: "Strategy",
  },
  {
    id: "v4",
    quote:
      "The cohort was exceptional — peers at my level, faculty who had actually led, and no theory for theory's sake.",
    name: "Amitava Banerjee",
    role: "Senior Partner",
    company: "Growth Horizon Advisors",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert__picture_1684744621_33205.jpg",
    category: "Finance",
  },
];

/** Hero-consistent — matches "4 Lakh+ / Learners engaged" in hero.tsx */
export const VOICES_TRUST_LINE = "Trusted by 4 Lakh+ learners";
