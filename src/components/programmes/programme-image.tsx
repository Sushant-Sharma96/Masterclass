/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { cn } from "../../lib/utils";
import { getSpeakerInitials } from "../../lib/programme-utils";
import type { Programme } from "../../types/programme";

interface ProgrammeImageProps {
  programme: Programme;
  className?: string;
  aspectClassName?: string;
  /** Use speaker portrait instead of course feature art (better for list thumbs). */
  preferSpeaker?: boolean;
  objectFit?: "cover" | "contain";
  objectPosition?: string;
  fillContainer?: boolean;
}

function resolveImageUrl(
  programme: Programme,
  preferSpeaker: boolean,
): string | null {
  if (preferSpeaker && programme.speakers[0]?.image) {
    return programme.speakers[0].image;
  }
  return programme.image;
}

function TypographicFallback({
  programme,
  className,
  compact = false,
}: {
  programme: Programme;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141b35] via-[#1c2545] to-[#0d1228] text-center",
        compact ? "px-3 py-4" : "px-6 py-8",
        className,
      )}
    >
      <span
        className={cn(
          "font-serif font-medium tracking-tight text-gold/35",
          compact ? "mb-2 text-2xl" : "mb-4 text-4xl",
        )}
        aria-hidden
      >
        {getSpeakerInitials(programme.speakers, programme.title)}
      </span>
      {!compact && (
        <p className="font-serif text-lg leading-snug text-cream/90 line-clamp-4 md:text-xl">
          {programme.title}
        </p>
      )}
    </div>
  );
}

export default function ProgrammeImage({
  programme,
  className,
  aspectClassName = "aspect-[16/10]",
  preferSpeaker = false,
  objectFit = "cover",
  objectPosition = "center top",
  fillContainer = false,
}: ProgrammeImageProps) {
  const [failed, setFailed] = useState(false);
  const imageUrl = resolveImageUrl(programme, preferSpeaker);
  const showFallback = !imageUrl || failed;
  const fitClass =
    objectFit === "contain" ? "object-contain" : "object-cover";

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#141b35]",
        !fillContainer && aspectClassName,
        fillContainer && "h-full w-full",
        className,
      )}
    >
      {!showFallback ? (
        <img
          src={imageUrl}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full",
            fitClass,
            objectPosition === "center top"
              ? "object-[center_top]"
              : objectPosition,
          )}
        />
      ) : (
        <TypographicFallback
          programme={programme}
          className="absolute inset-0"
          compact={preferSpeaker}
        />
      )}
    </div>
  );
}

/** Fixed square thumb for list rows — speaker portrait or initials, never flyer art. */
export function ProgrammeThumb({
  programme,
  size = 72,
  className,
}: {
  programme: Programme;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const speaker = programme.speakers[0];
  const dimension = `${size}px`;

  if (speaker?.image && !failed) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-sm border border-hairline bg-[#1a2238]",
          className,
        )}
        style={{ width: dimension, height: dimension }}
      >
        <img
          src={speaker.image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-[center_top] grayscale-[0.2] transition-[filter] duration-300 group-hover/row:grayscale-0"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-sm border border-hairline bg-gradient-to-br from-[#2a2240] via-[#1c2545] to-[#3a0f1a]/35",
        className,
      )}
      style={{ width: dimension, height: dimension }}
      aria-hidden
    >
      <span className="font-serif text-lg font-medium text-gold/45">
        {getSpeakerInitials(programme.speakers, programme.title)}
      </span>
    </div>
  );
}
