/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Programme, ProgrammeCategory, Speaker } from "../types/programme";

export function getInitials(name: string): string {
  const parts = name.replace(/^(Dr\.|Prof\.)\s*/i, "").split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function getSpeakerInitials(speakers: Speaker[], title: string): string {
  if (speakers.length === 0) {
    return getInitials(title);
  }
  if (speakers.length === 1) {
    return getInitials(speakers[0].name);
  }
  return speakers
    .slice(0, 2)
    .map((speaker) => getInitials(speaker.name)[0])
    .join("");
}

export function formatProgrammeDate(date: Date | null): string | null {
  if (!date) return null;
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatProgrammeDateRange(programme: Programme): string | null {
  if (!programme.startDate) return null;

  const start = formatProgrammeDate(programme.startDate);
  if (!programme.endDate) return start;

  const sameDay =
    programme.startDate.toDateString() === programme.endDate.toDateString();
  if (sameDay) return start;

  const end = programme.endDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return `${start} – ${end}`;
}

export function formatProgrammePrice(
  price: Programme["price"],
): string | null {
  if (!price) return null;

  if (price.currency === "INR") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price.amount);
  }

  return `${price.currency} ${price.amount.toLocaleString("en-IN")}`;
}

export function getProgrammeCtaLabel(programme: Programme): string {
  if (programme.isRecorded) {
    return programme.price ? "Enrol" : "Watch now";
  }

  if (programme.category === "in-person") {
    return "Reserve seat";
  }

  return "Register";
}

export function getCategoryLabel(category: ProgrammeCategory): string {
  const labels: Record<ProgrammeCategory, string> = {
    "in-person": "In-Person",
    virtual: "Virtual",
    workshop: "Workshop",
    recorded: "Recorded",
  };
  return labels[category];
}

export function formatSpeakerCredit(speakers: Speaker[]): string | null {
  if (speakers.length === 0) return null;

  if (speakers.length === 1) {
    return speakers[0].name;
  }

  if (speakers.length === 2) {
    return `${speakers[0].name} & ${speakers[1].name}`;
  }

  if (speakers.length === 3) {
    return `${speakers[0].name}, ${speakers[1].name} & ${speakers[2].name}`;
  }

  const remaining = speakers.length - 2;
  return `${speakers[0].name}, ${speakers[1].name} & ${remaining} others`;
}

export function getSpeakerRoleLine(speaker: Speaker): string | null {
  if (speaker.designation && speaker.company) {
    return `${speaker.designation}, ${speaker.company}`;
  }
  return speaker.designation || speaker.company || null;
}
