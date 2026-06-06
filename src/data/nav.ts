/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Data-driven definitions for the header mega-menu (NavDropdown).
// Program links point to the live ET Masterclass destinations.

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavColumn {
  title: string;
  links: NavLink[];
}

export interface MegaMenu {
  promo: {
    title: string;
    desc: string;
    href: string;
    external?: boolean;
  };
  columns: NavColumn[];
}

const ET = "https://masterclass.economictimes.indiatimes.com";

// Programme hub — hybrid browsing experience (Phase C).
export const PROGRAMS_HOME = "/programmes";

// Live ET Masterclass program destinations (reused across categories).
const P = {
  genAiHr: `${ET}/generative-ai-in-hr-masterclass`,
  aiSales: `${ET}/ai-for-sales-excellence-masterclass`,
  storytelling: `${ET}/business-storytelling-masterclass`,
  boardroom: `${ET}/boardroom-leadership-masterclass`,
  kotlerAaker: `${ET}/marketing-branding-workshop-by-philip-kotler-david-aaker`,
  dpdpa: `${ET}/workshop/digital-personal-data-protection-act-dpdpa-2023-mumbai/1662`,
  ccdr1: `${ET}/workshop/commercial-contracting-dispute-resolution-strategies-1ac/1668`,
  ccdr2: `${ET}/workshop/commercial-contracting-dispute-resolution-strategies-1ab/1667`,
  workshops: `${ET}/workshops`,
  recorded: `${ET}/recorded`,
};

export const programsMenu: MegaMenu = {
  promo: {
    title: "All Programmes",
    desc: "Browse the full calendar of live masterclasses, workshops and signature experiences.",
    href: "/programmes",
  },
  columns: [
    {
      title: "Signature Masterclasses",
      links: [
        { label: "Business Storytelling", href: `${ET}/business-storytelling-masterclass`, external: true },
        { label: "Boardroom Leadership", href: `${ET}/boardroom-leadership-masterclass`, external: true },
      ],
    },
    {
      title: "Virtual Masterclasses",
      links: [
        { label: "Generative AI in HR", href: `${ET}/generative-ai-in-hr-masterclass`, external: true },
        { label: "AI for Sales Excellence", href: `${ET}/ai-for-sales-excellence-masterclass`, external: true },
        {
          label: "Marketing & Branding — Kotler & Aaker",
          href: `${ET}/marketing-branding-workshop-by-philip-kotler-david-aaker`,
          external: true,
        },
      ],
    },
    {
      title: "Library & Workshops",
      links: [
        { label: "Masterclass Library (Recorded)", href: `${ET}/recorded`, external: true },
        { label: "All Workshops", href: `${ET}/workshops`, external: true },
        {
          label: "DPDPA 2023 (Mumbai)",
          href: `${ET}/workshop/digital-personal-data-protection-act-dpdpa-2023-mumbai/1662`,
          external: true,
        },
        {
          label: "Commercial Contracting & Dispute Resolution",
          href: `${ET}/workshop/commercial-contracting-dispute-resolution-strategies-1ac/1668`,
          external: true,
        },
        {
          label: "Commercial Contracting & Dispute Resolution II",
          href: `${ET}/workshop/commercial-contracting-dispute-resolution-strategies-1ab/1667`,
          external: true,
        },
      ],
    },
  ],
};

// Maven-style category bar — each category opens its own mega-menu.
export interface Category {
  label: string;
  menu: MegaMenu;
}

function makeCategory(label: string, links: NavLink[]): Category {
  return {
    label,
    menu: {
      promo: {
        title: `All in ${label}`,
        desc: `Explore ${label} masterclasses, workshops and upcoming sessions.`,
        href: PROGRAMS_HOME,
      },
      columns: [{ title: "Programmes", links }],
    },
  };
}

// Categories surfaced directly in the nav bar.
export const primaryCategories: Category[] = [
  makeCategory("AI & Innovation", [
    { label: "Generative AI in HR", href: P.genAiHr, external: true },
    { label: "AI for Sales Excellence", href: P.aiSales, external: true },
  ]),
  makeCategory("Business Strategy", [
    { label: "Boardroom Leadership", href: P.boardroom, external: true },
  ]),
  makeCategory("Marketing & Branding", [
    { label: "Marketing & Branding — Kotler & Aaker", href: P.kotlerAaker, external: true },
    { label: "Business Storytelling", href: P.storytelling, external: true },
  ]),
  makeCategory("HR & Future of Work", [
    { label: "Generative AI in HR", href: P.genAiHr, external: true },
    { label: "DPDPA 2023 (Mumbai)", href: P.dpdpa, external: true },
  ]),
  makeCategory("Legal & Regulatory", [
    { label: "DPDPA 2023 (Mumbai)", href: P.dpdpa, external: true },
    { label: "Commercial Contracting & Dispute Resolution", href: P.ccdr1, external: true },
    { label: "Commercial Contracting & Dispute Resolution II", href: P.ccdr2, external: true },
  ]),
];

// Remaining categories, surfaced under the "More" overflow dropdown.
export const moreCategories: Category[] = [
  makeCategory("AI for Business Growth", [
    { label: "AI for Sales Excellence", href: P.aiSales, external: true },
  ]),
  makeCategory("AI In HR", [{ label: "Generative AI in HR", href: P.genAiHr, external: true }]),
  makeCategory("Brand Building", [
    { label: "Business Storytelling", href: P.storytelling, external: true },
    { label: "Marketing & Branding — Kotler & Aaker", href: P.kotlerAaker, external: true },
  ]),
  makeCategory("Management & Strategy", [
    { label: "Boardroom Leadership", href: P.boardroom, external: true },
  ]),
];

// "More ▾" — remaining categories as columns + an All Categories promo.
export const moreMenu: MegaMenu = {
  promo: {
    title: "All Categories",
    desc: "Browse every category and the full programme calendar.",
    href: PROGRAMS_HOME,
  },
  columns: moreCategories.map((c) => ({ title: c.label, links: c.menu.columns[0].links })),
};

// Primary discovery links in row 2.
export const primaryLinks = {
  allProgrammes: PROGRAMS_HOME,
  workshops: P.workshops,
  library: P.recorded,
  masters: "#masters",
};
