/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { cn } from "../../lib/utils";
import {
  formatProgrammeDate,
  getCategoryLabel,
  getProgrammeCtaLabel,
} from "../../lib/programme-utils";
import type { Programme as ProgrammeData } from "../../types/programme";
import ProgrammeCta from "./programme-cta";
import ProgrammeImage, { ProgrammeThumb } from "./programme-image";
import {
  MetaDate,
  MetaDuration,
  MetaFormat,
  MetaPrice,
  MetaTopics,
  MetaVenue,
} from "./programme-meta";
import Speakers from "./speakers";

export type ProgrammeVariant =
  | "flagship"
  | "editorial-row"
  | "compact-row"
  | "catalog-card";

interface ProgrammeProps {
  variant: ProgrammeVariant;
  data: ProgrammeData;
  className?: string;
}

function TypographicSpeakerLine({ data }: { data: ProgrammeData }) {
  if (data.speakers.length > 0) return null;

  return (
    <p className="font-serif text-sm italic text-body/70">
      {data.category === "recorded"
        ? "Recorded masterclass"
        : `${getCategoryLabel(data.category)} programme`}
    </p>
  );
}

function FlagshipVariant({ data, className }: ProgrammeProps) {
  const ctaLabel = getProgrammeCtaLabel(data);
  const hasSpeakerPortrait = Boolean(data.speakers[0]?.image);

  return (
    <article
      className={cn(
        "group grid gap-6 lg:grid-cols-[minmax(260px,320px)_minmax(0,1fr)] lg:items-stretch lg:gap-10",
        className,
      )}
    >
      <div className="relative mx-auto h-[280px] w-full max-w-[320px] shrink-0 overflow-hidden rounded-sm sm:h-[300px] lg:mx-0 lg:h-full lg:min-h-[300px] lg:max-h-[340px]">
        <ProgrammeImage
          programme={data}
          preferSpeaker={hasSpeakerPortrait}
          fillContainer
          objectFit={hasSpeakerPortrait ? "cover" : "contain"}
          className="rounded-sm"
        />
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-5 lg:min-h-[300px] lg:max-h-[340px]">
        <div className="space-y-3">
          <MetaDate programme={data} />
          <MetaTopics programme={data} />
          <h3 className="font-serif text-xl leading-tight text-cream sm:text-2xl lg:text-[1.75rem]">
            <a
              href={data.href}
              className="transition-colors duration-300 hover:text-gold-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            >
              {data.title}
            </a>
          </h3>
          <Speakers speakers={data.speakers} size="lg" showRole />
          <TypographicSpeakerLine data={data} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-hairline pt-4">
          <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
            <MetaVenue programme={data} />
            {data.isRecorded && (
              <>
                <MetaDuration programme={data} />
                <MetaPrice programme={data} />
              </>
            )}
          </div>
          <ProgrammeCta href={data.href} label={ctaLabel} className="shrink-0" />
        </div>
      </div>
    </article>
  );
}

function EditorialRowVariant({ data, className }: ProgrammeProps) {
  const ctaLabel = getProgrammeCtaLabel(data);
  const dateLabel = formatProgrammeDate(data.startDate);

  return (
    <article
      className={cn(
        "group/row border-b border-hairline py-5",
        className,
      )}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[100px_72px_minmax(0,1fr)_auto] sm:items-center sm:gap-5 lg:gap-6">
        <div className="min-w-0 sm:col-start-1">
          {dateLabel && (
            <p className="font-mono text-[10px] uppercase leading-snug tracking-[0.14em] text-gold lg:text-[11px]">
              {dateLabel}
            </p>
          )}
          {data.duration && (
            <MetaDuration
              programme={data}
              className="mt-1 normal-case tracking-normal"
            />
          )}
        </div>

        <div className="flex min-w-0 items-start gap-4 sm:contents">
          <ProgrammeThumb
            programme={data}
            size={72}
            className="shrink-0 sm:col-start-2"
          />

          <div className="min-w-0 flex-1 space-y-1.5 sm:col-start-3">
            <MetaTopics programme={data} />
            <h3 className="font-serif text-lg leading-snug text-cream lg:text-xl">
              <a
                href={data.href}
                className="transition-colors duration-300 hover:text-gold-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                {data.title}
              </a>
            </h3>
            <Speakers speakers={data.speakers} size="md" />
            <TypographicSpeakerLine data={data} />
            <MetaVenue programme={data} />
          </div>
        </div>

        <ProgrammeCta
          href={data.href}
          label={ctaLabel}
          size="sm"
          className="sm:col-start-4 sm:justify-self-end"
        />
      </div>
    </article>
  );
}

