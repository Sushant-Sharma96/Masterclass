/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from "react";
import { cn } from "../../../lib/utils";
import { getProgrammeTopics } from "../../../lib/programmes";
import type { Programme } from "../../../types/programme";
import ProgrammeCard from "../programme";
import ProgrammeEmptyState from "../programme-empty-state";

const PAGE_SIZE = 12;

interface RecordedProgrammesViewProps {
  programmes: Programme[];
  className?: string;
}

export default function RecordedProgrammesView({
  programmes,
  className,
}: RecordedProgrammesViewProps) {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const topics = useMemo(() => getProgrammeTopics(programmes), [programmes]);

  const filtered = useMemo(() => {
    if (!activeTopic) return programmes;
    return programmes.filter((programme) =>
      programme.topics.includes(activeTopic),
    );
  }, [programmes, activeTopic]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  if (programmes.length === 0) {
    return <ProgrammeEmptyState />;
  }

  if (programmes.length === 1) {
    return (
      <div className={cn("max-w-2xl", className)}>
        <ProgrammeCard variant="flagship" data={programmes[0]} />
      </div>
    );
  }

  return (
    <div className={cn("space-y-8", className)}>
      {topics.length > 0 && (
        <div
          className="no-scrollbar flex flex-wrap gap-2 md:gap-3"
          role="group"
          aria-label="Filter by topic"
        >
          <button
            type="button"
            onClick={() => {
              setActiveTopic(null);
              setVisibleCount(PAGE_SIZE);
            }}
            className={cn(
              "shrink-0 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
              activeTopic === null
                ? "border-gold/40 text-gold"
                : "border-hairline text-muted hover:text-body",
            )}
          >
            All
          </button>
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => {
                setActiveTopic(topic);
                setVisibleCount(PAGE_SIZE);
              }}
              className={cn(
                "shrink-0 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                activeTopic === topic
                  ? "border-gold/40 text-gold"
                  : "border-hairline text-muted hover:text-body",
              )}
            >
              {topic}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted">
          No programmes match this topic.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((programme) => (
              <div key={programme.id}>
                <ProgrammeCard variant="catalog-card" data={programme} />
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className={cn(
                  "border border-hairline px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.14em] text-body",
                  "transition-colors duration-300 hover:border-gold/30 hover:text-cream",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                )}
              >
                Load more
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
