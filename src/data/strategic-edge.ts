/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const STRATEGIC_EDGE_HEADLINE = {
  eyebrow: "The Strategic Edge",
  title: "Architecture of Leadership",
  titleItalicWord: "Leadership",
  subtitle:
    "We don't just deliver courses. We provide the structural blueprints leaders use to make sharper decisions, build stronger teams, and sustain market relevance.",
};

export type StrategicIconId =
  | "users"
  | "star"
  | "brain"
  | "network"
  | "frameworks"
  | "credibility";

/** Primary proof metrics — featured in the cream band. */
export const STRATEGIC_PROOF_STATS = [
  {
    value: "1,00,000+",
    label: "Learners trained across India",
    detail: "Executives, founders and functional heads from India's leading organisations.",
    icon: "users" as StrategicIconId,
  },
  {
    value: "4.7/5",
    label: "Average rating from working professionals",
    detail: "Consistently rated for faculty depth, practical relevance and session quality.",
    icon: "star" as StrategicIconId,
  },
] as const;

export const STRATEGIC_PILLARS = [
  {
    title: "Curated intelligence",
    desc: "Distilled wisdom from practitioners who have built, scaled and transformed real businesses — not textbook theory.",
    icon: "brain" as StrategicIconId,
  },
  {
    title: "Network capital",
    desc: "Access to an executive cohort of peers, mentors and industry chairs who stay with you beyond the programme.",
    icon: "network" as StrategicIconId,
  },
  {
    title: "Actionable frameworks",
    desc: "Battle-tested models and decision tools you can apply the week you return to your boardroom or business.",
    icon: "frameworks" as StrategicIconId,
  },
  {
    title: "Institutional credibility",
    desc: "Programmes backed by The Economic Times — India's most trusted voice in business and leadership.",
    icon: "credibility" as StrategicIconId,
  },
] as const;
