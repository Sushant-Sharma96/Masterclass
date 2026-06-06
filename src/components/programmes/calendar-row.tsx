/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { cn } from "../../lib/utils";
import type { CalendarRowItem } from "../../lib/calendar-items";

interface CalendarSpeakerAvatarProps {
  item: CalendarRowItem;
}

function CalendarSpeakerAvatar({ item }: CalendarSpeakerAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (item.speakerImage && !failed) {
    return (
      <img
        src={item.speakerImage}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={cn(
          "h-10 w-10 shrink-0 rounded-full border border-hairline object-cover object-[center_top]",
          "grayscale-[0.35] saturate-[0.85] transition-[filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover/calendar-row:grayscale-0 group-hover/calendar-row:saturate-100",
        )}
      />
    );
  }

  return (
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-gradient-to-br from-[#2a2240] via-[#1c2545] to-[#3a0f1a]/35 font-serif text-[11px] font-medium text-gold/50"
      aria-hidden
    >
      {item.speakerInitials}
    </span>
  );
}

interface CalendarRowProps {
  item: CalendarRowItem;
  onInterest: (item: CalendarRowItem) => void;
}

export default function CalendarRow({ item, onInterest }: CalendarRowProps) {
  const isExternal = item.href.startsWith("http");

  return (
    <article className="group/calendar-row grid grid-cols-1 gap-5 border-b border-hairline px-1 py-6 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.015] motion-reduce:transition-none lg:grid-cols-12 lg:items-center lg:gap-8">
      <div className="flex items-start gap-3 lg:col-span-2">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-raised text-gold-2"
          aria-hidden
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wider text-cream">
            {item.dateLabel}
          </p>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            {item.cohortLabel}
          </p>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-5">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em]",
              item.format === "LIVE" &&
                "border-gold/15 bg-gold/10 text-gold",
              item.format === "IN-PERSON" &&
                "border-white/10 bg-white/5 text-cream",
              item.format === "ON-DEMAND" &&
                "border-gold-dim bg-gold/5 text-gold-2",
            )}
          >
            {item.format === "LIVE" && (
              <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
            )}
            {item.format}
          </span>
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
            {item.topicLabel} category
          </span>
        </div>

        <h3 className="font-serif text-lg leading-snug text-cream md:text-xl">
          <a
            href={item.href}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="transition-colors duration-300 hover:text-gold-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            {item.title}
          </a>
        </h3>
      </div>

      <div className="flex min-w-0 items-center gap-3 lg:col-span-3">
        <CalendarSpeakerAvatar item={item} />
        <div className="min-w-0">
          {item.speakerName ? (
            <>
              <p className="truncate text-xs font-semibold text-body">
                {item.speakerName}
              </p>
              {item.speakerRole && (
                <p className="truncate font-mono text-[10px] uppercase tracking-wider text-muted">
                  {item.speakerRole}
                </p>
              )}
            </>
          ) : (
            <p className="font-serif text-sm italic text-body/70">
              Faculty to be announced
            </p>
          )}
        </div>
      </div>

      <div className="lg:col-span-2 lg:flex lg:justify-end">
        {item.status === "Open" ? (
          <a
            href={item.href}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={cn(
              "inline-flex w-full items-center justify-center bg-gold px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-navy",
              "transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-gold-2",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 motion-reduce:transition-none",
              "lg:w-auto",
            )}
          >
            {item.ctaLabel}
          </a>
        ) : item.status === "Upcoming" ? (
          <button
            type="button"
            onClick={() => onInterest(item)}
            className={cn(
              "inline-flex w-full items-center justify-center border border-white/20 bg-transparent px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-cream",
              "transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/40 hover:bg-white/5",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 motion-reduce:transition-none",
              "lg:w-auto",
            )}
          >
            Register interest
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onInterest(item)}
            className={cn(
              "inline-flex w-full items-center justify-center border border-dashed border-white/15 px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-muted",
              "transition-colors duration-300 hover:border-white/25 hover:text-body",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 motion-reduce:transition-none",
              "lg:w-auto",
            )}
          >
            Notify me
          </button>
        )}
      </div>
    </article>
  );
}
