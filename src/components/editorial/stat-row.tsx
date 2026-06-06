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
  /** inline = hero hairline row; panel = raised bordered grid */
  variant?: "inline" | "panel";
  className?: string;
}

export default function StatRow({
  stats,
  variant = "inline",
  className,
}: StatRowProps) {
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
            <span className="font-sans text-2xl font-semibold tabular-nums leading-none text-white sm:text-[1.75rem]">
              {stat.value}
            </span>
            <span className="font-sans text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-gold">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("w-full border-t border-white/10 pt-3", className)}>
      <div className="grid grid-cols-2 sm:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={cn(
              "flex flex-col gap-1.5 py-5 pr-4 sm:py-6 sm:pr-5",
              index === 0 && "pl-0",
              index > 0 && "border-l border-white/10 pl-4 sm:pl-5",
              index >= 2 && "border-t border-white/10 sm:border-t-0",
            )}
          >
            <span className="font-sans text-[22px] font-semibold leading-none tabular-nums text-white">
              {stat.value}
            </span>
            <span className="font-sans text-[11px] font-medium uppercase leading-tight tracking-[0.12em] text-muted">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
