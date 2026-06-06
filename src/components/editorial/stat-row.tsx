/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";

export type StatItem = {
  value: string;
  label: string;
};

interface StatRowProps {
  stats: readonly StatItem[];
  /** inline = hairline row on section bg; panel = raised bordered grid */
  variant?: "inline" | "panel";
  className?: string;
}

export default function StatRow({
  stats,
  variant = "inline",
  className,
}: StatRowProps) {
  const cellContent = (stat: StatItem) => (
    <>
      <span
        className={cn(
          "font-sans font-semibold leading-none text-white",
          variant === "panel"
            ? "text-2xl sm:text-[1.75rem]"
            : "text-[clamp(1.375rem,2.4vw,1.75rem)]",
        )}
      >
        {stat.value}
      </span>
      <span className="font-sans text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-gold">
        {stat.label}
      </span>
    </>
  );

  if (variant === "panel") {
    return (
      <div
        className={cn(
          "grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-hairline bg-hairline lg:grid-cols-4",
          className,
        )}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center gap-2 bg-raised/50 px-4 py-6 text-center sm:px-6 sm:py-7"
          >
            {cellContent(stat)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-px border-t border-hairline bg-hairline sm:grid-cols-4",
        className,
      )}
    >
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={cn(
            "flex flex-col gap-2 bg-navy px-4 py-5 sm:py-6",
            index === 0 && "pl-0 sm:pl-4",
            index === stats.length - 1 && "sm:pr-4",
          )}
        >
          {cellContent(stat)}
        </div>
      ))}
    </div>
  );
}
