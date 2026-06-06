/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProgrammeCategory =
  | "in-person"
  | "virtual"
  | "workshop"
  | "recorded";

export interface Speaker {
  name: string;
  image: string | null;
  designation: string | null;
  company: string | null;
}

export interface Programme {
  id: number;
  title: string;
  category: ProgrammeCategory;
  topics: string[];
  speakers: Speaker[];
  image: string | null;
  startDate: Date | null;
  endDate: Date | null;
  isDated: boolean;
  isLive: boolean;
  isRecorded: boolean;
  duration: string | null;
  sessionCount: number | null;
  venue: string | null;
  price: { amount: number; currency: string } | null;
  href: string;
  isFeatured: boolean;
}

export interface RawCategoryName {
  id?: number;
  name?: string;
}

export interface RawSpeaker {
  user_name?: string;
  picture?: string;
  designation?: string;
  company?: string;
}

export interface RawProgramme {
  id: number;
  name?: string;
  course_disp_name?: string;
  category_names?: RawCategoryName[];
  speakers?: RawSpeaker[];
  feature_image?: string;
  start_date?: string;
  end_date?: string;
  duration?: string;
  session_count?: number;
  venue?: string;
  course_price?: string | number | null;
  currency?: string;
  premium_url?: string;
  slug?: string;
  course_event_url?: string;
  is_feature?: number;
  course_type?: string;
}

export interface ProgrammesApiResponse {
  status?: boolean;
  data?: {
    courses?: RawProgramme[];
  };
  meta?: {
    count?: number;
    course_type?: string;
  };
}
