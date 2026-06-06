/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Tier = "guru" | "expert" | "legend";
export type MasterWallSize = "lg" | "md" | "sm";
export type MasterCategory =
  | "AI"
  | "Leadership"
  | "Marketing"
  | "Finance"
  | "Strategy"
  | "Technology"
  | "Innovation"
  | "Governance";

export type MasterCardWidth = "sm" | "md" | "lg";

export interface Master {
  id: string;
  name: string;
  role: string;
  company: string;
  tier: Tier;
  image: string;
  trailer?: string;
  credentials?: string;
  category: MasterCategory;
  /** Editorial width rhythm within marquee rows. */
  cardWidth?: MasterCardWidth;
  wallSize?: MasterWallSize;
}

export interface Programme {
  id: string;
  title: string;
  subtitle?: string;
  category: "AI" | "Leadership" | "Strategy" | "Marketing" | "Finance";
  format: "live" | "on-demand";
  nextDate?: string;
  instructor: string;
  price: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company?: string;
  image: string;
  featured?: boolean;
}

export interface Faq {
  id: string;
  q: string;
  a: string;
}

export interface Format {
  id: string;
  name: string;
  desc: string;
  meta: string;
}

export interface Path {
  id: string;
  audience: string;
  line: string;
  cta: string;
  href: string;
}
