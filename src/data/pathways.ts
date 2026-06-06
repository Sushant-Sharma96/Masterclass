/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Learning Pathways — three ecosystem entry points (categories, not courses).

export interface Pathway {
  id: string;
  tag: string;
  name: string;
  descriptor: string;
  detail: string;
  cta: string;
  href: string;
  external?: boolean;
  /** Optional abstract/architectural atmosphere — Signature block only. */
  image?: string;
  featured?: boolean;
}

const ET = "https://masterclass.economictimes.indiatimes.com";

export const pathways: Pathway[] = [
  {
    id: "signature",
    tag: "IN PERSON",
    name: "Signature Masterclass",
    descriptor:
      "Premium, in-person flagship experiences — one to two days, limited seats.",
    detail: "Executive cohorts · limited seats",
    cta: "Explore Signature →",
    href: `${ET}/business-storytelling-masterclass`,
    external: true,
    featured: true,
  },
  {
    id: "virtual",
    tag: "LIVE ONLINE",
    name: "Virtual Guru Masterclass",
    descriptor:
      "Live online sessions with leading practitioners — global audience, Q&A, certificates.",
    detail: "Live · global · certificate",
    cta: "Explore Virtual →",
    href: `${ET}/generative-ai-in-hr-masterclass`,
    external: true,
  },
  {
    id: "library",
    tag: "ON-DEMAND",
    name: "Masterclass Library",
    descriptor:
      "A curated collection of recorded masterclasses — learn at your own pace.",
    detail: "Recorded · self-paced",
    cta: "Browse the Library →",
    href: `${ET}/recorded`,
    external: true,
  },
];
