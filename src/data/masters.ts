/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Master, MasterCategory, MasterCardWidth } from "../types/content";

// Real ET experts — names, roles, and CDN images from img.etb2bimg.com.
// Expand toward 60+ by adding objects; categories drive filter pills dynamically.

const WIDTH_CYCLE: MasterCardWidth[] = ["sm", "md", "lg", "md", "sm"];

const CATEGORY_ORDER: MasterCategory[] = [
  "Leadership",
  "Marketing",
  "Finance",
  "Strategy",
  "Innovation",
  "Governance",
  "AI",
  "Technology",
];

function withWidth(master: Omit<Master, "cardWidth">, index: number): Master {
  return { ...master, cardWidth: WIDTH_CYCLE[index % WIDTH_CYCLE.length] };
}

const roster: Omit<Master, "cardWidth">[] = [
  {
    id: "m1",
    name: "Dr. Ram Charan",
    role: "Global Advisor to CEOs & Corporate Boards",
    company: "",
    tier: "legend",
    category: "Leadership",
    image: "https://img.etb2bimg.com/files/retail_files/int_1594230446.jpg",
  },
  {
    id: "m2",
    name: "Prof. Aswath Damodaran",
    role: "Valuation Guru",
    company: "",
    tier: "guru",
    category: "Finance",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert_4485_picture_1779258350_62169.jpg",
  },
  {
    id: "m3",
    name: "Prof. Philip Kotler",
    role: "Professor Emeritus of Marketing",
    company: "",
    tier: "legend",
    category: "Marketing",
    image:
      "https://img1.wsimg.com/isteam/ip/a53b688c-293a-4784-a01f-75c9461a886a/kotler-ems-1.png",
  },
  {
    id: "m4",
    name: "Dave Ulrich",
    role: "Speaker, Author, Professor",
    company: "",
    tier: "guru",
    category: "Leadership",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert__picture_1710416512_34523.jpg",
  },
  {
    id: "m5",
    name: "David Aaker",
    role: "Professor of Marketing Strategy at UC Berkeley",
    company: "",
    tier: "guru",
    category: "Marketing",
    image:
      "https://i.marketingprofs.com/assets/images/articles/lg/230713-podcast-David-Aaker-lg.jpg",
  },
  {
    id: "m6",
    name: "Marshall Goldsmith",
    role: "Consultant",
    company: "",
    tier: "legend",
    category: "Leadership",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert_4578_picture_1684838959_62864.jpg",
  },
  {
    id: "m7",
    name: "Vijay Govindarajan",
    role: "Prof. of Mgmt & Strategy, Tuck School of Business",
    company: "",
    tier: "guru",
    category: "Innovation",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert__picture_1684745493_94556.jpg",
  },
  {
    id: "m8",
    name: "Ameen Haque",
    role: "Founder",
    company: "",
    tier: "expert",
    category: "Leadership",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert__picture_1758197090_55709.jpg",
  },
  {
    id: "m9",
    name: "Nigel Penny",
    role: "Global Strategy Advisor",
    company: "",
    tier: "guru",
    category: "Strategy",
    image: "https://img.etb2bimg.com/files/retail_files/data_file_1648118242_74944.jpg",
  },
  {
    id: "m10",
    name: "Seth Godin",
    role: "Modern Marketing Guru",
    company: "",
    tier: "guru",
    category: "Marketing",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert__picture_1684744621_33205.jpg",
  },
  {
    id: "m11",
    name: "Neil Patel",
    role: "Digital Marketing Guru",
    company: "",
    tier: "legend",
    category: "Marketing",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert__picture_1684744697_95095.jpg",
  },
  {
    id: "m12",
    name: "Mitch Joel",
    role: "Innovation & Marketing Expert",
    company: "",
    tier: "expert",
    category: "Innovation",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert_4583_picture_1684841047_97418.jpg",
  },
  {
    id: "m13",
    name: "Lior Arussy",
    role: "Customer Experience Consultant",
    company: "",
    tier: "guru",
    category: "Strategy",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert_4587_picture_1684842814_79148.jpg",
  },
  {
    id: "m14",
    name: "John Mattone",
    role: "Executive Coach",
    company: "",
    tier: "guru",
    category: "Leadership",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert_4586_picture_1684841220_13002.jpg",
  },
  {
    id: "m15",
    name: "Shiv Shivakumar",
    role: "Group Executive President",
    company: "",
    tier: "guru",
    category: "Strategy",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert_4594_picture_1684842982_82105.jpg",
  },
  {
    id: "m16",
    name: "R. Gopalakrishnan",
    role: "Author & Corporate Advisor",
    company: "",
    tier: "guru",
    category: "Governance",
    image:
      "https://img.etb2bimg.com/files/retail_files/expert_4593_picture_1684842947_83729.jpg",
  },
];

export const masters: Master[] = roster.map(withWidth);

export type MasterFilterId = MasterCategory | "all";

/** Pills: "All Masters" + only categories that have at least one master. */
export function getMasterCategories(): { id: MasterFilterId; label: string }[] {
  const present = new Set(masters.map((m) => m.category));
  const dynamic = CATEGORY_ORDER.filter((c) => present.has(c)).map((c) => ({
    id: c as MasterFilterId,
    label: c,
  }));
  return [{ id: "all", label: "All Masters" }, ...dynamic];
}

export function filterMasters(category: MasterFilterId): Master[] {
  if (category === "all") return masters;
  return masters.filter((m) => m.category === category);
}

export function splitMastersIntoRows(items: Master[], rowCount: number): Master[][] {
  const rows: Master[][] = Array.from({ length: rowCount }, () => []);
  items.forEach((item, index) => {
    rows[index % rowCount].push(item);
  });
  return rows;
}

export function splitMastersIntoColumns(items: Master[], columnCount: number): Master[][] {
  const columns: Master[][] = Array.from({ length: columnCount }, () => []);
  items.forEach((item, index) => {
    columns[index % columnCount].push(item);
  });
  return columns;
}
