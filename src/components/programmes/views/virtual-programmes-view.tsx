/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../../lib/utils";
import { partitionFeatured } from "../../../lib/programmes";
import type { Programme } from "../../../types/programme";
import ProgrammeCard from "../programme";
import ProgrammeEmptyState from "../programme-empty-state";

interface VirtualProgrammesViewProps {
  programmes: Programme[];
  className?: string;
}

export default function VirtualProgrammesView({
  programmes,
  className,
}: VirtualProgrammesViewProps) {
  if (programmes.length === 0) {
    return <ProgrammeEmptyState />;
  }

  const { featured, rest } = partitionFeatured(programmes);

  return (
    <div className={cn("space-y-8 lg:space-y-10", className)}>
      {featured && (
        <div>
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
            Next live
          </p>
          <ProgrammeCard variant="flagship" data={featured} />
        </div>
      )}

      {rest.length > 0 && (
        <div>
          <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Upcoming virtual masterclasses
          </h3>
          <div className="border-y border-hairline">
            {rest.map((programme) => (
              <React.Fragment key={programme.id}>
                <ProgrammeCard variant="compact-row" data={programme} />
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
