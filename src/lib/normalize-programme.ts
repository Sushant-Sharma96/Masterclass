/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type {
  Programme,
  ProgrammeCategory,
  RawProgramme,
  Speaker,
} from "../types/programme";

export const RETAIL_FILES_BASE =
  "https://img.etb2bimg.com/files/retail_files";

const ET_SITE_BASE = "https://masterclass.economictimes.indiatimes.com";

export function parseDate(value: string | undefined | null): Date | null {
  if (!value || value.startsWith("0000-00-00")) {
    return null;
  }

  const parsed = new Date(value.replace(" ", "T"));
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function toTitleCaseWord(word: string): string {
  if (!word) return word;
  if (/^\d+$/.test(word)) return word;
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export function normDuration(
  duration: string | undefined | null,
  sessionCount: number | undefined | null,
): string | null {
  const trimmed = (duration ?? "").trim();
  if (trimmed) {
    return trimmed
      .split(/\s+/)
      .map((part) => toTitleCaseWord(part))
      .join(" ");
  }

  if (sessionCount != null && sessionCount > 0) {
    return `${sessionCount} sessions`;
  }

  return null;
}

function normalizeSpeakers(rawSpeakers: RawProgramme["speakers"]): Speaker[] {
  return (rawSpeakers ?? []).map((speaker) => ({
    name: speaker.user_name?.trim() || "Speaker",
    image: speaker.picture
      ? `${RETAIL_FILES_BASE}/${speaker.picture}`
      : null,
    designation: speaker.designation?.trim() || null,
    company: speaker.company?.trim() || null,
  }));
}

function normalizeHref(raw: RawProgramme): string {
  const premium = raw.premium_url?.trim();
  if (premium) {
    return premium.startsWith("http") ? premium : `${ET_SITE_BASE}${premium}`;
  }

  const slug = raw.slug?.trim();
  if (slug) {
    return `${ET_SITE_BASE}/${slug}`;
  }

  const eventUrl = raw.course_event_url?.trim();
  if (eventUrl) {
    return eventUrl.startsWith("http")
      ? eventUrl
      : `${ET_SITE_BASE}${eventUrl}`;
  }

  return "#";
}

function normalizePrice(raw: RawProgramme): Programme["price"] {
  const amount = Number(raw.course_price);
  if (!Number.isFinite(amount) || amount <= 0) {
    return null;
  }

  return {
    amount,
    currency: raw.currency?.trim() || "INR",
  };
}

export function normalizeProgramme(
  raw: RawProgramme,
  category: ProgrammeCategory,
): Programme {
  const startDate = parseDate(raw.start_date);
  const endDate = parseDate(raw.end_date);
  const sessionCount =
    raw.session_count != null ? Number(raw.session_count) : null;

  return {
    id: raw.id,
    title: (raw.name || raw.course_disp_name || "Untitled programme").trim(),
    category,
    topics: (raw.category_names ?? [])
      .map((item) => item.name?.trim())
      .filter((name): name is string => Boolean(name)),
    speakers: normalizeSpeakers(raw.speakers),
    image: raw.feature_image
      ? `${RETAIL_FILES_BASE}/${raw.feature_image}`
      : null,
    startDate,
    endDate,
    isDated: startDate != null,
    isLive: category !== "recorded" && startDate != null,
    isRecorded: category === "recorded",
    duration: normDuration(raw.duration, sessionCount),
    sessionCount: Number.isFinite(sessionCount) ? sessionCount : null,
    venue: raw.venue?.trim() || null,
    price: normalizePrice(raw),
    href: normalizeHref(raw),
    isFeatured: raw.is_feature === 1,
  };
}

/** Parse JSON-in-string fields for detail pages; returns null on failure. */
export function parseJsonField<T = unknown>(
  value: string | undefined | null,
): T | null {
  if (!value?.trim()) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}
