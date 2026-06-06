/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  getCategoryLabel,
  getProgrammeCtaLabel,
  getSpeakerRoleLine,
} from "./programme-utils";
import type { Programme, ProgrammeCategory } from "../types/programme";

export type CalendarFormat = "LIVE" | "IN-PERSON" | "ON-DEMAND";
export type CalendarTrack = "Individual" | "Enterprise" | "Both";
export type CalendarStatus = "Open" | "Upcoming" | "Full";

export interface CalendarRowItem {
  id: number;
  programme: Programme;
  title: string;
  dateLabel: string;
  cohortLabel: string;
  format: CalendarFormat;
  topicLabel: string;
  topics: string[];
  track: CalendarTrack;
  status: CalendarStatus;
  href: string;
  ctaLabel: string;
  speakerName: string | null;
  speakerRole: string | null;
  speakerImage: string | null;
  speakerInitials: string;
}

const TOPIC_BUCKETS = [
  "AI",
  "Leadership",
  "Strategy",
  "Marketing",
  "Finance",
  "Legal",
  "HR",
] as const;

export type TopicBucket = (typeof TOPIC_BUCKETS)[number];

export function bucketTopic(topic: string): TopicBucket | string {
  const value = topic.toLowerCase();
  if (value.includes("ai")) return "AI";
  if (value.includes("leadership") || value.includes("boardroom")) {
    return "Leadership";
  }
  if (value.includes("strategy") || value.includes("management")) {
    return "Strategy";
  }
  if (value.includes("marketing") || value.includes("brand")) {
    return "Marketing";
  }
  if (
    value.includes("finance") ||
    value.includes("valuation") ||
    value.includes("audit")
  ) {
    return "Finance";
  }
  if (value.includes("legal") || value.includes("regulatory")) {
    return "Legal";
  }
  if (value.includes("hr") || value.includes("work")) {
    return "HR";
  }
  return topic;
}

export function getCalendarTopicFilters(items: CalendarRowItem[]): string[] {
  const buckets = new Set<string>();
  for (const item of items) {
    for (const topic of item.topics) {
      buckets.add(bucketTopic(topic));
    }
  }

  const ordered = TOPIC_BUCKETS.filter((bucket) => buckets.has(bucket));
  const extras = [...buckets].filter(
    (bucket) => !TOPIC_BUCKETS.includes(bucket as TopicBucket),
  );

  return ["All", ...ordered, ...extras.sort()];
}

function formatCalendarDate(date: Date | null): string {
  if (!date) return "ON DEMAND";
  return date
    .toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
}

function getFormat(category: ProgrammeCategory): CalendarFormat {
  if (category === "recorded") return "ON-DEMAND";
  if (category === "virtual") return "LIVE";
  return "IN-PERSON";
}

function getTrack(category: ProgrammeCategory): CalendarTrack {
  if (category === "workshop") return "Enterprise";
  if (category === "recorded") return "Individual";
  return "Both";
}

function getCohortLabel(programme: Programme): string {
  if (programme.duration) return programme.duration.toUpperCase();
  if (programme.sessionCount) {
    return `${programme.sessionCount} SESSIONS`;
  }
  if (programme.isRecorded) return "ON DEMAND";
  return getCategoryLabel(programme.category).toUpperCase();
}

function getStatus(programme: Programme): CalendarStatus {
  if (programme.isRecorded) return "Open";
  if (programme.isDated && programme.startDate) {
    return programme.startDate.getTime() > Date.now() ? "Open" : "Upcoming";
  }
  return "Upcoming";
}

function getSpeakerInitials(name: string): string {
  const parts = name.replace(/^(Dr\.|Prof\.)\s*/i, "").split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function programmeToCalendarRow(programme: Programme): CalendarRowItem {
  const primarySpeaker = programme.speakers[0] ?? null;
  const topicLabel =
    programme.topics[0] != null
      ? bucketTopic(programme.topics[0])
      : getCategoryLabel(programme.category);

  return {
    id: programme.id,
    programme,
    title: programme.title,
    dateLabel: formatCalendarDate(programme.startDate),
    cohortLabel: getCohortLabel(programme),
    format: getFormat(programme.category),
    topicLabel: String(topicLabel),
    topics: programme.topics,
    track: getTrack(programme.category),
    status: getStatus(programme),
    href: programme.href,
    ctaLabel: getProgrammeCtaLabel(programme),
    speakerName: primarySpeaker?.name ?? null,
    speakerRole: primarySpeaker ? getSpeakerRoleLine(primarySpeaker) : null,
    speakerImage: primarySpeaker?.image ?? null,
    speakerInitials: primarySpeaker
      ? getSpeakerInitials(primarySpeaker.name)
      : getSpeakerInitials(programme.title),
  };
}

export function buildCalendarItems(programmes: Programme[]): CalendarRowItem[] {
  return [...programmes]
    .map(programmeToCalendarRow)
    .sort((a, b) => {
      const aTime = a.programme.startDate?.getTime() ?? Number.MAX_SAFE_INTEGER;
      const bTime = b.programme.startDate?.getTime() ?? Number.MAX_SAFE_INTEGER;
      if (aTime !== bTime) return aTime - bTime;
      return a.title.localeCompare(b.title);
    });
}

export function flattenAllProgrammes(
  data: Record<ProgrammeCategory, { programmes: Programme[] }>,
): Programme[] {
  return [
    ...data["in-person"].programmes,
    ...data.virtual.programmes,
    ...data.workshop.programmes,
    ...data.recorded.programmes,
  ];
}

export function filterCalendarItems(
  items: CalendarRowItem[],
  activeTopic: string,
  activeTrack: string,
): CalendarRowItem[] {
  return items.filter((item) => {
    const topicMatch =
      activeTopic === "All" ||
      item.topicLabel === activeTopic ||
      item.topics.some((topic) => bucketTopic(topic) === activeTopic);

    const trackMatch =
      activeTrack === "All" ||
      item.track === activeTrack ||
      item.track === "Both";

    return topicMatch && trackMatch;
  });
}
