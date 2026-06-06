/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "nav" | "footer";
}

export default function Container({ children, className, as: Component = "div" }: ContainerProps) {
  return (
    <Component
      className={cn(
        "w-full max-w-[1500px] mx-auto px-6 md:px-8 lg:px-12",
        className
      )}
    >
      {children}
    </Component>
  );
}
