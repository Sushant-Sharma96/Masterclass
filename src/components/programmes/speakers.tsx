/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { cn } from "../../lib/utils";
import { formatSpeakerCredit, getSpeakerRoleLine } from "../../lib/programme-utils";
import type { Speaker } from "../../types/programme";

interface SpeakersProps {
  speakers: Speaker[];
  className?: string;
  /** Show designation line under name(s). */
  showRole?: boolean;
  size?: "sm" | "md" | "lg";
}

function SpeakerPortrait({
  speaker,
  size,
  className,
  style,
}: {
  speaker: Speaker;
  size: "sm" | "md" | "lg";
  className?: string;
  style?: React.CSSProperties;
}) {
  const [failed, setFailed] = useState(false);
  const dimensions = {
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-14 w-14",
  }[size];

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#1a2238]",
        dimensions,
        className,
      )}
      style={style}
    >
      {speaker.image && !failed ? (
        <img
          src={speaker.image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full object-cover object-[center_top]",
            "grayscale-[0.45] brightness-[0.88] saturate-[0.75] sepia-[0.15]",
            "transition-[filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "group-hover/speakers:grayscale-0 group-hover/speakers:brightness-[0.98] group-hover/speakers:saturate-[1.05]",
          )}
        />
      ) : (
        <span
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2a2240] via-[#1c2545] to-[#3a0f1a]/35 font-serif text-[10px] font-medium text-gold/50"
          aria-hidden
        >
          {speaker.name
            .replace(/^(Dr\.|Prof\.)\s*/i, "")
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase()}
        </span>
      )}
    </span>
  );
}

export default function Speakers({
  speakers,
  className,
  showRole = false,
  size = "md",
}: SpeakersProps) {
  if (speakers.length === 0) return null;

  const credit = formatSpeakerCredit(speakers);
  const roleLine =
    showRole && speakers.length === 1 ? getSpeakerRoleLine(speakers[0]) : null;

  if (speakers.length === 1) {
    return (
      <div className={cn("group/speakers flex items-center gap-3", className)}>
        <SpeakerPortrait speaker={speakers[0]} size={size} />
        <div className="min-w-0">
          <p className="font-serif text-sm text-cream line-clamp-1">
            {speakers[0].name}
          </p>
          {roleLine && (
            <p className="text-xs text-muted line-clamp-1">{roleLine}</p>
          )}
        </div>
      </div>
    );
  }

  const visible = speakers.slice(0, 3);
  const overflow = speakers.length - 3;

  return (
    <div className={cn("group/speakers flex items-center gap-3", className)}>
      <div className="flex items-center">
        {visible.map((speaker, index) => (
          <React.Fragment key={`${speaker.name}-${index}`}>
            <SpeakerPortrait
              speaker={speaker}
              size={size}
              className={index > 0 ? "-ml-2.5" : undefined}
              style={{ zIndex: visible.length - index }}
            />
          </React.Fragment>
        ))}
        {overflow > 0 && (
          <span
            className={cn(
              "-ml-2.5 relative z-0 inline-flex items-center justify-center rounded-full border border-white/10 bg-raised font-mono text-gold",
              size === "sm" && "h-9 w-9 text-[9px]",
              size === "md" && "h-11 w-11 text-[10px]",
              size === "lg" && "h-14 w-14 text-xs",
            )}
          >
            +{overflow}
          </span>
        )}
      </div>
      <p className="min-w-0 text-sm text-body/85">
        <span className="text-muted">with </span>
        <span className="font-serif text-cream">{credit}</span>
      </p>
    </div>
  );
}
