/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";
import {
  formatProgrammeDateRange,
  formatProgrammePrice,
} from "../../lib/programme-utils";
import type { Programme } from "../../types/programme";

interface MetaProps {
  programme: Programme;
  className?: string;
}

export function MetaDate({ programme, className }: MetaProps) {
  if (!programme.isLive || !programme.isDated) return null;

  const label = formatProgrammeDateRange(programme);
  if (!label) return null;

  return (
    <p
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.16em] text-gold",
        className,
      )}
    >
      {label}
    </p>
  );
}

export function MetaDuration({ programme, className }: MetaProps) {
  const label =
    programme.duration ??
    (programme.sessionCount ? `${programme.sessionCount} sessions` : null);

  if (!label) return null;

  return (
    <p
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.14em] text-muted",
        className,
      )}
    >
      {label}
    </p>
  );
}

export function MetaVenue({ programme, className }: MetaProps) {
  if (!programme.venue) return null;

  return (
    <p className={cn("text-sm text-body/80", className)}>{programme.venue}</p>
  );
}

export function MetaPrice({ programme, className }: MetaProps) {
  const label = formatProgrammePrice(programme.price);
  if (!label) return null;

  return (
    <p
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.14em] text-cream",
        className,
      )}
    >
      {label}
    </p>
  );
}

export function MetaTopics({
  programme,
  className,
  limit = 2,
}: MetaProps & { limit?: number }) {
  if (programme.topics.length === 0) return null;

  const visible = programme.topics.slice(0, limit);
  const overflow = programme.topics.length - visible.length;

  return (
    <p className={cn("text-xs text-muted leading-relaxed", className)}>
      {visible.join(" · ")}
      {overflow > 0 ? ` · +${overflow}` : ""}
    </p>
  );
}

export function MetaFormat({ programme, className }: MetaProps) {
  return (
    <p
      className={cn(
        "font-mono text-[10px] uppercase tracking-[0.18em] text-muted",
        className,
      )}
    >
      {programme.category === "workshop"
        ? "Executive workshop"
        : programme.category === "virtual"
          ? "Live virtual"
          : programme.category === "in-person"
            ? "In-person masterclass"
            : "On demand"}
    </p>
  );
}
