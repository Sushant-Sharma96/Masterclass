/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";
import {
  isProgrammeCategory,
  PROGRAMME_CATEGORIES,
} from "../../lib/programmes";
import type { ProgrammeCategory } from "../../types/programme";

interface ProgrammeSegmentedControlProps {
  value: ProgrammeCategory;
  onChange: (category: ProgrammeCategory) => void;
  counts?: Partial<Record<ProgrammeCategory, number>>;
  className?: string;
}

export default function ProgrammeSegmentedControl({
  value,
  onChange,
  counts,
  className,
}: ProgrammeSegmentedControlProps) {
  return (
    <div
      className={cn(
        "relative border-b border-hairline",
        className,
      )}
      role="tablist"
      aria-label="Programme categories"
    >
      <div className="no-scrollbar flex gap-1 overflow-x-auto pb-px md:gap-2">
        {PROGRAMME_CATEGORIES.map(({ id, label }) => {
          const active = value === id;
          const count = counts?.[id];

          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`programmes-tab-${id}`}
              aria-selected={active}
              aria-controls={`programmes-panel-${id}`}
              onClick={() => onChange(id)}
              className={cn(
                "relative shrink-0 px-4 py-3 font-sans text-sm transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-navy",
                active ? "text-cream" : "text-muted hover:text-body",
              )}
            >
              <span className="whitespace-nowrap">
                {label}
                {count != null && (
                  <span className="ml-1.5 font-mono text-[11px] text-muted">
                    {count}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  "absolute inset-x-4 bottom-0 h-px origin-left bg-gold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  active ? "scale-x-100" : "scale-x-0",
                  "motion-reduce:transition-none",
                )}
                aria-hidden
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function readProgrammeTabFromUrl(): ProgrammeCategory {
  const params = new URLSearchParams(window.location.search);
  const tab = params.get("tab");
  if (tab && isProgrammeCategory(tab)) {
    return tab;
  }
  return "in-person";
}

export function writeProgrammeTabToUrl(category: ProgrammeCategory) {
  const url = new URL(window.location.href);
  url.searchParams.set("tab", category);
  window.history.replaceState({}, "", url);
}
