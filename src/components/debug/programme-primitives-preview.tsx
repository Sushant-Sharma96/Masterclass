/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Phase B checkpoint — renders one sample per Programme variant.
 */

import React, { useEffect, useState } from "react";
import Container from "../layout/container";
import Programme from "../programmes/programme";
import { getAllProgrammes } from "../../lib/programmes";
import type { Programme as ProgrammeData } from "../../types/programme";

function pickSample(
  programmes: ProgrammeData[],
  predicate?: (programme: ProgrammeData) => boolean,
): ProgrammeData | null {
  return programmes.find(predicate ?? (() => true)) ?? programmes[0] ?? null;
}

export default function ProgrammePrimitivesPreview() {
  const [visible, setVisible] = useState(
    () => window.location.hash === "#debug-programmes",
  );
  const [samples, setSamples] = useState<{
    flagship: ProgrammeData | null;
    editorial: ProgrammeData | null;
    compact: ProgrammeData | null;
    catalog: ProgrammeData | null;
    multiSpeaker: ProgrammeData | null;
    zeroSpeaker: ProgrammeData | null;
  } | null>(null);

  useEffect(() => {
    const syncHash = () => {
      setVisible(window.location.hash === "#debug-programmes");
    };
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (!visible) return;

    getAllProgrammes().then((data) => {
      setSamples({
        flagship: pickSample(data["in-person"].programmes),
        editorial: pickSample(
          data["in-person"].programmes,
          (programme) => programme.speakers.length === 1,
        ),
        compact: pickSample(data.workshop.programmes),
        catalog: pickSample(data.recorded.programmes),
        multiSpeaker: pickSample(
          data.virtual.programmes,
          (programme) => programme.speakers.length >= 2,
        ),
        zeroSpeaker: pickSample(
          data["in-person"].programmes,
          (programme) => programme.speakers.length === 0,
        ),
      });
    });
  }, [visible]);

  if (!visible || !samples) return null;

  const blocks: {
    title: string;
    variant: "flagship" | "editorial-row" | "compact-row" | "catalog-card";
    data: ProgrammeData | null;
    width?: string;
  }[] = [
    { title: "Flagship · in-person", variant: "flagship", data: samples.flagship },
    {
      title: "Editorial row · in-person",
      variant: "editorial-row",
      data: samples.editorial,
    },
    {
      title: "Compact row · workshop",
      variant: "compact-row",
      data: samples.compact,
    },
    {
      title: "Catalog card · recorded",
      variant: "catalog-card",
      data: samples.catalog,
      width: "max-w-sm mx-auto",
    },
  ];

  return (
    <section
      className="border-t border-hairline bg-[#0a0f22] py-16"
      aria-label="Programme primitive preview"
    >
      <Container>
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-gold">
          Phase B · Shared components
        </p>
        <h2 className="mb-8 font-display text-2xl text-cream">
          Programme primitive preview
        </h2>

        <div className="space-y-16">
          {blocks.map(({ title, variant, data, width }) =>
            data ? (
              <div key={variant}>
                <h3 className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {title}
                </h3>
                <div className={width}>
                  <Programme variant={variant} data={data} />
                </div>
              </div>
            ) : null,
          )}

          <div>
            <h3 className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Speaker states · compact row
            </h3>
            <div className="divide-y divide-hairline border-y border-hairline">
              {samples.zeroSpeaker && (
                <Programme variant="compact-row" data={samples.zeroSpeaker} />
              )}
              {samples.editorial && (
                <Programme variant="compact-row" data={samples.editorial} />
              )}
              {samples.multiSpeaker && (
                <Programme variant="compact-row" data={samples.multiSpeaker} />
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
