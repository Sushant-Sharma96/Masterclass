/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/** Verified ET Masterclass gurus section — sourced from production mcv4 experts grid. */

export interface GuruExpert {
  id: string;
  href: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
}

export const gurusSection = {
  eyebrow: "World Class Gurus",
  heading: "Learn from the Brightest Minds",
  subtext:
    "Direct access to the architects of global industries. Learn the playbooks of leadership from those who wrote them.",
  cta: {
    href: "/experts",
    text: "Top Experts & Gurus",
  },
  gridId: "mcv4-experts-grid",
  experts: [
    {
      id: "g1",
      href: "/experts",
      name: "Dr. Ram Charan",
      role: "Global Advisor to CEOs & Corporate Boards",
      image: "https://img.etb2bimg.com/files/retail_files/int_1594230446.jpg",
      imageAlt: "Dr. Ram Charan",
    },
    {
      id: "g2",
      href: "/experts",
      name: "Prof Aswath Damodaran",
      role: "Valuation Guru",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert_4485_picture_1779258350_62169.jpg",
      imageAlt: "Prof Aswath Damodaran",
    },
    {
      id: "g3",
      href: "/experts",
      name: "Prof. Philip Kotler",
      role: "Professor Emeritus of Marketing",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert__picture_1758197616_89985.jpg",
      imageAlt: "Prof. Philip Kotler",
    },
    {
      id: "g4",
      href: "/experts",
      name: "Dave Ulrich",
      role: "Speaker, Author, Professor",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert__picture_1710416512_34523.jpg",
      imageAlt: "Dave Ulrich",
    },
    {
      id: "g5",
      href: "/experts",
      name: "David Aaker",
      role: "Professor of Marketing Strategy at UC Berkeley",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert_4580_picture_1684839118_75185.jpg",
      imageAlt: "David Aaker",
    },
    {
      id: "g6",
      href: "/experts",
      name: "Marshall Goldsmith",
      role: "Consultant",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert_4578_picture_1684838959_62864.jpg",
      imageAlt: "Marshall Goldsmith",
    },
    {
      id: "g7",
      href: "/experts",
      name: "Vijay Govindarajan",
      role: "Prof. of Mgmt & Strategy, Tuck School of Business",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert__picture_1684745493_94556.jpg",
      imageAlt: "Vijay Govindarajan",
    },
    {
      id: "g8",
      href: "/experts",
      name: "Ameen Haque",
      role: "Founder",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert__picture_1758197090_55709.jpg",
      imageAlt: "Ameen Haque",
    },
    {
      id: "g9",
      href: "/experts",
      name: "Nigel Penny",
      role: "Global Strategy Advisor",
      image: "https://img.etb2bimg.com/files/retail_files/data_file_1648118242_74944.jpg",
      imageAlt: "Nigel Penny",
    },
    {
      id: "g10",
      href: "/experts",
      name: "Seth Godin",
      role: "Modern Marketing Guru",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert__picture_1684744621_33205.jpg",
      imageAlt: "Seth Godin",
    },
    {
      id: "g11",
      href: "/experts",
      name: "Neil Patel",
      role: "Digital Marketing Guru",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert__picture_1684744697_95095.jpg",
      imageAlt: "Neil Patel",
    },
    {
      id: "g12",
      href: "/experts",
      name: "Mitch Joel",
      role: "Innovation & Marketing Expert",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert_4583_picture_1684841047_97418.jpg",
      imageAlt: "Mitch Joel",
    },
    {
      id: "g13",
      href: "/experts",
      name: "Lior Arussy",
      role: "Consultants on Customer Experience",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert_4587_picture_1684842814_79148.jpg",
      imageAlt: "Lior Arussy",
    },
    {
      id: "g14",
      href: "/experts",
      name: "John Mattone",
      role: "World's top Executive Coach",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert_4586_picture_1684841220_13002.jpg",
      imageAlt: "John Mattone",
    },
    {
      id: "g15",
      href: "/experts",
      name: "Shiv Shivakumar",
      role: "Group Executive President",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert_4594_picture_1684842982_82105.jpg",
      imageAlt: "Shiv Shivakumar",
    },
    {
      id: "g16",
      href: "/experts",
      name: "R Gopalakrishnan",
      role: "Author and Corporate Advisor",
      image:
        "https://img.etb2bimg.com/files/retail_files/expert_4593_picture_1684842947_83729.jpg",
      imageAlt: "R Gopalakrishnan",
    },
  ] satisfies GuruExpert[],
} as const;
