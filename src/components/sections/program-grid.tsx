/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from "react";
import Container from "../layout/container";
import Section from "../layout/section";
import SectionHeading from "../ui/section-heading";
import Reveal from "../motion/Reveal";
import CalendarRow from "../programmes/calendar-row";
import { useLeadDialog } from "../ui/dialog-context";
import { cn } from "../../lib/utils";
import {
  buildCalendarItems,
  filterCalendarItems,
  flattenAllProgrammes,
  getCalendarTopicFilters,
  type CalendarRowItem,
} from "../../lib/calendar-items";
import { getAllProgrammes } from "../../lib/programmes";
import ProgrammeCta from "../programmes/programme-cta";

const TRACKS = ["All", "Individual", "Enterprise"];

export default function ProgramGrid() {
  const { openLeadModal } = useLeadDialog();
  const [items, setItems] = useState<CalendarRowItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTopic, setActiveTopic] = useState("All");
  const [activeTrack, setActiveTrack] = useState("All");

  useEffect(() => {
    let cancelled = false;

    getAllProgrammes()
      .then((data) => {
        if (cancelled) return;
        const programmes = flattenAllProgrammes(data);
        setItems(buildCalendarItems(programmes));
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const topics = useMemo(() => getCalendarTopicFilters(items), [items]);

  const filteredItems = useMemo(
    () => filterCalendarItems(items, activeTopic, activeTrack),
    [items, activeTopic, activeTrack],
  );

  const handleInterest = (item: CalendarRowItem) => {
    const pipe = item.track === "Enterprise" ? "enterprise" : "individual";
    openLeadModal("interest", pipe, item.title);
  };

  return (
    <Section id="programs" theme="dark" className="relative border-b border-hairline">
      <Container className="max-w-[1365px]">
        <div className="flex flex-col gap-10 md:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="The year ahead"
              title="The 2026 Learning Calendar"
              titleItalicWord="Learning"
              subtitle="Plan your year. Single-day masterclasses, in-person retreats and multi-week cohorts — see what's open and what's coming."
              theme="dark"
            />
          </Reveal>

          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-6 md:flex-row md:items-center">
              <div
                className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
                role="group"
                aria-label="Filter by topic"
              >
                <span className="mr-2 shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Topic:
                </span>
                {topics.map((topic) => {
                  const isActive = activeTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setActiveTopic(topic)}
                      className={cn(
                        "shrink-0 px-3.5 py-2 font-sans text-[11px] font-semibold uppercase tracking-wider transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                        isActive
                          ? "bg-gold font-bold text-navy"
                          : "text-white/50 hover:text-cream",
                      )}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <div
                className="flex shrink-0 items-center gap-1.5"
                role="group"
                aria-label="Filter by track"
              >
                <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Track:
                </span>
                <div className="flex border border-hairline bg-navy p-0.5">
                  {TRACKS.map((track) => {
                    const isActive = activeTrack === track;
                    return (
                      <button
                        key={track}
                        type="button"
                        onClick={() => setActiveTrack(track)}
                        className={cn(
                          "px-3 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                          isActive
                            ? "bg-gold font-bold text-navy"
                            : "text-white/60 hover:text-cream",
                        )}
                      >
                        {track}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col">
            {loading && (
              <p className="py-16 text-center text-sm text-muted">
                Loading calendar…
              </p>
            )}

            {!loading && filteredItems.length > 0 && (
              <div className="border-t border-hairline">
                {filteredItems.map((item, index) => (
                  <Reveal key={item.id} delay={index * 0.04}>
                    <CalendarRow item={item} onInterest={handleInterest} />
                  </Reveal>
                ))}
              </div>
            )}

            {!loading && filteredItems.length === 0 && (
              <div className="border border-dashed border-hairline bg-surface/30 py-16 text-center">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  No programmes match these filters
                </p>
                <p className="mt-3 text-sm text-body/70">
                  New programmes announced soon · Register interest
                </p>
              </div>
            )}
          </div>

          <Reveal>
            <div className="flex justify-center pt-2">
              <ProgrammeCta href="/programmes" label="View full calendar" />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