function CompactRowVariant({ data, className }: ProgrammeProps) {
  const ctaLabel = getProgrammeCtaLabel(data);
  const dateLabel = formatProgrammeDate(data.startDate);

  return (
    <article
      className={cn(
        "group/row grid grid-cols-1 items-center gap-3 py-4 sm:grid-cols-[minmax(92px,0.7fr)_minmax(0,1fr)_auto] sm:gap-5 lg:grid-cols-[108px_minmax(0,1fr)_auto] lg:gap-6",
        className,
      )}
    >
      <div className="min-w-0">
        {dateLabel && (
          <p className="font-mono text-[10px] uppercase leading-snug tracking-[0.14em] text-gold">
            {dateLabel}
          </p>
        )}
      </div>

      <div className="min-w-0 space-y-2">
        <h3 className="font-serif text-base leading-snug text-cream lg:text-lg">
          <a
            href={data.href}
            className="transition-colors duration-300 hover:text-gold-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            {data.title}
          </a>
        </h3>
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
          <Speakers speakers={data.speakers} size="md" />
          <TypographicSpeakerLine data={data} />
          <span className="hidden h-3 w-px bg-hairline sm:inline-block" aria-hidden />
          <MetaFormat programme={data} />
          {!data.isRecorded && data.duration && (
            <MetaDuration programme={data} />
          )}
        </div>
      </div>

      <ProgrammeCta
        href={data.href}
        label={ctaLabel}
        size="sm"
        className="sm:justify-self-end"
      />
    </article>
  );
}

function CatalogCardVariant({ data, className }: ProgrammeProps) {
  const ctaLabel = getProgrammeCtaLabel(data);
  const roleLine =
    data.speakers[0]?.designation ||
    data.speakers[0]?.company ||
    data.topics[0] ||
    null;
  const hasSpeakerPortrait = Boolean(data.speakers[0]?.image);

  return (
    <article
      className={cn(
        "group flex h-full max-w-md flex-col border border-hairline bg-surface/40",
        className,
      )}
    >
      <ProgrammeImage
        programme={data}
        preferSpeaker={hasSpeakerPortrait}
        aspectClassName="aspect-[16/10]"
        objectFit={hasSpeakerPortrait ? "cover" : "contain"}
        className="rounded-none"
      />

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <MetaTopics programme={data} limit={1} />
        <h3 className="font-serif text-lg leading-snug text-cream">
          <a
            href={data.href}
            className="transition-colors duration-300 hover:text-gold-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            {data.title}
          </a>
        </h3>

        {roleLine && (
          <p className="text-xs leading-relaxed text-muted line-clamp-2">
            {roleLine}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-hairline pt-4">
          <div className="space-y-0.5">
            <MetaDuration programme={data} />
            <MetaPrice programme={data} />
          </div>
          <ProgrammeCta href={data.href} label={ctaLabel} size="sm" />
        </div>
      </div>
    </article>
  );
}

export default function Programme({ variant, data, className }: ProgrammeProps) {
  switch (variant) {
    case "flagship":
      return <FlagshipVariant variant={variant} data={data} className={className} />;
    case "editorial-row":
      return (
        <EditorialRowVariant variant={variant} data={data} className={className} />
      );
    case "compact-row":
      return (
        <CompactRowVariant variant={variant} data={data} className={className} />
      );
    case "catalog-card":
      return (
        <CatalogCardVariant variant={variant} data={data} className={className} />
      );
  }
}
