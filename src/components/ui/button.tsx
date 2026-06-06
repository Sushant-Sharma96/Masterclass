/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "text";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center font-sans font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 cursor-pointer disabled:opacity-50 disabled:pointer-events-none active:scale-98",
        
        // Sizes
        size === "sm" && "px-4 py-2 text-[11px] font-bold uppercase tracking-widest rounded-none",
        size === "md" && "px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-none",
        size === "lg" && "px-8 py-4 text-xs font-bold uppercase tracking-widest rounded-none",

        // Variants
        variant === "primary" && [
          "bg-gold text-navy font-bold hover:bg-gold-2 hover:-translate-y-0.5",
          "shadow-none"
        ],
        variant === "secondary" && [
          "bg-white text-navy font-bold hover:bg-cream hover:-translate-y-0.5",
          "shadow-none"
        ],
        variant === "ghost" && [
          "bg-transparent border border-white/20 text-white font-bold hover:bg-white/5 hover:border-white/45 hover:-translate-y-0.5",
        ],
        variant === "text" && [
          "bg-transparent p-0 text-gold-2 hover:text-gold items-center after:content-[''] after:block after:w-full after:h-[1px] after:bg-current after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left flex-col"
        ],
        
        className
      )}
      {...props}
    >
      {variant === "text" ? (
        <span className="flex items-center gap-1">
          {children}
        </span>
      ) : children}
    </button>
  );
}
