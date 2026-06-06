/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type VoiceTestimonialCategory =
  | "Leadership"
  | "AI & Tech"
  | "Strategy"
  | "Finance";

export interface VoiceTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Real headshot only — replace dummy URLs with permissioned learner photos. */
  image: string | null;
  category: VoiceTestimonialCategory;
}

export const VOICE_TESTIMONIAL_FILTERS = [
  "All",
  "Leadership",
  "AI & Tech",
  "Strategy",
] as const;

export type VoiceTestimonialFilter = (typeof VOICE_TESTIMONIAL_FILTERS)[number];
