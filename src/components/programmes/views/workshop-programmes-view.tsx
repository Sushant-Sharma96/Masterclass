/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../../lib/utils";
import { sortProgrammesByDate } from "../../../lib/programmes";
import type { Programme } from "../../../types/programme";
import ProgrammeCard from "../programme";
import ProgrammeEmptyState from "../programme-empty-state";

interface WorkshopProgrammesViewProps {
  programmes: Programme[];
  className?: string;
}

export default function WorkshopProgrammesView({
  programmes,
  className,
}: WorkshopProgrammesViewProps) {
  if (programmes.length === 0) {
    return <ProgrammeEmptyState />;
  }

  const sorted = sortProgrammesByDate(programmes);

  return (
    <div className={cn(className)}>
      <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        Executive workshops
      </h3>
      <div className="border-y border-hairline">
        {sorted.map((programme) => (
          <React.Fragment key={programme.id}>
            <ProgrammeCard variant="compact-row" data={programme} />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
