/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const ET = "https://masterclass.economictimes.indiatimes.com";

export const GRAND_MASTERS_HUB = `${ET}/grand-masters`;

export interface GrandMasterAvatar {
  name: string;
  role: string;
  image: string;
}

export interface GrandMasterProgram {
  speaker: string;
  title: string;
  role: string;
  image: string;
  href: string;
}

/** Live ET Grand Masters — avatar strip (from masterclass.economictimes.indiatimes.com). */
export const GRAND_MASTER_AVATARS: GrandMasterAvatar[] = [
  {
    name: "N.R. Narayana Murthy",
    role: "Founder",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4505_cover_picture_1671194792_57949.jpg",
  },
  {
    name: "Harsh Mariwala",
    role: "Chairman & Founder",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert__cover_picture_1659519676_99010.jpg",
  },
  {
    name: "Adar Poonawalla",
    role: "CEO",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4515_cover_picture_1687344485_64904.jpg",
  },
  {
    name: "Ronnie Screwvala",
    role: "Chairperson & Co-founder",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4503_cover_picture_1671195016_16170.jpg",
  },
  {
    name: "Puneet Dalmia",
    role: "Managing Director",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4506_cover_picture_1671195183_28876.jpg",
  },
  {
    name: "Martin Schwenk",
    role: "Former President & CEO",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4513_cover_picture_1663253835_29059.jpg",
  },
  {
    name: "Nadir Godrej",
    role: "Managing Director",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4508_cover_picture_1661176324_57720.jpg",
  },
  {
    name: "Manu Jain",
    role: "Former Global Vice President",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4512_cover_picture_1670405471_74243.jpg",
  },
];

/** Featured Grand Master programmes — 2×2 grid on homepage. */
export const GRAND_MASTER_PROGRAMS: GrandMasterProgram[] = [
  {
    speaker: "Martin Schwenk",
    title: "Leadership | customer centricity | Human resource management",
    role: "Former President & CEO",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4513_cover_picture_1663253835_29059.jpg",
    href: `${ET}/grandmasters/leadership-customer-centricity-human-resource-management/862`,
  },
  {
    speaker: "Harsh Mariwala",
    title: "Family Business | Leadership Entrepreneurship",
    role: "Chairman & Founder",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert__cover_picture_1659519676_99010.jpg",
    href: `${ET}/grandmasters/family-business-leadership-entrepreneurship/857`,
  },
  {
    speaker: "Ronnie Screwvala",
    title: "Entrepreneurship | Brand building",
    role: "Chairperson & Co-founder",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4503_cover_picture_1671195016_16170.jpg",
    href: `${ET}/grandmasters/entrepreneurship-brand-building/852`,
  },
  {
    speaker: "Anil Agarwal",
    title: "Teaches Team Building, Leadership and Entrepreneurial Spirit",
    role: "Executive Chairman",
    image:
      "https://img.etb2bimg.com/imgv2/width-550,height-350,resize_mode-1/retail_files/expert_4518_cover_picture_1675844931_23816.jpg",
    href: `${ET}/grandmasters/teaches-team-building-leadership-and-entrepreneurial-spirit/869`,
  },
];
