/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { cn } from "../../lib/utils";
import Eyebrow from "./eyebrow";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  titleItalicWord?: string; // Optional word to style as elegant serif italic
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  theme?: "dark" | "cream" | "oxblood";
}

export default function SectionHeading({
  eyebrow,
  title,
  titleItalicWord,
  subtitle,
  align = "left",
  className,
  theme = "dark"
}: SectionHeadingProps) {
  // Let's allow injecting an italic highlight in the heading
  const renderTitle = () => {
    if (!titleItalicWord) return title;
    const parts = title.split(titleItalicWord);
    if (parts.length < 2) return title;
    return (
      <>
        {parts[0]}
        <span className="font-serif italic font-normal tracking-normal text-gold-2">{titleItalicWord}</span>
        {parts.slice(1).join(titleItalicWord)}
      </>
    );
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-3 md:gap-4 max-w-3xl",
        align === "center" ? "mx-auto text-center items-center" : "text-left items-start",
        className
      )}
    >
      <Eyebrow dot={theme === "cream" ? "gold" : "live"}>{eyebrow}</Eyebrow>
      
      <h2
        className={cn(
          "font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] text-balance",
          theme === "cream" ? "text-cream-ink" : "text-white"
        )}
      >
        {renderTitle()}
      </h2>
      
      {subtitle && (
        <p
          className={cn(
            "font-sans text-base md:text-lg leading-relaxed max-w-[66ch]",
            theme === "cream" ? "text-cream-mut" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
