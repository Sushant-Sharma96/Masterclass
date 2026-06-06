/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { cn } from "../../lib/utils";

interface DividerProps {
  className?: string;
  orientation?: "horizontal" | "vertical";
}

export default function Divider({ className, orientation = "horizontal" }: DividerProps) {
  return (
    <div
      className={cn(
        "bg-hairline",
        orientation === "horizontal" ? "h-[1px] w-full" : "w-[1px] h-full self-stretch",
        className
      )}
    />
  );
}
