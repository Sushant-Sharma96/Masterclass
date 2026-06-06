/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from "react";
import Container from "../components/layout/container";
import SectionHeading from "../components/ui/section-heading";
import ProgrammeSegmentedControl, {
  readProgrammeTabFromUrl,
  writeProgrammeTabToUrl,
} from "../components/programmes/programme-segmented-control";
import InPersonProgrammesView from "../components/programmes/views/in-person-programmes-view";
import VirtualProgrammesView from "../components/programmes/views/virtual-programmes-view";
import WorkshopProgrammesView from "../components/programmes/views/workshop-programmes-view";
import RecordedProgrammesView from "../components/programmes/views/recorded-programmes-view";
import { getAllProgrammes } from "../lib/programmes";
import type { Programme, ProgrammeCategory } from "../types/programme";

type ProgrammesState = Record<
  ProgrammeCategory,
  { programmes: Programme[]; source: "live" | "fixture" }
> | null;

export default function ProgrammesPage() {
  const [activeTab, setActiveTab] = useState<ProgrammeCategory>(
    readProgrammeTabFromUrl,
  );
  const [data, setData] = useState<ProgrammesState>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getAllProgrammes()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unable to load programmes");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const counts = useMemo(() => {
    if (!data) return undefined;
    return {
      "in-person": data["in-person"].programmes.length,
      virtual: data.virtual.programmes.length,
      workshop: data.workshop.programmes.length,
      recorded: data.recorded.programmes.length,
    };
  }, [data]);

  const handleTabChange = (category: ProgrammeCategory) => {
    setActiveTab(category);
    writeProgrammeTabToUrl(category);
  };

  const activeProgrammes = data?.[activeTab]?.programmes ?? [];

  return (
    <main className="scroll-mt-28 pt-28 pb-24 md:scroll-mt-32 md:pt-32" id="programmes-hub">
      <Container className="max-w-[1365px]">
        <SectionHeading
          eyebrow="Programmes"
          title="Browse upcoming & on-demand masterclasses"
          titleItalicWord="masterclasses"
          subtitle="Live in-person sessions, virtual classrooms, executive workshops, and recorded programmes — curated from the ET Masterclass calendar."
          className="mb-8 md:mb-10"
        />

        <ProgrammeSegmentedControl
          value={activeTab}
          onChange={handleTabChange}
          counts={counts}
          className="mb-8 md:mb-10"
        />

        {loading && (
          <div className="space-y-4 py-16" aria-hidden>
            <div className="h-4 w-32 animate-pulse bg-white/5 motion-reduce:animate-none" />
            <div className="h-48 animate-pulse bg-white/5 motion-reduce:animate-none" />
            <div className="h-24 animate-pulse bg-white/5 motion-reduce:animate-none" />
          </div>
        )}

        {error && (
          <p className="py-16 text-center text-sm text-red-300">{error}</p>
        )}

        {data && !loading && (
          <div
            id={`programmes-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`programmes-tab-${activeTab}`}
          >
            {activeTab === "in-person" && (
              <InPersonProgrammesView programmes={activeProgrammes} />
            )}
            {activeTab === "virtual" && (
              <VirtualProgrammesView programmes={activeProgrammes} />
            )}
            {activeTab === "workshop" && (
              <WorkshopProgrammesView programmes={activeProgrammes} />
            )}
            {activeTab === "recorded" && (
              <RecordedProgrammesView programmes={activeProgrammes} />
            )}
          </div>
        )}
      </Container>
    </main>
  );
}
