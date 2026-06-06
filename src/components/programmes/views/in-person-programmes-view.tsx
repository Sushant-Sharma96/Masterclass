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

interface InPersonProgrammesViewProps {
  programmes: Programme[];
  className?: string;
}

export default function InPersonProgrammesView({
  programmes,
  className,
}: InPersonProgrammesViewProps) {
  if (programmes.length === 0) {
    return <ProgrammeEmptyState />;
  }

  const { featured, rest } = partitionFeatured(programmes);

  return (
    <div className={cn("space-y-8 lg:space-y-10", className)}>
      {featured && (
        <ProgrammeCard variant="flagship" data={featured} />
      )}

      {rest.length > 0 && (
        <div>
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            Upcoming sessions
          </h3>
          <div className="border-t border-hairline">
            {rest.map((programme) => (
              <React.Fragment key={programme.id}>
                <ProgrammeCard variant="editorial-row" data={programme} />
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
